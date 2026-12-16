@echo off
rem Configure the current user's OpenCode on Windows for Tenvor, from Command Prompt:
rem   curl -fsSL https://app.tenvor.io/setup/opencode.cmd -o tenvor-opencode.cmd && tenvor-opencode.cmd
rem Options, such as --remove, go after the file name: tenvor-opencode.cmd --remove
rem
rem It downloads Tenvor's current PowerShell launcher (https://app.tenvor.io/setup/opencode.ps1) and runs it with this window's
rem Windows PowerShell, which then checks the setup helper against its pinned SHA-256 before it runs it. Execution
rem policy is set aside for that one run only. No administrator rights are needed.
setlocal EnableExtensions DisableDelayedExpansion
set "TENVOR_LAUNCHER=%TEMP%\tenvor-opencode-%RANDOM%%RANDOM%.ps1"
"%SystemRoot%\System32\curl.exe" -q --proto "=https" --tlsv1.2 --fail --silent --show-error --max-time 30 --max-filesize 1048576 "https://app.tenvor.io/setup/opencode.ps1" --output "%TENVOR_LAUNCHER%"
if errorlevel 1 (
  echo Tenvor setup: could not download https://app.tenvor.io/setup/opencode.ps1, so nothing was configured. 1>&2
  del "%TENVOR_LAUNCHER%" 2>nul
  exit /b 1
)
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%TENVOR_LAUNCHER%" %*
set "TENVOR_EXIT=%ERRORLEVEL%"
del "%TENVOR_LAUNCHER%" 2>nul
exit /b %TENVOR_EXIT%
