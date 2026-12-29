#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

# Keep server identities and paths in the operator's local checkout.
if [[ -f .deploy/env ]]; then
  source .deploy/env
fi
[[ -f package.json && -f src/main.tsx && -f scripts/verify.sh ]] || fail 'Incomplete portal checkout'
[[ "${DRY_RUN:-0}" =~ ^[01]$ ]] || fail 'DRY_RUN must be 0 or 1'
[[ "${WEB_APP:-portal}" == portal ]] || fail 'Only the portal can be published here'
remote_dir="${PORTAL_REMOTE_DIR:-}"
if [[ -n "$remote_dir" ]]; then
  [[ "$remote_dir" =~ ^(/[a-zA-Z0-9_][a-zA-Z0-9._-]*)*/portal-dist$ ]] || fail 'Invalid PORTAL_REMOTE_DIR'
fi
if [[ "${DRY_RUN:-0}" == 1 ]]; then
  echo 'DRY_RUN: build dist/ -> studio-origin -> studio-edge -> verify /'
  DRY_RUN=1 bash scripts/verify.sh
  exit 0
fi

[[ -n "$remote_dir" && -n "${PORTAL_ORIGIN_HOSTNAME:-}" ]] || fail 'Set PORTAL_REMOTE_DIR and PORTAL_ORIGIN_HOSTNAME'
[[ -f .deploy/ssh_config ]] || fail 'Missing .deploy/ssh_config'
ssh_opts=(-F .deploy/ssh_config -o StrictHostKeyChecking=yes -o ConnectTimeout=8)
origin_cmd=(ssh -o BatchMode=yes)
if [[ -n "${SSHPASS:-}" ]]; then
  origin_cmd=(sshpass -e ssh)
fi
origin_host="$("${origin_cmd[@]}" "${ssh_opts[@]}" studio-origin hostname)"
[[ "$origin_host" == "$PORTAL_ORIGIN_HOSTNAME" ]] || fail 'Unexpected origin hostname'
edge_host="$(ssh -o BatchMode=yes "${ssh_opts[@]}" studio-edge hostname)"
[[ -n "$edge_host" && "$edge_host" != "$origin_host" ]] || fail 'Expected a separate edge host'

if [[ "${SKIP_BUILD:-0}" != 1 ]]; then
  npm run build
fi
[[ -f dist/portal-static/favicon.png && -d dist/portal-assets ]] || fail 'Missing portal resources'
grep -q '/portal-assets/' dist/index.html || fail 'Unexpected index.html'

stamp="$(date -u +%Y%m%dT%H%M%SZ)-$$"
publish() {
  local host="$1" backup="$2/portal-dist-$stamp"
  shift 2
  [[ "$backup" =~ ^(/[a-zA-Z0-9_][a-zA-Z0-9._-]*)+$ ]] || fail 'Invalid backup path'
  echo "[$host] backup $backup"
  "$@" "${ssh_opts[@]}" "$host" "sh -s" <<REMOTE
set -e
if [ -d '$remote_dir' ]; then
  mkdir -p '$backup'
  cp -a '$remote_dir/.' '$backup/'
fi
REMOTE
  rsync -az --delay-updates --delete-after -e "$* ${ssh_opts[*]}" dist/ "$host:$remote_dir/"
}
publish studio-origin "${BACKUP_DIR:-/tmp/studio-backups}" "${origin_cmd[@]}"
publish studio-edge "${CLOUD_BACKUP_DIR:-/tmp/studio-backups}" ssh -o BatchMode=yes
ssh -o BatchMode=yes "${ssh_opts[@]}" studio-edge "chmod -R a+rX '$remote_dir'"
if [[ "${SKIP_VERIFY:-0}" != 1 ]]; then
  bash scripts/verify.sh
fi
