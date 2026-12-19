@echo off
chcp 65001 >nul
where python >nul 2>nul
if not errorlevel 1 (
    python -I -B "%~dp0app.py"
) else (
    where py >nul 2>nul
    if not errorlevel 1 (
        py -3 -I -B "%~dp0app.py"
    ) else (
        echo Nie znaleziono Pythona w systemie PATH. Zainstaluj Python 3 i sprobuj ponownie.
        pause
        exit /b 1
    )
)

if errorlevel 1 (
    echo.
    echo Aplikacja zakonczyla prace z bledem.
    pause
)
