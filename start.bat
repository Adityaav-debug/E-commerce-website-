@echo off
echo ========================================
echo Starting E-Commerce Server
echo ========================================
echo.

echo Checking if dependencies are installed...
if not exist "node_modules\" (
    echo [WARNING] Dependencies not found!
    echo Please run setup.bat first to install dependencies.
    echo.
    pause
    exit /b 1
)

echo [OK] Dependencies found
echo.

echo Starting server on http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call npm start
