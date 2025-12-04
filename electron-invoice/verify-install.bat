@echo off
REM ============================================
REM POS System - Installation Verification
REM ============================================
REM This script helps verify your installation is correct

echo.
echo ======================================
echo POS System - Installation Check
echo ======================================
echo.

REM Check Node.js
echo Checking Node.js...
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo   [OK] Node.js found
    for /f "tokens=*" %%i in ('node -v') do echo   Version: %%i
) else (
    echo   [ERROR] Node.js not found!
    echo   Please download from: https://nodejs.org
    pause
    exit /b 1
)

REM Check npm
echo.
echo Checking npm...
where npm >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo   [OK] npm found
    for /f "tokens=*" %%i in ('npm -v') do echo   Version: %%i
) else (
    echo   [ERROR] npm not found!
    pause
    exit /b 1
)

REM Check if node_modules exists
echo.
echo Checking dependencies...
if exist "node_modules" (
    echo   [OK] Dependencies installed
) else (
    echo   [ERROR] Dependencies not found!
    echo   Run: npm install
    pause
    exit /b 1
)

REM Check main files
echo.
echo Checking main files...
set "files[0]=main.js"
set "files[1]=preload.js"
set "files[2]=package.json"
set "files[3]=src\index.html"
set "files[4]=src\renderer.js"
set "files[5]=src\styles.css"

for /l %%i in (0,1,5) do (
    if exist "!files[%%i]!" (
        echo   [OK] !files[%%i]! found
    ) else (
        echo   [ERROR] !files[%%i]! missing!
        pause
        exit /b 1
    )
)

REM Check Electron
echo.
echo Checking Electron...
if exist "node_modules\electron" (
    echo   [OK] Electron installed
) else (
    echo   [ERROR] Electron not found!
    pause
    exit /b 1
)

REM Check SQLite3
echo.
echo Checking SQLite3...
if exist "node_modules\sqlite3" (
    echo   [OK] SQLite3 installed
) else (
    echo   [ERROR] SQLite3 not found!
    pause
    exit /b 1
)

REM All checks passed
echo.
echo ======================================
echo [SUCCESS] All checks passed!
echo ======================================
echo.
echo To start the application, run:
echo   npm start
echo.
echo For more help, see:
echo   - QUICK_START.md (beginner guide)
echo   - README_NEW.md (full documentation)
echo   - BUILD_SUMMARY.md (what was built)
echo.
pause
