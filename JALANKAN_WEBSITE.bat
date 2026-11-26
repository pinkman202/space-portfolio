@echo off
title Menjalankan Website Portfolio - Alfari.my.id Replica
color 0B
cls
echo ================================================================
echo    MEMULAI SERVER WEBSITE PORTFOLIO (ALFARI.MY.ID REPLICA)
echo ================================================================
echo.
echo Sedang menyiapkan server lokal...
set "PATH=C:\laragon\bin\nodejs\node-v18;%PATH%"

echo Membuka website di browser Anda...
start http://localhost:3000

echo.
echo Server sedang berjalan! Jangan tutup jendela hitam ini selama
echo Anda ingin membuka atau melihat website.
echo.
echo Tekan Ctrl + C jika ingin mematikan server.
echo ================================================================
echo.

npx vite --port 3000

pause
