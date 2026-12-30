@echo off
rem Opens the built site in the browser. Close this window to stop it.
cd /d "%~dp0"
start "" http://127.0.0.1:8770/
python preview.py
