@echo off
cd /d "%~dp0"
if not exist "dist\index.html" (
  where npm >nul 2>nul
  if errorlevel 1 (
    echo The frontend has not been built yet (dist\ is missing) and npm was not found.
    echo Install Node.js, then run "npm install" and "npm run build" in this folder.
    pause
    exit /b 1
  )
  echo First run: building the frontend...
  call npm install
  call npm run build
  if errorlevel 1 (
    echo The frontend build failed. Fix the errors above and run start.bat again.
    pause
    exit /b 1
  )
)
start "IMDb App Server" /min python server.py
ping -n 3 127.0.0.1 >nul
start "" http://127.0.0.1:8765/
