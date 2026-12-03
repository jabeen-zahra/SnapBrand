#!/usr/bin/env bash
# Keeps the backend template catalog identical to the frontend one.
#   usage: sync_catalog.sh          copy frontend -> backend
#          sync_catalog.sh --check  exit 1 if the two copies differ (used in CI)
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$ROOT/frontend/src/data/catalogData.ts"
DST="$ROOT/backend/src/data/catalogData.ts"

if [ "${1:-}" = "--check" ]; then
  if diff -q "$SRC" "$DST" >/dev/null; then
    echo "catalog in sync"
  else
    echo "catalog out of sync: run scripts/sync_catalog.sh" >&2
    exit 1
  fi
else
  mkdir -p "$(dirname "$DST")"
  cp "$SRC" "$DST"
  echo "copied $SRC -> $DST"
fi
