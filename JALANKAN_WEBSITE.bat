@echo off
title Menjalankan Website Portfolio - Akhmad Kasyfil Warist
color 0B
cls
echo ================================================================
echo    MEMULAI SERVER WEBSITE PORTFOLIO (PINKMAN.SPACE)
echo ================================================================
echo.
echo Sedang menyiapkan server lokal...
set "PATH=C:\laragon\bin\nodejs\node-v18;%PATH%"

echo Membuka website di browser Anda...
start http://localhost:3000

echo.
echo Server sedang berjalan! Jangan tutup jendela hitam ini selama
echo Anda ingin melihat atau mengedit website.
echo.
echo Tekan Ctrl + C jika ingin mematikan server.
echo ================================================================
echo.

npm run dev

pause
