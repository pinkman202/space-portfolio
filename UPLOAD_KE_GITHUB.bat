@echo off
title Upload Portfolio ke GitHub - space-portfolio
color 0B
cls
echo ================================================================
echo    UPLOAD WEBSITE PORTFOLIO KE GITHUB (space-portfolio)
echo ================================================================
echo.
echo Menyiapkan Git...
set "PATH=C:\laragon\bin\git\cmd;%PATH%"

echo Menghubungkan ke repository GitHub Anda (space-portfolio)...
git remote remove origin 2>nul
git remote add origin https://github.com/pinkman202/space-portfolio.git
git branch -M main

echo Menambahkan file terbaru...
git add .
git commit -m "feat: perbarui portofolio dan hubungkan ke GitHub"

echo.
echo Sedang mengunggah (push) file ke GitHub...
git push -u origin main

echo.
echo ================================================================
echo Selesai! Buka https://github.com/pinkman202/space-portfolio
echo di browser untuk melihat file yang sudah berhasil terunggah.
echo ================================================================
pause
