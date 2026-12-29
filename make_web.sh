#!/bin/bash
# Copies the app into docs/ (iPhone web app, served by GitHub Pages) and ios/www (iOS app). Contains no personal sheets.
set -e; cd "$(dirname "$0")"
for d in docs ios/www; do
  rm -rf $d; mkdir -p $d; cp -r assets/* $d/
  echo '/* no sheets built in */' > $d/personal.js; echo "const APP=$(cat version.json);" > $d/version.js
done
cp web/* docs/; touch docs/.nojekyll
python3 - <<'P'
p='docs/index.html'; s=open(p).read()
s=s.replace('</title>','</title><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Workout"><meta name="theme-color" content="#f1f5f3">',1)
open(p,'w').write(s)
P
