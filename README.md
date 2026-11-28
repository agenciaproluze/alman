# Alman Tech site

Static immersive site (Three.js). No backend, no forms, no cookies, no storage.

## Structure
- `index.html` page content and meta tags
- `assets/styles.css`, `assets/app.js` styles and 3D engine
- `assets/guard.js` shows the plain version if WebGL or the script fails
- `vercel.json` security headers (CSP, nosniff, frame blocking, referrer, permissions, HSTS)
- `scripts/add-sri.sh` run once with internet: pins the three.js file by hash

## Deploy (recommended: Vercel, connected to this GitHub repo)
GitHub Pages cannot set security headers, so `vercel.json` only works on Vercel (or Netlify/Cloudflare with equivalent headers).
1. Run `sh scripts/add-sri.sh`, commit.
2. Import the repo in Vercel (framework: Other, no build command, output: root).
3. After deploy, test headers at securityheaders.com.

## Before collecting leads
Publish a privacy notice (LGPD): who you are, what you collect, why, and how to ask for deletion.
