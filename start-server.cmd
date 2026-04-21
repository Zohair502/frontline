@echo off
cd /d "%~dp0"
call node_modules\.bin\next.cmd start --hostname 0.0.0.0 -p 3000
