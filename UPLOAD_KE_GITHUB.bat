@echo off
title Upload Portfolio ke GitHub - Akhmad Kasyfil Warist
color 0B
cls
echo ================================================================
echo    UPLOAD WEBSITE PORTFOLIO KE GITHUB (pinkman202)
echo ================================================================
echo.
echo Menyiapkan Git...
set "PATH=C:\laragon\bin\git\cmd;%PATH%"

echo Menghubungkan proyek ke repository GitHub Anda...
git remote remove origin 2>nul
git remote add origin https://github.com/pinkman202/portfolio.git
git branch -M main

echo.
echo Sedang mengunggah (push) file ke GitHub...
echo (Catatan: Jika muncul jendela kecil meminta login GitHub,
echo  silakan klik "Sign in with your browser").
echo.
git push -u origin main

echo.
echo ================================================================
echo Selesai! Buka https://github.com/pinkman202/portfolio di browser
echo untuk melihat file yang sudah berhasil terunggah.
echo ================================================================
pause
