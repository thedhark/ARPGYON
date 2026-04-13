@echo off
setlocal
cd /d "%~dp0"

REM Use npm.cmd to avoid PowerShell execution policy blocking npm.ps1
npm.cmd run start:lan

