@echo off
echo ========================================
echo E-Commerce Website Setup
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

echo Checking npm installation...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version
echo.

echo ========================================
echo Installing dependencies...
echo ========================================
call npm install

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo Dependencies installed successfully!
echo ========================================
echo.

echo Next steps:
echo 1. Make sure MongoDB is running (local or Atlas)
echo 2. Update .env file with your MongoDB connection string
echo 3. Run: npm run seed (to populate database)
echo 4. Run: npm start (to start the server)
echo 5. Open: http://localhost:3000
echo.

pause
