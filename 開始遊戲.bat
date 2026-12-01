@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 麥塊勇者鬥惡龍 3D - 一鍵啟動器
echo 正在啟動《麥塊勇者鬥惡龍 3D》...
node start-game.mjs
pause
