# Luméa Beauty — One-click deploy helper
Write-Host "`n=== Luméa Beauty Deploy ===" -ForegroundColor Magenta
Write-Host "Choose platform:`n  1) Vercel`n  2) Netlify`n  3) Surge`n  4) Local preview only`n"
$choice = Read-Host "Enter 1-4"

Set-Location $PSScriptRoot

switch ($choice) {
    "1" {
        npx vercel login
        npx vercel deploy --prod
    }
    "2" {
        $token = Read-Host "Paste your NETLIFY_AUTH_TOKEN"
        $env:NETLIFY_AUTH_TOKEN = $token
        npx netlify-cli deploy --prod --dir .
    }
    "3" {
        npx surge . lumea-beauty-cosmetics.surge.sh
    }
    "4" {
        Write-Host "`nStarting local server at http://localhost:3000`n" -ForegroundColor Green
        npx serve . -p 3000
    }
    default {
        Write-Host "Invalid choice." -ForegroundColor Red
    }
}
