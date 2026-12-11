# Deploy SourDoughies static site to Hostinger Business Web Hosting via SSH
$ErrorActionPreference = "Stop"

$HostName = "us-phx-web1614.main-hosting.eu"
$Port = 65002
$User = "u362510787"
$RemoteDir = "/home/u362510787/domains/sourdoughies.com/public_html"
$KeyPath = "$env:USERPROFILE\.ssh\id_ed25519"
$ZipPath = Join-Path $PSScriptRoot "deploy.zip"

if (Test-Path $ZipPath) { Remove-Item $ZipPath -Force }

python -c @"
import os, zipfile
root_dir = r'$PSScriptRoot'
zip_path = r'$ZipPath'
skip = {'.git', '.gitignore', 'deploy.ps1', 'deploy.zip', 'README.md'}
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk(root_dir):
        dirs[:] = [d for d in dirs if d not in skip]
        for f in files:
            if f in skip:
                continue
            full = os.path.join(root, f)
            rel = os.path.relpath(full, root_dir)
            zf.write(full, rel)
"@

Write-Host "Uploading archive to $HostName..."
scp -P $Port -i $KeyPath $ZipPath "${User}@${HostName}:${RemoteDir}/deploy.zip"

Write-Host "Extracting into $RemoteDir..."
ssh -o BatchMode=yes -p $Port -i $KeyPath "${User}@${HostName}" "cd $RemoteDir && unzip -o deploy.zip && rm -f deploy.zip"

Remove-Item $ZipPath -Force
Write-Host "Deploy complete! Visit https://sourdoughies.com"
