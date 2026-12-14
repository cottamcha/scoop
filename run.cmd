@echo off
setlocal
cd /d "%~dp0"
if not exist ".runtime\node_modules\node-win-x64\bin\node.exe" goto system
set "PATH=%cd%\.runtime\node_modules\node-win-x64\bin;%PATH%"
node ".runtime\node_modules\npm\bin\npm-cli.js" %*
exit /b %ERRORLEVEL%
:system
call npm.cmd %*
