#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
version=cli-v1.0.0
asset=hephaestus-linux-amd64
bin_dir="$repo_dir/bin/$version"
binary="$bin_dir/$asset"
release_url="https://github.com/soumil4561/hephasteus/releases/download/$version"

download_asset() {
  local name="$1" destination="$2"
  printf 'Downloading %s from Hephaestus %s.\n' "$name" "$version"
  curl --fail --silent --show-error --location --retry 3 \
    --output "$destination" "$release_url/$name"
}

verify_binary() {
  local actual
  actual="$(sha256sum < "$1")" || return
  [[ "${actual%% *}" == "${expected_sha,,}" ]]
}

mkdir -p -- "$bin_dir"
exec 9>"$bin_dir/.lock"
flock 9

temp_dir="$(mktemp -d "$bin_dir/.download.XXXXXX")"
checksum_file="$temp_dir/checksum"
downloaded_binary="$temp_dir/$asset"
trap 'rm -rf -- "$temp_dir"' EXIT

download_asset "$asset.sha256" "$checksum_file"
expected_sha="$(awk -v asset="$asset" '$2 == asset || $2 == "*" asset { print $1 }' "$checksum_file")"
if [[ ! "$expected_sha" =~ ^[[:xdigit:]]{64}$ ]]; then
  printf 'Expected exactly one valid SHA-256 entry for %s.\n' "$asset" >&2
  exit 1
fi

if [[ -f "$binary" ]]; then
  printf 'Verifying cached %s.\n' "$asset"
  if verify_binary "$binary"; then
    printf 'SHA-256 verified. Reusing cached %s.\n' "$asset"
  else
    printf 'Cached %s failed SHA-256 verification. Removing it before retrying.\n' "$asset" >&2
    rm -- "$binary"
  fi
fi

if [[ ! -f "$binary" ]]; then
  download_asset "$asset" "$downloaded_binary"
  printf 'Verifying downloaded %s.\n' "$asset"
  if ! verify_binary "$downloaded_binary"; then
    printf 'Downloaded %s failed SHA-256 verification.\n' "$asset" >&2
    exit 1
  fi
  chmod +x -- "$downloaded_binary"
  mv -fT -- "$downloaded_binary" "$binary"
  printf 'SHA-256 verified. Installed %s.\n' "$binary"
elif [[ ! -x "$binary" ]]; then
  chmod +x -- "$binary"
fi

printf 'Generating images from assets/images into public/images.\n'
"$binary" batch \
  --input-dir "$repo_dir/assets/images" \
  --output-dir "$repo_dir/public/images" \
  --config "$repo_dir/config/hephaestus.json" \
  --jobs 4

printf 'Generating blog images from content/blog into public/blog.\n'
cd "$repo_dir"
node scripts/blog-assets.js "$temp_dir/blog"
"$binary" batch \
  --input-dir "$temp_dir/blog" \
  --output-dir "$repo_dir/public/blog" \
  --config "$repo_dir/config/hephaestus-blog.json" \
  --jobs 4
printf 'Image generation complete.\n'
