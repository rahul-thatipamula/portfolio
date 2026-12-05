#!/usr/bin/env bash
# Build the site and publish it to the Axivion VM (needs `Host axivion-core` in ~/.ssh/config).
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci --no-audit --no-fund
npm run build
rsync -az --delete dist/ axivion-core:/tmp/portfolio-dist/
ssh axivion-core 'sudo mkdir -p /var/www/portfolio && sudo rsync -a --delete /tmp/portfolio-dist/ /var/www/portfolio/'
echo "deployed -> http://rahul-thatipamula.axivion.in"
