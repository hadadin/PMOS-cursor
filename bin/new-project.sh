#!/bin/bash
# Scaffold a new FLC-aware project folder from templates/tpl-project/
# Usage: bin/new-project.sh proj-my-feature ["Human Title"]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TPL="$ROOT/templates/tpl-project"

slug="${1:-}"
title="${2:-}"

if [ -z "$slug" ]; then
  echo "Usage: bin/new-project.sh proj-<slug> [\"Human Title\"]"
  echo "Example: bin/new-project.sh proj-push-opt-in \"Push Opt-In Redesign\""
  exit 1
fi

if [[ "$slug" != proj-* ]]; then
  slug="proj-$slug"
fi

dest="$ROOT/company/projects/$slug"
if [ -d "$dest" ]; then
  echo "ERROR: Project already exists: $dest"
  exit 1
fi

if [ -z "$title" ]; then
  title="$(echo "${slug#proj-}" | tr '-' ' ' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')"
fi

today="$(date +%Y-%m-%d)"

echo "Creating project: $slug"
echo "Title: $title"

mkdir -p "$dest"

# Copy phase scaffold (folders + _index files + .gitkeep)
for part in 01-conceptualization 02-grooming 03-execution 04-launch; do
  mkdir -p "$dest/$part"
  cp "$TPL/$part/_index.md" "$dest/$part/_index.md"
  # Copy subfolders from template
  if [ -d "$TPL/$part" ]; then
    find "$TPL/$part" -mindepth 1 -maxdepth 1 -type d | while read -r sub; do
      subname="$(basename "$sub")"
      mkdir -p "$dest/$part/$subname"
      if [ -f "$sub/.gitkeep" ]; then
        cp "$sub/.gitkeep" "$dest/$part/$subname/.gitkeep"
      fi
    done
  fi
done

# index.md from template
sed -e "s/<% tp.date.now(\"YYYY-MM-DD\") %>/$today/g" \
    -e "s/# <% tp.file.title.replace(\"proj-\", \"\").replace(\/-\/g, \" \") %>/# $title/" \
    "$TPL/index.md" > "$dest/index.md"

# flc-tracker.md — set project link
sed -e "s/project: \"\"/project: \"[[index]]\"/" \
    -e "s/<% tp.date.now(\"YYYY-MM-DD\") %>/$today/g" \
    "$TPL/flc-tracker.md" > "$dest/flc-tracker.md"

# Fix hub title in frontmatter area (template uses dynamic title in H1 only)
echo ""
echo "✓ Created $dest"
echo ""
echo "Next steps:"
echo "  1. Edit $dest/index.md — set domain, subdomain, stakeholders, KPIs"
echo "  2. Set flc.dev_start and flc.production when known"
echo "  3. Run: bin/flc-dates.sh YYYY-MM-DD YYYY-MM-DD  (to compute FLC due dates)"
echo "  4. Link project from domain + stakeholder pages (bidirectional)"
echo "  5. Create first task: company/tasks/task-<slug>-set-dev-start.md"
