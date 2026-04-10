#!/bin/bash
set -e

# Bundle size tracking script for Dueit
# Usage: ./scripts/check-bundle-size.sh [--save-baseline]
#
# Runs an Expo web export, measures JS bundle sizes, and compares
# against a threshold and optional baseline file.

THRESHOLD_KB=20480  # 20 MB
OUTPUT_DIR="/tmp/dueit-bundle-check"
BASELINE_FILE=".bundle-baseline.json"
SAVE_BASELINE=false

if [ "$1" = "--save-baseline" ]; then
  SAVE_BASELINE=true
fi

# ── Build ────────────────────────────────────────────────────────
echo "Building bundle for size check..."
rm -rf "$OUTPUT_DIR"
npx expo export --platform web --output-dir "$OUTPUT_DIR" 2>/dev/null

# ── Measure JS bundles ───────────────────────────────────────────
JS_FILES=$(find "$OUTPUT_DIR" -name "*.js" -type f)

if [ -z "$JS_FILES" ]; then
  echo "ERROR: No JS files found in build output"
  exit 1
fi

TOTAL_BYTES=0
declare -a FILE_SIZES=()

while IFS= read -r file; do
  SIZE=$(wc -c < "$file")
  TOTAL_BYTES=$((TOTAL_BYTES + SIZE))
  REL_PATH="${file#$OUTPUT_DIR/}"
  FILE_SIZES+=("$SIZE $REL_PATH")
done <<< "$JS_FILES"

TOTAL_KB=$((TOTAL_BYTES / 1024))
TOTAL_MB=$(awk "BEGIN {printf \"%.2f\", $TOTAL_BYTES / 1048576}")

# ── Summary ──────────────────────────────────────────────────────
echo ""
echo "=== Bundle Size Report ==="
echo "Total JS: ${TOTAL_KB} KB (${TOTAL_MB} MB)"
echo "Threshold: ${THRESHOLD_KB} KB ($(awk "BEGIN {printf \"%.0f\", $THRESHOLD_KB / 1024}") MB)"
echo ""
echo "Top files by size:"
printf '%s\n' "${FILE_SIZES[@]}" | sort -rn | head -10 | while read -r size name; do
  kb=$((size / 1024))
  printf "  %6d KB  %s\n" "$kb" "$name"
done

# ── Baseline comparison ──────────────────────────────────────────
if [ -f "$BASELINE_FILE" ] && [ "$SAVE_BASELINE" = false ]; then
  BASELINE_BYTES=$(grep '"total_bytes"' "$BASELINE_FILE" | grep -o '[0-9]*')
  if [ -n "$BASELINE_BYTES" ] && [ "$BASELINE_BYTES" -gt 0 ]; then
    DIFF_BYTES=$((TOTAL_BYTES - BASELINE_BYTES))
    DIFF_KB=$((DIFF_BYTES / 1024))
    if [ "$DIFF_BYTES" -ge 0 ]; then
      SIGN="+"
    else
      SIGN=""
    fi
    DIFF_PCT=$(awk "BEGIN {printf \"%.1f\", ($DIFF_BYTES / $BASELINE_BYTES) * 100}")
    echo ""
    echo "vs baseline: ${SIGN}${DIFF_KB} KB (${SIGN}${DIFF_PCT}%)"
  fi
fi

# ── Save baseline ────────────────────────────────────────────────
if [ "$SAVE_BASELINE" = true ]; then
  cat > "$BASELINE_FILE" <<BASELINE_EOF
{
  "total_bytes": $TOTAL_BYTES,
  "total_kb": $TOTAL_KB,
  "date": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "commit": "$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")"
}
BASELINE_EOF
  echo ""
  echo "Baseline saved to $BASELINE_FILE"
fi

# ── GitHub Actions integration ───────────────────────────────────
if [ -n "$GITHUB_STEP_SUMMARY" ]; then
  {
    echo "## Bundle Size Report"
    echo ""
    echo "| Metric | Value |"
    echo "|--------|-------|"
    echo "| Total JS | **${TOTAL_KB} KB** (${TOTAL_MB} MB) |"
    echo "| Threshold | ${THRESHOLD_KB} KB |"

    if [ -f "$BASELINE_FILE" ] && [ "$SAVE_BASELINE" = false ] && [ -n "$BASELINE_BYTES" ] && [ "$BASELINE_BYTES" -gt 0 ]; then
      echo "| vs Baseline | ${SIGN}${DIFF_KB} KB (${SIGN}${DIFF_PCT}%) |"
    fi

    echo ""
    echo "<details><summary>File breakdown (top 10)</summary>"
    echo ""
    echo '```'
    printf '%s\n' "${FILE_SIZES[@]}" | sort -rn | head -10 | while read -r size name; do
      kb=$((size / 1024))
      printf "%6d KB  %s\n" "$kb" "$name"
    done
    echo '```'
    echo "</details>"
  } >> "$GITHUB_STEP_SUMMARY"
fi

# ── Cleanup ──────────────────────────────────────────────────────
rm -rf "$OUTPUT_DIR"

# ── Threshold check ──────────────────────────────────────────────
echo ""
if [ "$TOTAL_KB" -gt "$THRESHOLD_KB" ]; then
  echo "FAIL: Bundle size ${TOTAL_KB} KB exceeds ${THRESHOLD_KB} KB threshold"
  exit 1
fi

echo "OK: Bundle size within threshold"
