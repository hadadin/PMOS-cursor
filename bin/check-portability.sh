#!/bin/bash
# Fails if any absolute paths leak into the vault (CI-safe)

VAULT_ROOT="$(dirname "$0")/.."
cd "$VAULT_ROOT"

echo "Checking for absolute paths..."

# Search for common absolute path patterns (exclude .git, node_modules, binary files)
VIOLATIONS=$(grep -r --include="*.md" --include="*.ts" --include="*.tsx" --include="*.json" --include="*.yaml" --include="*.sh" \
  -E '(/Users/|/home/|C:\\)' \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next \
  . 2>/dev/null | grep -v "check-portability.sh" | grep -v ".git/" || true)

if [ -n "$VIOLATIONS" ]; then
  echo "FAIL: Absolute paths found:"
  echo "$VIOLATIONS"
  exit 1
else
  echo "✓ No absolute paths found. Vault is portable."
  exit 0
fi
