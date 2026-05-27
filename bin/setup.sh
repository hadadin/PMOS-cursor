#!/bin/bash
set -e

echo "=== PM OS Setup ==="
echo ""

# Prefer user-local node if system PATH lacks npm
if [ -x "$HOME/.local/node-v22.11.0-darwin-arm64/bin/npm" ]; then
  export PATH="$HOME/.local/node-v22.11.0-darwin-arm64/bin:$PATH"
fi

# Check Node
if ! command -v node &> /dev/null; then
  echo "ERROR: Node.js is required but not installed."
  echo "Install via: https://nodejs.org/ or 'brew install node'"
  exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
  echo "WARNING: Node 20+ recommended. You have $(node -v)"
fi

echo "✓ Node $(node -v)"

# Install dashboard deps
echo ""
echo "Installing dashboard dependencies..."
cd "$(dirname "$0")/../dashboard"
npm install
echo "✓ Dashboard dependencies installed"

# Validate vault structure
cd "$(dirname "$0")/.."
echo ""
echo "Validating vault structure..."

MISSING=0
for dir in company/projects company/tasks company/meetings company/kpis company/stakeholders company/domains company/decisions knowledge/execution journal/day journal/week journal/month journal/quarter journal/year raw/inbox raw/transcripts raw/articles raw/data knowledge skills templates/tpl-project atlas meta connectors/sync-prompts dashboard/app dashboard/lib; do
  if [ ! -d "$dir" ]; then
    echo "  MISSING: $dir/"
    MISSING=$((MISSING + 1))
  fi
done

for file in AGENTS.md MEMORY.md 00-index.md 00-dashboard.md log.md; do
  if [ ! -f "$file" ]; then
    echo "  MISSING: $file"
    MISSING=$((MISSING + 1))
  fi
done

if [ $MISSING -eq 0 ]; then
  echo "✓ All required files and folders present"
else
  echo "WARNING: $MISSING items missing. The vault may need repair."
fi

# Obsidian plugins
echo ""
echo "Obsidian plugins needed (install manually in Obsidian → Settings → Community Plugins):"
echo "  1. Dataview"
echo "  2. Templater"
echo "  3. Periodic Notes"
echo ""
echo "After installing: trust the authors and enable each plugin."

echo ""
echo "=== Setup complete ==="
echo ""
echo "Next steps:"
echo "  1. Open this folder in Cursor (Brain activates automatically)"
echo "  2. Open this folder as a vault in Obsidian"
echo "  3. Double-click bin/Open PM OS Dashboard.command (or: bin/open-dashboard.sh)"
echo "  4. Create a project: bin/new-project.sh proj-<slug> \"Title\""
echo ""
