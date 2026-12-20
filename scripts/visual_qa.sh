#!/bin/bash
# Visual QA of every captured page via the vision model.
CHECK='You are a strict UI QA reviewer for a dark-themed ("Obsidian Cyber-Minimalist", background #09090B) agency website. Inspect the screenshot and report ONLY problems: text overflow or overlap, unreadable contrast, broken images (gray/missing), misaligned cards/columns, empty regions, unstyled HTML (looks like raw default styling), leftover placeholders like TODO/XXX/undefined/NaN, or broken fonts (squares). If the page looks correct, reply exactly: OK. Otherwise list each problem in one short line.'

for f in "$@"; do
  echo "=== $(basename "$f") ==="
  z-ai vision -p "$CHECK" -i "$f" 2>/dev/null | tail -n +3
  echo ""
done
