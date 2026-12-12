#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
version=cli-v0.6.0
asset=hephaestus-linux-amd64
bin_dir="$repo_dir/bin/$version"
binary="$bin_dir/$asset"

if [[ ! -x "$binary" ]]; then
  mkdir -p -- "$bin_dir"
  download="$(mktemp "$bin_dir/$asset.XXXXXX")"
  trap 'rm -f -- "$download"' EXIT
  curl --fail --silent --show-error --location --retry 3 \
    --output "$download" \
    "https://github.com/soumil4561/hephasteus/releases/download/$version/$asset"
  chmod +x -- "$download"
  mv -f -- "$download" "$binary"
fi

"$binary" batch \
  --input-dir "$repo_dir/assets/images" \
  --output-dir "$repo_dir/public/images" \
  --config "$repo_dir/config/hephaestus.json" \
  --jobs 4

