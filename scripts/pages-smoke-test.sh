#!/usr/bin/env bash
# Post-deploy smoke tests for GitHub Pages. Exits non-zero on failure.
set -euo pipefail

BASE_URL="${PAGES_BASE_URL:-https://shushtarwolf.github.io/goharan-gostar-website}"
EXPECTED_SHA="${1:?usage: pages-smoke-test.sh <expected-sha>}"
MAX_WAIT_SEC="${SMOKE_VERSION_TIMEOUT_SEC:-300}"
POLL_SEC="${SMOKE_VERSION_POLL_SEC:-10}"

echo "Smoke test base=${BASE_URL} expected_sha=${EXPECTED_SHA}"

deadline=$((SECONDS + MAX_WAIT_SEC))
live_sha=""
while [ "$SECONDS" -lt "$deadline" ]; do
  if live_json="$(curl -fsSL "${BASE_URL}/version.json" 2>/dev/null)"; then
    live_sha="$(echo "$live_json" | jq -r '.sha // empty')"
    if [ "$live_sha" = "$EXPECTED_SHA" ]; then
      echo "version.json matches (${live_sha})"
      break
    fi
    echo "version.json sha=${live_sha:-<empty>} (waiting for ${EXPECTED_SHA})"
  else
    echo "version.json not available yet"
  fi
  sleep "$POLL_SEC"
done

if [ "$live_sha" != "$EXPECTED_SHA" ]; then
  echo "::error::Timed out waiting for live version.json sha=${EXPECTED_SHA}"
  exit 1
fi

check_page() {
  local url="$1"
  local marker="$2"
  local html
  html="$(curl -fsSL "$url")"
  if ! grep -qF "$marker" <<<"$html"; then
    echo "::error::Missing marker ${marker@Q} on ${url}"
    exit 1
  fi
  echo "OK ${url}"
}

check_page "${BASE_URL}/fa/" "GXPORE"
check_page "${BASE_URL}/fa/articles/" "مقالات"
check_page "${BASE_URL}/fa/products/pva-shrink-wrap-film/" "/products/pva-shrink-wrap-film"
check_page "${BASE_URL}/fa/articles/what-is-pva-water-soluble-film/" "پلی وینیل الکل"

echo "All smoke checks passed."