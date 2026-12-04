@echo off
cd /d "%~dp0"
echo Dang khoi dong Web On Tap IoT tai http://localhost:3456 ...
start "" /b cmd /c "timeout /t 1 /nobreak >nul && start http://localhost:3456"
node server.js
pause
