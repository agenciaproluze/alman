# Alman Tech site

Four files in the repository root, no folders:
- `index.html` the whole site (HTML, CSS and JavaScript inline)
- `privacy.html` privacy notice
- `vercel.json` security headers (active)
- `vercel.hardened.json` same plus a Content-Security-Policy. After the site works, delete `vercel.json` and rename this file to `vercel.json`.
- `robots.txt`

If the 3D does not load, the page shows a line at the top explaining why.
