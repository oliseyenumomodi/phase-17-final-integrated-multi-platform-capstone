#!/usr/bin/env bash
set -euo pipefail
digest="${1:-}"
if [[ ! "$digest" =~ ^sha256:[0-9a-f]{64}$ ]]; then
  echo "Expected an immutable sha256 digest." >&2
  exit 2
fi
echo "Record previous stable digest."
echo "Deploy approved digest: $digest"
echo "Run database migration, readiness and external smoke test."
echo "Rollback automatically when the health gate fails."
