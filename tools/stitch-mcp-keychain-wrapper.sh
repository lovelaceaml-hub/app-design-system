#!/bin/zsh
set -euo pipefail

STITCH_API_KEY="$(/usr/bin/security find-generic-password -a "anthony" -s "codex-stitch-api-key" -w)"
export STITCH_API_KEY

exec /Users/anthony/.nvm/versions/node/v24.18.0/bin/node \
  /Users/anthony/.nvm/versions/node/v24.18.0/lib/node_modules/@_davideast/stitch-mcp/bin/stitch-mcp.js \
  "$@"
