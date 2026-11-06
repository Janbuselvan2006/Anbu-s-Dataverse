@echo off
title Push Anbu's Dataverse to GitHub
echo ===================================================================
echo   Pushing Portfolio to GitHub:
echo   https://github.com/Janbuselvan2006/Anbu-s-Dataverse.git
echo ===================================================================
echo.
cd /d "%~dp0"
"C:\Program Files\Git\cmd\git.exe" push -u origin main
echo.
echo ===================================================================
if %ERRORLEVEL% equ 0 (
    echo   [SUCCESS] Code successfully pushed to GitHub!
) else (
    echo   [NOTICE] If prompted above, please sign in to GitHub to authorize the push.
)
echo ===================================================================
echo.
pause
