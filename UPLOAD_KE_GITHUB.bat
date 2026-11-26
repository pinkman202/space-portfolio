@echo off
title Upload Portfolio ke GitHub - space-portofolio
color 0B
cls
echo ================================================================
echo    UPLOAD WEBSITE PORTFOLIO KE GITHUB (space-portofolio)
echo ================================================================
echo.
echo Menyiapkan Git...
set "PATH=C:\laragon\bin\git\cmd;%PATH%"

echo Menghubungkan ke repository GitHub Anda (space-portofolio)...
git remote remove origin 2>nul
git remote add origin https://github.com/pinkman202/space-portofolio.git
git branch -M main

echo Menambahkan file terbaru...
git add .
git commit -m "feat: replika lengkap 100 persen persis website portfolio alfari.my.id"

echo.
echo Sedang mengunggah (push) file ke GitHub...
git push -u origin main

echo.
echo ================================================================
echo Selesai! Buka https://github.com/pinkman202/space-portofolio
echo di browser untuk melihat file yang sudah berhasil terunggah.
echo ================================================================
pause
