#!/usr/bin/env bash
# Usage: scripts/fill-placeholders.sh <ACCOUNT_ID> [DIST_ID]
# Copies iam/ and s3/ into build/ with the placeholders replaced. The originals stay untouched.
set -euo pipefail
ACC="${1:?usage: $0 <ACCOUNT_ID> [DIST_ID]}"; DIST="${2:-<DIST_ID>}"
cd "$(dirname "$0")/.."
rm -rf build && mkdir -p build
cp -r iam s3 build/
find build -name '*.json' -exec sed -i "s|<ACCOUNT_ID>|$ACC|g; s|<DIST_ID>|$DIST|g" {} +
echo "Wrote build/iam and build/s3 for account $ACC"
