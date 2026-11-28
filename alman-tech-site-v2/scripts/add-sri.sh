#!/bin/sh
# Adds an integrity hash (SRI) to the three.js script tag in index.html.
set -e
URL="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
H=$(curl -fsSL "$URL" | openssl dgst -sha384 -binary | openssl base64 -A)
sed -i.bak "s|<script src=\"$URL\"[^>]*>|<script src=\"$URL\" integrity=\"sha384-$H\" crossorigin=\"anonymous\" referrerpolicy=\"no-referrer\">|" index.html && rm -f index.html.bak
echo "SRI added: sha384-$H"
