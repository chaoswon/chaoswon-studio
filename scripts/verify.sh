#!/usr/bin/env bash
set -euo pipefail

base="${BASE_URL:-https://chaoswon.club}"
base="${base%/}"
[[ "$base" =~ ^https?://[^/[:space:]]+$ ]] || { echo 'Expected BASE_URL to be an HTTP(S) origin' >&2; exit 2; }
case "${DRY_RUN:-0}" in
  1) echo "DRY_RUN: $base/ -> /portal-assets/*.js and /portal-static/favicon.png"; exit 0 ;;
  0) ;;
  *) echo 'DRY_RUN must be 0 or 1' >&2; exit 2 ;;
esac

check() {
  local path="$1" expected="$2" output="${3:-/dev/null}" meta
  meta="$(curl -fsS --max-time 15 -o "$output" -w '%{http_code} %{content_type}' "$base$path")"
  echo "$path -> $meta"
  if ! grep -Eiq "^200 ($expected)(;|$)" <<< "$meta"; then
    echo "Expected HTTP 200 and $expected for $path" >&2
    exit 1
  fi
}

html="$(mktemp)"
trap 'rm -f "$html"' EXIT
check / 'text/html' "$html"
assets="$(grep -oE '/portal-assets/[a-zA-Z0-9._/-]+\.js' "$html" | sort -u || true)"
[[ -n "$assets" ]] || { echo 'Missing portal JavaScript bundle' >&2; exit 1; }
while IFS= read -r asset; do
  check "$asset" '(application|text)/javascript'
done <<< "$assets"
check /portal-static/favicon.png 'image/png'
