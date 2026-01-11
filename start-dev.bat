@echo off
echo Cleaning up old processes and build files...

REM Kill all Node processes
taskkill /F /IM node.exe 2>nul

REM Wait for processes to close
timeout /t 2 /nobreak >nul

REM Remove .next directory
if exist .next (
    echo Removing .next directory...
    rmdir /s /q .next 2>nul
)

REM Wait a bit
timeout /t 1 /nobreak >nul

REM Start the dev server
echo Starting development server on port 3000...
npm run dev
