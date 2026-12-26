#!/usr/bin/env bash
# Build the static site and upload it. Usage: npm run deploy
set -euo pipefail

HOST="babbal"
SITE="districts.aabishkararyal.com"
DIR="/srv/nepal-districts"

cd "$(dirname "$0")/.."

npm test
npm run export

# Scripts and styles go first, so the new page never points at a missing file.
# Old ones stay, because cached pages still use them for a few hours.
rsync -rtz out/_next/ "$HOST:$DIR/_next/"
rsync -rtz --delete --exclude=/_next out/ "$HOST:$DIR/"

# Ask the server itself, not Cloudflare, which may still have the old page.
ssh "$HOST" "curl -fsSk --resolve $SITE:443:127.0.0.1 https://$SITE/" | cmp - out/index.html
echo "Deployed. Visitors see it within 3 hours, or straight away after a Cloudflare cache purge."
