@echo off
echo ========================================
echo STEP-BY-STEP SETUP GUIDE
echo ========================================
echo.
echo You have completed:
echo [X] Step 1: Install Node.js
echo [X] Step 2: Install MongoDB
echo [X] Step 3: Install Dependencies (npm install)
echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo.
echo Step 4: Connect MongoDB Compass
echo ----------------------------------------
echo 1. Open MongoDB Compass (already open)
echo 2. Click "Add new connection"
echo 3. Use connection string: mongodb://localhost:27017
echo 4. Click "Connect"
echo.
echo Step 5: Seed the Database
echo ----------------------------------------
echo Run this command in a NEW terminal:
echo    npm run seed
echo.
echo Step 6: Start the Server
echo ----------------------------------------
echo Run this command:
echo    npm start
echo.
echo Step 7: Open Website
echo ----------------------------------------
echo Open browser and go to:
echo    http://localhost:3000
echo.
echo ========================================
echo IMPORTANT: Close this terminal and open
echo a NEW PowerShell/Command Prompt window
echo for npm commands to work!
echo ========================================
echo.
pause
