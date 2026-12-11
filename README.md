# SourDoughies Static Showcase (`sourdoughies.com`)

Lightweight, zero-backend static website for **SourDoughies** hosted on **Hostinger Business Web Hosting** (LiteSpeed).

## Project Structure

```text
sourdoughies-static/
├── index.html               # Main page (hero, story, 2025/2026 awards, gallery, what's next, contact)
├── styles.css               # Design system, responsive CSS Grid layouts, typography
├── script.js                # Mobile nav toggle, hero slideshow, accessible photo lightbox
├── .htaccess                # LiteSpeed rules (HTTPS redirect, clean URLs, old route redirects, CSP, caching)
├── privacy.html             # Privacy policy page (/privacy)
├── datadeletionpolicy.html  # Meta/Facebook data deletion page (/datadeletionpolicy)
├── images/                  # Curated .webp and .jpg bakery photos (~2.1 MB total)
├── deploy.ps1               # One-command SSH deploy script to Hostinger Business Web Hosting
└── .gitignore               # Ignores temporary deploy.zip and OS files
```

---

## Quick Start on Any PC or Laptop

### 1. Clone the Repo
```powershell
git clone https://github.com/xfulgor/sourdoughies-static.git
cd sourdoughies-static
```

If you already cloned it earlier, pull the latest changes first:
```powershell
git pull
```

### 2. Preview Locally
You only need Python (or VS Code / Cursor Live Server) — no `npm install` or database required:
```powershell
python -m http.server 8000
```
Then open **http://localhost:8000** in your browser. Press `Ctrl+C` in the terminal to stop the server.

### 3. Edit & Save to GitHub
Make your edits to `index.html`, `styles.css`, `script.js`, or add optimized images to `images/`, then push to GitHub:
```powershell
git status
git add .
git commit -m "Describe your update"
git push
```

---

## Deploying to Hostinger Business Web Hosting

### First-Time Setup on a New PC / Laptop
`deploy.ps1` uploads over SSH using `~/.ssh/id_ed25519`. On a new machine:

1. Check if you already have an SSH key:
   ```powershell
   Test-Path "$env:USERPROFILE\.ssh\id_ed25519.pub"
   ```
   If `False`, generate one:
   ```powershell
   ssh-keygen -t ed25519 -C "your-device-name"
   ```
2. Copy your public key:
   ```powershell
   Get-Content "$env:USERPROFILE\.ssh\id_ed25519.pub"
   ```
3. In **Hostinger hPanel** → **Websites → `sourdoughies.com` → Advanced → SSH Access**, click **Add SSH key** and paste the public key.

### Deploy Live (1 Command)
```powershell
.\deploy.ps1
```

This zips the site files (excluding `.git`, `deploy.ps1`, `README.md`), uploads them to `/home/u362510787/domains/sourdoughies.com/public_html` on `us-phx-web1614.main-hosting.eu` (port `65002`), extracts them, and cleans up the temporary zip.

---

## Hosting Details (Reference)
- **Plan**: Hostinger Business Web Hosting (`u362510787`)
- **Web Server**: LiteSpeed (configured via `.htaccess`)
- **SSH/SFTP Host**: `us-phx-web1614.main-hosting.eu` (Port `65002`)
- **Server IP**: `156.67.73.0`
- **Document Root**: `/home/u362510787/domains/sourdoughies.com/public_html`
