#!/bin/bash
# Compute Papaya FLC due dates from anchor dates.
# Usage: bin/flc-dates.sh DEV_START [PRODUCTION]
# Example: bin/flc-dates.sh 2026-07-01 2026-09-15
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: bin/flc-dates.sh DEV_START [PRODUCTION]"
  echo "  DEV_START   — development start date (YYYY-MM-DD)"
  echo "  PRODUCTION  — production date (YYYY-MM-DD, optional)"
  exit 1
fi

dev_start="$1"
production="${2:-}"

offset_days() {
  local base="$1"
  local days="$2"
  if date -v-"${days}"d -j -f "%Y-%m-%d" "$base" +%Y-%m-%d >/dev/null 2>&1; then
    date -v-"${days}"d -j -f "%Y-%m-%d" "$base" +%Y-%m-%d
  else
    date -d "$base - $days days" +%Y-%m-%d
  fi
}

echo "# FLC due dates"
echo ""
echo "| Dev start | $dev_start |"
if [ -n "$production" ]; then
  echo "| Production | $production |"
fi
echo ""
echo "| Step ID | Due |"
echo "|---------|-----|"

emit() {
  local id="$1"
  local label="$2"
  echo "| $id | $label |"
}

# Pre-dev offsets
for id in flc-pre-concept-brief flc-feature-milestones-gantt flc-discovery-prd; do
  emit "$id" "$(offset_days "$dev_start" 42)"
done

for id in flc-prd-initial-review flc-prd-approval flc-management-gate flc-games-handshake flc-kickoff flc-art-kickoff flc-art-grooming; do
  emit "$id" "$(offset_days "$dev_start" 28)"
done

for id in flc-ba-bi-grooming flc-dev-grooming flc-dev-plan-approval flc-jira-gantt; do
  emit "$id" "$(offset_days "$dev_start" 14)"
done

emit "flc-qa-test-cases" "$(offset_days "$dev_start" 7)"
emit "flc-art-design-approval" "$(offset_days "$dev_start" 7)"

emit "flc-initial-sprints" "ongoing ($dev_start → production)"
emit "flc-ba-bi-validation" "ongoing"
emit "flc-economy-config-approval" "ongoing"
emit "flc-additional-sprints" "ongoing"

if [ -n "$production" ]; then
  emit "flc-ops-config-review" "$(offset_days "$production" 21)"
  for id in flc-playtest flc-faqs-creation flc-final-playtest flc-cx-handover flc-pre-launch-meeting; do
    emit "$id" "$(offset_days "$production" 14)"
  done
  emit "flc-tech-sanity" "$production"
  emit "flc-production-monitoring" "ongoing from $production"
  emit "flc-ba-sanity" "$production"
  emit "flc-ab-test" "$production"
  emit "flc-poc-game-implementation" "after AB success"
  emit "flc-all-games-handover" "after AB success"
  emit "flc-retro" "after rollout"
  emit "flc-last-sprints" "ongoing until $production"
else
  echo "| (production steps) | set PRODUCTION date |"
fi

echo ""
echo "Paste Due column into flc-tracker.md or create tasks with matching flc_step + due."
