@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 望嘉國小學習扶助遊戲系統 - 一鍵啟動器
echo 正在啟動《望嘉國小學習扶助遊戲系統》...
node start-game.mjs
pause
