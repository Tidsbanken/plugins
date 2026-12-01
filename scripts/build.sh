#!/usr/bin/env bash
# scripts/build.sh: zips each plugin as it is committed into dist/<name>-<version>.zip, with the plugin's folder at the top of the archive.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist

for manifest in plugins/*/.claude-plugin/plugin.json; do
  name=$(jq -r .name "$manifest")
  version=$(jq -r .version "$manifest")
  git archive --format=zip --prefix="$name/" --output="dist/$name-$version.zip" "HEAD:plugins/$name"
  echo "dist/$name-$version.zip"
done
