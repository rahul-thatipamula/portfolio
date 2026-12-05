#!/usr/bin/env bash
# One-time: enable the portfolio virtual host on the VM (nginx must already be installed).
set -euo pipefail
scp "$(dirname "$0")/nginx-portfolio.conf" axivion-core:/tmp/
ssh axivion-core 'sudo mv /tmp/nginx-portfolio.conf /etc/nginx/sites-available/portfolio &&
  sudo ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio &&
  sudo nginx -t && sudo systemctl reload nginx'
