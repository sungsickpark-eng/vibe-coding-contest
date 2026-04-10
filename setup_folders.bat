@echo off
setlocal
echo Starting directory creation...

:: Create App Router folders
mkdir "app\(auth)\login" 2>nul
mkdir "app\(main)\ranking\daily" 2>nul
mkdir "app\(main)\ranking\weekly" 2>nul
mkdir "app\(main)\ranking\monthly" 2>nul
mkdir "app\(main)\ranking\annual" 2>nul
mkdir "app\(main)\hall-of-fame" 2>nul
mkdir "app\(main)\grand-final" 2>nul
mkdir "app\(main)\submit" 2>nul
mkdir "app\(main)\entry\[id]" 2>nul
mkdir "app\(main)\profile\[userId]" 2>nul
mkdir "app\(main)\dashboard" 2>nul
mkdir "app\admin" 2>nul

:: Create API Route folders
mkdir "app\api\auth\[...nextauth]" 2>nul
mkdir "app\api\entries\[id]" 2>nul
mkdir "app\api\ranking" 2>nul
mkdir "app\api\rounds" 2>nul
mkdir "app\api\users\me" 2>nul
mkdir "app\api\upload" 2>nul
mkdir "app\api\cron" 2>nul

:: Create Components and Lib folders
mkdir "components\layout" 2>nul
mkdir "components\entry" 2>nul
mkdir "components\ranking" 2>nul
mkdir "lib\auth" 2>nul
mkdir "lib\db" 2>nul
mkdir "lib\redis" 2>nul
mkdir "lib\r2" 2>nul
mkdir "lib\utils" 2>nul
mkdir "types" 2>nul

echo Done! All folders created.
pause