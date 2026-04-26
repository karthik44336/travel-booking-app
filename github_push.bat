@echo off
echo =========================================
echo GitHub Push Script for Travel Booking App
echo =========================================
echo.
set /p github_url="Right-click here to paste your REAL GitHub repository URL, then press Enter: "
echo.
echo Initializing Git repository...
git init
echo.
echo Adding files to Git...
git add .
echo.
echo Committing files...
git commit -m "Initial commit - Travel Booking App"
echo.
echo Setting branch to main...
git branch -M main
echo.
echo Connecting to GitHub...
git remote add origin %github_url%
echo.
echo Pushing code to GitHub...
git push -u origin main
echo.
echo Done! If it asked you to log in, your code is now safely on GitHub!
pause
