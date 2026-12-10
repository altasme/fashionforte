#!/usr/bin/env bash
# Build, upload dist/ into the SITE KV namespace, then deploy the Worker that serves it.
# Requires CLOUDFLARE_ACCOUNT_ID and an API token (CLOUDFLARE_API_TOKEN) with Workers and KV edit rights.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CLOUDFLARE_ACCOUNT_ID:?set CLOUDFLARE_ACCOUNT_ID}"
: "${CLOUDFLARE_API_TOKEN:?set CLOUDFLARE_API_TOKEN}"
NS=$(sed -n 's/.*"id": "\([0-9a-f]\{32\}\)".*/\1/p' wrangler.jsonc | head -1)
API="https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/storage/kv/namespaces/$NS/values"
npm run build
cd dist
find . -type f ! -name '_headers' | sed 's|^\./||' | while read -r f; do
  code=$(curl -s -o /dev/null -w '%{http_code}' -X PUT "$API/$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1], safe=""))' "$f")" \
    -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" --data-binary "@$f")
  echo "$code $f"
  [ "$code" = "200" ] || { echo "upload failed: $f" >&2; exit 1; }
done
cd ..
npx wrangler deploy
