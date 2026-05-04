@echo off
echo ========================================
echo   SESSION MANAGEMENT SYSTEM
echo   Starting PHP Development Server
echo ========================================
echo.

REM Check if XAMPP PHP exists
if exist "C:\xampp\php\php.exe" (
    echo [OK] PHP found at C:\xampp\php\php.exe
    echo.
    echo Starting server at http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    echo ========================================
    echo.
    "C:\xampp\php\php.exe" -S localhost:8000
) else (
    echo [ERROR] PHP not found!
    echo Please install XAMPP or update the path in this file.
    echo.
    pause
)
