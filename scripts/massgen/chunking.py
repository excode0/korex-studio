"""Segmentasi semantik caption — PORT IDENTIK src/lib/story.ts segmentSentence/captionChunks.
Jangan ubah di satu tempat saja: story.ts, scripts/editorial-gate.mjs, dan modul ini
harus tetap berperilaku sama (diuji scripts/eval-chunking.ts).
"""
import re

DANGLING_END = {
    "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "tanpa", "oleh", "tentang",
    "selama", "sampai", "hingga", "sejak", "antara", "terhadap", "bagi", "atas", "di bawah",
    "yang", "dan", "atau", "tetapi", "namun", "karena", "sehingga", "agar", "supaya",
    "ketika", "saat", "sebelum", "sesudah", "setelah", "meskipun", "walaupun", "sedangkan", "lalu",
    "sangat", "lebih", "paling", "begitu", "cukup", "agak", "akan", "telah", "sudah", "sedang",
    "harus", "dapat", "bisa", "mulai", "pernah",
}
CLAUSE_STARTERS = {
    "yang", "karena", "sehingga", "tetapi", "namun", "ketika", "saat", "agar", "supaya",
    "meskipun", "walaupun", "sedangkan", "sementara", "setelah", "sebelum", "sesudah",
}
PREPOSITION_STARTERS = {
    "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "tanpa", "oleh", "terhadap", "selama", "sejak",
}
MONTHS = {
    "januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september",
    "oktober", "november", "desember", "jan", "feb", "mar", "apr", "jun", "jul", "agu", "agt", "sep", "okt", "nov", "des",
}
ABBREV = {
    "dr", "dra", "tn", "ny", "jl", "no", "vs", "st", "dst", "dkk", "pt", "cv", "prof", "ir", "hm", "mh", "hal", "hlm",
}
NUMWORDS = {
    "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh",
    "sebelas", "belas", "puluh", "ratus", "ribu", "juta", "miliar", "triliun", "nol", "setengah",
}
_RE_LEAD = re.compile(r"""^["“‘'(\[]+""")
_RE_TRAIL = re.compile(r"""["”’')\].,;:!?]+$""")
_RE_NUM = re.compile(r"^\d+([.,]\d+)*$")


def core_word(w):
    return _RE_TRAIL.sub("", _RE_LEAD.sub("", w.lower()))


def is_dangling_end(w):
    return core_word(w) in DANGLING_END


def segment_sentence(sentence):
    tokens = str(sentence).split()
    n = len(tokens)
    if n == 0:
        return []
    if n <= 4:
        return [" ".join(tokens)]
    cores = [core_word(t) for t in tokens]
    is_cap = [bool(t) and t[0].isupper() for t in tokens]
    quote_balance = [0]
    for t in tokens:
        b = quote_balance[-1]
        for ch in t:
            if ch in "“‘":
                b += 1
            elif ch in "”’":
                b = max(0, b - 1)
        quote_balance.append(b)

    def boundary_forbidden(j):
        if j <= 0 or j >= n:
            return False
        if quote_balance[j] != 0:
            return True
        prev = tokens[j - 1]
        if re.match(r"^[A-Za-z]{1,4}\.$", prev) or cores[j - 1] in ABBREV:
            return True
        if prev and prev[-1] in "“‘([":
            return True
        if re.match(r"""^[.,;:!?…”)’\]]+$""", tokens[j]):
            return True
        return False

    def run_dp(forbid_dangling):
        inf = float("inf")
        dp = [inf] * (n + 1)
        prev_pos = [-1] * (n + 1)
        dp[0] = 0
        for j in range(1, n + 1):
            for i in range(0, j):
                if dp[i] == inf:
                    continue
                w = j - i
                if i > 0 and boundary_forbidden(i):
                    continue
                is_last = j == n
                if not is_last and forbid_dangling and is_dangling_end(tokens[j - 1]):
                    continue
                cost = dp[i]
                if w > 16:
                    cost += 100 + (w - 16) * 10
                elif w > 12:
                    cost += (w - 12) * 3
                elif w >= 6:
                    cost += abs(w - 9) * 0.15
                elif w >= 4:
                    cost += 2.5 + (6 - w) * 0.4
                else:
                    cost += (3 if w >= 2 else 6) if is_last else 9
                if not is_last and not forbid_dangling and is_dangling_end(tokens[j - 1]):
                    cost += 50
                if not is_last:
                    prev_tok = tokens[j - 1]
                    if re.search(r"[,;:]$", prev_tok):
                        cost -= 1.5
                    elif re.search(r"[.!?]$", prev_tok):
                        cost -= 2
                    next_core = cores[j]
                    if next_core in CLAUSE_STARTERS:
                        cost -= 1.0
                    elif next_core in PREPOSITION_STARTERS:
                        cost -= 0.4
                    if is_cap[j - 1] and is_cap[j] and not re.search(r"[,;:]$", prev_tok):
                        cost += 6
                    if _RE_NUM.match(cores[j - 1]) and next_core in MONTHS:
                        cost += 8
                    if cores[j - 1] in MONTHS and _RE_NUM.match(next_core):
                        cost += 8
                    if _RE_NUM.match(cores[j - 1]) and tokens[j] and tokens[j][0].islower() \
                            and next_core not in CLAUSE_STARTERS and next_core not in PREPOSITION_STARTERS:
                        cost += 4
                    if cores[j - 1] in NUMWORDS and next_core in NUMWORDS:
                        cost += 6
                if cost < dp[j]:
                    dp[j] = cost
                    prev_pos[j] = i
        return prev_pos if dp[n] != inf else None

    solved_prev = run_dp(True)
    if solved_prev is None:
        solved_prev = run_dp(False)
    if solved_prev is None:
        return [" ".join(tokens)]
    out = []
    j = n
    while j > 0:
        i = solved_prev[j]
        if i < 0:
            return [" ".join(tokens)]
        out.insert(0, " ".join(tokens[i:j]))
        j = i
    if " ".join(out) != " ".join(tokens):
        return [" ".join(tokens)]
    return out


def caption_chunks(lines):
    out = []
    src = list(lines or [])
    for line in src:
        segs = segment_sentence(str(line))
        norm = " ".join(str(line).split())
        if segs and " ".join(segs) == norm:
            out.extend(segs)
        elif str(line).strip():
            out.append(str(line).strip())
    return out or src
