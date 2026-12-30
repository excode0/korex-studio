@echo off
cd /d "%~dp0.."
node node_modules\tsx\dist\cli.mjs scripts\youtube-schedule.ts --limit 5 --include-long >> out\youtube\.schedule.log 2>&1
