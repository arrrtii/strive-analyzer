@echo off
chcp 65001 >nul
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
    python "%~dp0app.py"
) else (
    where py >nul 2>nul
    if %errorlevel%==0 (
        py -3 "%~dp0app.py"
    ) else (
        echo Nie znaleziono Pythona w systemie PATH. Zainstaluj Python 3 i sprobuj ponownie.
        pause
        exit /b 1
    )
)

if %errorlevel% neq 0 (
    echo.
    echo Aplikacja zakonczyla prace z bledem.
    pause
)
