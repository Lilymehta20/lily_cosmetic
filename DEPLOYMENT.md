# Deployment Guide — Lily Cosmetic

## Live site (use this link)

**https://lumea-beauty.vercel.app**

Alternate URLs (same site):
- https://lumea-beauty-lilymehta20-4896s-projects.vercel.app

> If a link does not open, copy-paste it into the browser address bar (do not open from a Word/PDF file). Use Chrome or Edge. Try a private/incognito window if you use a VPN or school/work network.

---

Your website is ready to deploy. Choose **one** platform below (all are free for static sites).

---

## Option 1: Vercel (Recommended — ~2 minutes)

1. Open PowerShell in this folder:
   ```powershell
   cd "e:\web browser"
   ```

2. Run:
   ```powershell
   npx vercel login
   npx vercel deploy --prod
   ```

3. When prompted, confirm project settings (press Enter for defaults).

4. Copy the **Production** URL from the terminal (e.g. `https://lumea-beauty-xxx.vercel.app`).

---

## Option 2: Netlify

1. Get a token: [Netlify → User Settings → Applications → New access token](https://app.netlify.com/user/applications)

2. Run:
   ```powershell
   $env:NETLIFY_AUTH_TOKEN = "your_token_here"
   npx netlify-cli deploy --prod --dir .
   ```

3. Your live URL will appear in the output.

---

## Option 3: Surge.sh

1. Run:
   ```powershell
   npx surge .
   ```

2. Enter email & password (creates account on first run).

3. Choose domain: `lumea-beauty-cosmetics.surge.sh` (or any available name).

4. Site live at: `https://lumea-beauty-cosmetics.surge.sh`

---

## Option 4: GitHub Pages

1. Create a repo on GitHub (e.g. `lumea-beauty`).

2. Push this project:
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/lumea-beauty.git
   git branch -M main
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Source**: Deploy from branch `main`, folder `/ (root)`.

4. Live at: `https://YOUR_USERNAME.github.io/lumea-beauty/`

---

## Local Preview (No deploy needed)

```powershell
npm start
```

Open **http://localhost:3000**

---

## After Deployment

```
Live URL:  https://lumea-beauty.vercel.app
Deployed:  2026-06-01
Platform:  Vercel
Inspect:   https://vercel.com/lilymehta20-4896s-projects/lumea-beauty
```
