@echo off
cd /d "%~dp0"
start "IMDb App Server" /min python server.py
ping -n 3 127.0.0.1 >nul
start "" http://127.0.0.1:8765/index.html
