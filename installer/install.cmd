@echo off
setlocal EnableExtensions DisableDelayedExpansion
rem Use Git for Windows so the installer and the Claude hook use the same shell.
set "gitBash=%CLAUDE_CODE_GIT_BASH_PATH%"
if defined gitBash goto run

for %%G in (git.exe) do set "gitDir=%%~dp$PATH:G"
if defined gitDir if exist "%gitDir%..\bin\bash.exe" set "gitBash=%gitDir%..\bin\bash.exe"
if not defined gitBash if exist "%ProgramFiles%\Git\bin\bash.exe" set "gitBash=%ProgramFiles%\Git\bin\bash.exe"
if not defined gitBash if exist "%LocalAppData%\Programs\Git\bin\bash.exe" set "gitBash=%LocalAppData%\Programs\Git\bin\bash.exe"

:run
if not exist "%gitBash%" (
    echo Install Git for Windows or set CLAUDE_CODE_GIT_BASH_PATH to its bin\bash.exe. 1>&2
    exit /b 1
)

rem Keep drive letters and spaces while making Windows paths usable by shell utilities.
set "entry=%~dp0install.sh"
if defined CLAUDE_SKILLS_DIR set "CLAUDE_SKILLS_DIR=%CLAUDE_SKILLS_DIR:\=/%"
if defined CLAUDE_SETTINGS_FILE set "CLAUDE_SETTINGS_FILE=%CLAUDE_SETTINGS_FILE:\=/%"
if defined CODEX_SKILLS_DIR set "CODEX_SKILLS_DIR=%CODEX_SKILLS_DIR:\=/%"
if defined GEMINI_SKILLS_DIR set "GEMINI_SKILLS_DIR=%GEMINI_SKILLS_DIR:\=/%"
"%gitBash%" "%entry:\=/%" %*
exit /b %errorlevel%
