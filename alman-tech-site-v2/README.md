# Alman Tech site

Static immersive site (Three.js). No backend, no forms, no cookies, no storage.

## Structure
- `index.html`, `privacy.html` pages
- `assets/` styles, 3D engine (`app.js`), fallback guard (`guard.js`), no-JS styles
- `vercel.json` security headers (CSP, nosniff, frame blocking, referrer, permissions, COOP/CORP, HSTS)
- `scripts/add-sri.sh` pins the three.js file by hash (run once, with internet)
- `.github/workflows/check.yml` syntax, JSON and SRI checks on every push
- `SECURITY.md` how to report a vulnerability

## Deploy (Vercel, connected to this GitHub repo)
GitHub Pages cannot set security headers, so `vercel.json` only works on Vercel (or Netlify/Cloudflare with equivalent headers).
1. `sh scripts/add-sri.sh`, then commit (the GitHub check fails until this is done).
2. Import the repo in Vercel (framework: Other, no build command, output: root).
3. Test the headers at securityheaders.com.

## Before launch
- Review `privacy.html` with a lawyer and add the company legal name and CNPJ.
- Self-host the Google Fonts files (removes a third party that sees visitors' IPs).
- Users with reduced-motion enabled get the plain readable version instead of the 3D flight.
