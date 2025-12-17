# 🔐 HTTPS Setup Script for Woodzon
# This script helps you set up trusted HTTPS certificates using mkcert

Write-Host "🔐 Woodzon HTTPS Setup Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if mkcert is installed
Write-Host "Checking for mkcert..." -ForegroundColor Yellow
$mkcertInstalled = Get-Command mkcert -ErrorAction SilentlyContinue

if (-not $mkcertInstalled) {
    Write-Host "❌ mkcert is not installed" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install mkcert using one of these methods:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Option 1: Using Chocolatey (Recommended)" -ForegroundColor Green
    Write-Host "  1. Open PowerShell as Administrator" -ForegroundColor White
    Write-Host "  2. Run: choco install mkcert" -ForegroundColor White
    Write-Host ""
    Write-Host "Option 2: Manual Download" -ForegroundColor Green
    Write-Host "  1. Download from: https://github.com/FiloSottile/mkcert/releases" -ForegroundColor White
    Write-Host "  2. Download: mkcert-v1.4.4-windows-amd64.exe" -ForegroundColor White
    Write-Host "  3. Rename to: mkcert.exe" -ForegroundColor White
    Write-Host "  4. Add to PATH" -ForegroundColor White
    Write-Host ""
    Write-Host "After installation, run this script again." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ mkcert is installed" -ForegroundColor Green
Write-Host ""

# Check if local CA is installed
Write-Host "Checking if local CA is installed..." -ForegroundColor Yellow
$caInstalled = Test-Path "$env:LOCALAPPDATA\mkcert"

if (-not $caInstalled) {
    Write-Host "Installing local Certificate Authority..." -ForegroundColor Yellow
    mkcert -install
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Local CA installed successfully" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install local CA" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
} else {
    Write-Host "✅ Local CA is already installed" -ForegroundColor Green
}

Write-Host ""

# Check if certificates already exist
if ((Test-Path "localhost+2.pem") -and (Test-Path "localhost+2-key.pem")) {
    Write-Host "⚠️  Certificates already exist" -ForegroundColor Yellow
    $overwrite = Read-Host "Do you want to regenerate them? (y/n)"
    
    if ($overwrite -ne "y") {
        Write-Host "✅ Using existing certificates" -ForegroundColor Green
        Write-Host ""
        Write-Host "🚀 Setup complete! Run 'npm run dev' to start the server" -ForegroundColor Cyan
        Write-Host ""
        Read-Host "Press Enter to exit"
        exit 0
    }
    
    Write-Host "Removing old certificates..." -ForegroundColor Yellow
    Remove-Item "localhost+2.pem" -Force
    Remove-Item "localhost+2-key.pem" -Force
}

# Generate certificates
Write-Host "Generating certificates for localhost..." -ForegroundColor Yellow
mkcert localhost 127.0.0.1 ::1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Certificates generated successfully" -ForegroundColor Green
    Write-Host ""
    Write-Host "Files created:" -ForegroundColor Cyan
    Write-Host "  - localhost+2.pem (certificate)" -ForegroundColor White
    Write-Host "  - localhost+2-key.pem (private key)" -ForegroundColor White
} else {
    Write-Host "❌ Failed to generate certificates" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✅ HTTPS Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Run: npm run dev" -ForegroundColor White
Write-Host "  2. Open: https://localhost:3002/" -ForegroundColor White
Write-Host "  3. Look for the green lock 🔒 in your browser" -ForegroundColor White
Write-Host ""
Write-Host "🎉 You should now have a secure HTTPS connection!" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to exit"

