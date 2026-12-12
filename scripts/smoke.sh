#!/usr/bin/env bash
set -euo pipefail
base="${BASE_URL:-http://localhost:5082}"
for id in 1 50000 100000; do
  test "$(curl -fsS "$base/baseline/$id")" = "$(curl -fsS "$base/indexed/$id")"
done
for variant in baseline indexed; do
  test "$(curl -sS -o /dev/null -w '%{http_code}' "$base/$variant/100001")" = 404
done
echo "Equivalence checks passed"
