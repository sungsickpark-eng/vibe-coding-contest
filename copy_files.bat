@echo off
setlocal
echo [Step 1] Setting project path...
set "PROJECT=C:\for_code\vibe_coding_festival\vibe-coding-contest"

echo [Step 2] Copying files...

:: 1. Root files
copy /Y "auth.ts" "%PROJECT%\"
copy /Y "middleware.ts" "%PROJECT%\"
copy /Y "vercel.json" "%PROJECT%\"

:: 2. Types
if not exist "%PROJECT%\types" mkdir "%PROJECT%\types"
copy /Y "next-auth.d.ts" "%PROJECT%\types\"

:: 3. Auth API
if not exist "%PROJECT%\app\api\auth\[...nextauth]" mkdir "%PROJECT%\app\api\auth\[...nextauth]"
copy /Y "auth-route.ts" "%PROJECT%\app\api\auth\[...nextauth]\route.ts"

:: 4. Upload API
if not exist "%PROJECT%\app\api\upload" mkdir "%PROJECT%\app\api\upload"
copy /Y "upload-route.ts" "%PROJECT%\app\api\upload\route.ts"

:: 5. Cron API
if not exist "%PROJECT%\app\api\cron\daily" mkdir "%PROJECT%\app\api\cron\daily"
copy /Y "cron-daily.ts" "%PROJECT%\app\api\cron\daily\route.ts"

echo.
echo [Final] Deployment Completed!
pause