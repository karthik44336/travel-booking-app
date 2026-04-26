@echo off
echo Installing required packages...
call npm install
echo.
echo Starting the server...
node server.js
pause
