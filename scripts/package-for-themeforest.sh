#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT_NAME="$(basename "$ROOT_DIR")"
OUTPUT_DIR="${ROOT_DIR}/dist"
ZIP_NAME="${PROJECT_NAME}-themeforest-v$(node -p "require('${ROOT_DIR}/package.json').version").zip"
ZIP_PATH="${OUTPUT_DIR}/${ZIP_NAME}"

echo "==> Real Estate App — ThemeForest packager"
echo "    Project: ${PROJECT_NAME}"
echo ""

cd "$ROOT_DIR"

echo "==> Step 1/3: Verify production build..."
rm -rf .next
npm run build
echo "    Build OK"
echo ""

echo "==> Step 2/3: Create output directory..."
mkdir -p "$OUTPUT_DIR"
rm -f "$ZIP_PATH"
echo ""

echo "==> Step 3/3: Create ZIP (source only, no secrets/caches)..."
cd "$(dirname "$ROOT_DIR")"

zip -r "$ZIP_PATH" "$PROJECT_NAME" \
  -x "${PROJECT_NAME}/node_modules/*" \
  -x "${PROJECT_NAME}/node_modules/**/*" \
  -x "${PROJECT_NAME}/.next/*" \
  -x "${PROJECT_NAME}/.next/**/*" \
  -x "${PROJECT_NAME}/.git/*" \
  -x "${PROJECT_NAME}/.git/**/*" \
  -x "${PROJECT_NAME}/.env.local" \
  -x "${PROJECT_NAME}/.env" \
  -x "${PROJECT_NAME}/.DS_Store" \
  -x "${PROJECT_NAME}/**/.DS_Store" \
  -x "${PROJECT_NAME}/dist/*" \
  -x "${PROJECT_NAME}/dist/**/*" \
  -x "${PROJECT_NAME}/realestate-website/*" \
  > /dev/null

echo ""
echo "==> Done!"
echo "    Upload this file to ThemeForest as your Main File:"
echo "    ${ZIP_PATH}"
echo ""
echo "    Also prepare separately:"
echo "    - Live demo URL"
echo "    - 6+ screenshots (desktop + mobile)"
echo "    - Thumbnail 80x80, preview 590x300"
echo ""
