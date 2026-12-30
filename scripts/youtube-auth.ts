import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { readGoogleClientConfig, saveStoredToken, tokenFilePath, OAUTH_SCOPE, YouTubeError } from "../src/lib/youtube";

function openBrowser(url: string) {
  try {
    if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
    } else if (process.platform === "darwin") {
      spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
    } else {
      spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch {
    // Browser bisa dibuka manual dari URL yang dicetak.
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch] ?? ch));
}

async function main() {
  const config = readGoogleClientConfig();
  const port = Number(process.env.YOUTUBE_OAUTH_PORT ?? 53682);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new YouTubeError("YOUTUBE_OAUTH_PORT tidak valid.", "CONFIG_INVALID", 400);
  }
  const redirectUri = `http://localhost:${port}`;
  const state = randomBytes(16).toString("hex");
  const tokenFilePathValue = tokenFilePath();

  if (existsSync(tokenFilePathValue)) {
    console.log(`Token lama ada di ${tokenFilePathValue}; akan ditimpa setelah otorisasi berhasil.`);
  }

  const authUrl = new URL(config.authUri);
  authUrl.searchParams.set("client_id", config.clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", OAUTH_SCOPE);
  authUrl.searchParams.set("access_type", "offline");
  authUrl.searchParams.set("prompt", "select_account consent");
  authUrl.searchParams.set("state", state);

  await new Promise<void>((resolvePromise, rejectPromise) => {
    let settled = false;
    const finish = (error?: unknown) => {
      if (settled) return;
      settled = true;
      server.close();
      if (error) rejectPromise(error);
      else resolvePromise();
    };

    const server = createServer(async (req, res) => {
      const url = new URL(req.url ?? "/", redirectUri);
      if (url.pathname !== "/") {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }
      const fail = (message: string, status = 400) => {
        res.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<!doctype html><meta charset="utf-8"><title>KOREX YouTube Auth</title><body style="font-family:system-ui;padding:32px;background:#0A0D12;color:#F4F0E8"><h2>Otorisasi gagal</h2><p>${escapeHtml(message)}</p></body>`);
        finish(new YouTubeError(message, "AUTH_FAILED", status));
      };
      const googleError = url.searchParams.get("error");
      if (googleError) return fail(`Google menolak otorisasi: ${googleError}`);
      const code = url.searchParams.get("code");
      if (!code) return fail("Callback tidak berisi authorization code.");
      if (url.searchParams.get("state") !== state) return fail("State OAuth tidak cocok. Ulangi proses auth.");

      try {
        const tokenRes = await fetch(config.tokenUri, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            code,
            client_id: config.clientId,
            client_secret: config.clientSecret,
            redirect_uri: redirectUri,
            grant_type: "authorization_code",
          }),
        });
        const tokenData = (await tokenRes.json().catch(() => ({}))) as {
          refresh_token?: string;
          access_token?: string;
          expires_in?: number;
          scope?: string;
          token_type?: string;
          error?: string;
          error_description?: string;
        };
        if (!tokenRes.ok || !tokenData.refresh_token) {
          const detail = tokenData.error_description || tokenData.error || `HTTP ${tokenRes.status}`;
          return fail(`Pertukaran token gagal: ${detail}. Pastikan YouTube Data API v3 aktif dan akun diizinkan di OAuth consent screen.`);
        }
        const existing = existsSync(tokenFilePathValue) ? JSON.parse(readFileSync(tokenFilePathValue, "utf8")) as Record<string, unknown> : {};
        saveStoredToken({
          ...existing,
          refresh_token: tokenData.refresh_token,
          access_token: tokenData.access_token,
          token_type: tokenData.token_type,
          scope: tokenData.scope ?? OAUTH_SCOPE,
          expiry_date: typeof tokenData.expires_in === "number" ? Date.now() + tokenData.expires_in * 1000 : undefined,
        });
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<!doctype html><meta charset="utf-8"><title>KOREX YouTube Auth</title><body style="font-family:system-ui;padding:32px;background:#0A0D12;color:#F4F0E8"><h2>Berhasil terhubung ke YouTube</h2><p>Token tersimpan di <code>${escapeHtml(tokenFilePathValue)}</code>. Anda bisa menutup tab ini.</p></body>`);
        console.log(`Token YouTube tersimpan di ${tokenFilePathValue}`);
        finish();
      } catch (error) {
        fail(error instanceof Error ? error.message : "Gagal menukar authorization code.");
      }
    });

    server.on("error", (error) => finish(error));
    server.listen(port, () => {
      console.log("\nBuka URL berikut untuk memberi izin upload YouTube Shorts:\n");
      console.log(authUrl.toString());
      console.log(`\nMenunggu callback di ${redirectUri} ...`);
      if (process.env.YOUTUBE_AUTH_NO_OPEN !== "1") openBrowser(authUrl.toString());
    });

    const timeout = setTimeout(() => finish(new YouTubeError("Otorisasi timeout (10 menit). Jalankan ulang `npm run youtube:auth`.", "AUTH_TIMEOUT", 408)), 10 * 60 * 1000);
    timeout.unref();
    server.on("close", () => clearTimeout(timeout));
  });
}

main().catch((error) => {
  if (error instanceof YouTubeError) {
    console.error(`Gagal: ${error.message}`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
