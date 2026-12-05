@echo off
setlocal
cd /d "%~dp0"

title FileKit - Local File Tools
echo.
echo  =========================================
echo   FileKit - Local File Tools
echo  =========================================
echo.

:: Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python 3 not found!
    echo.
    echo   Please install Python 3.8+ from https://python.org
    echo   Make sure to check "Add Python to PATH" during setup.
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('python --version 2^>^&1') do echo [OK] %%i

:: Create virtual environment on first run
if not exist "venv\Scripts\python.exe" (
    echo [..] Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo [ERROR] Failed to create virtual environment.
        pause & exit /b 1
    )
    echo [OK] Virtual environment created.
)

:: Install / verify dependencies
venv\Scripts\python.exe -c "import flask, PIL, fitz, openpyxl" >nul 2>&1
if errorlevel 1 (
    echo [..] Installing dependencies (this may take a minute)...
    venv\Scripts\python.exe -m pip install -r requirements.txt --quiet
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies.
        pause & exit /b 1
    )
    echo [OK] Dependencies installed.
) else (
    echo [OK] Dependencies ready.
)

:: Check bundled gifsicle (needed for animated GIF compression)
if exist "bin\gifsicle.exe" (
    echo [OK] gifsicle ready ^(animated GIF compression enabled^).
) else (
    echo [WARN] bin\gifsicle.exe not found — animated GIF compression unavailable.
    echo        Download it from https://eternallybored.org/misc/gifsicle/ and place
    echo        gifsicle.exe in the bin\ folder next to this file.
)

echo.
echo  Opening FileKit at http://localhost:5000
echo  Press Ctrl+C to stop the server.
echo.

venv\Scripts\python.exe app.py

endlocal
pause
