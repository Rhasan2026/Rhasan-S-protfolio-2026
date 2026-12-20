#!/bin/bash
# Visual QA via vision model; output to JSON file then print content field.
CHECK='You are a strict UI QA reviewer for a dark-themed ("Obsidian Cyber-Minimalist", background #09090B) agency website. Inspect this FULL-page screenshot and report ONLY real problems: text overflow or overlap, unreadable contrast, broken images (gray boxes/missing), misaligned cards or columns, unexpected large empty gaps (over ~350px) inside the page flow, unstyled raw HTML look, leftover placeholders (TODO/XXX/undefined/NaN/【】), or a completely blank/empty 3D canvas region on the hero. Ignore section spacing that looks intentional and ignore the fixed glass navbar overlapping content when scrolling. If correct, reply exactly: OK. Otherwise list each problem in one short line.'
for f in "$@"; do
  echo "=== $(basename "$f") ==="
  out="/tmp/render/qa_$(basename "$f" .png).json"
  z-ai vision -p "$CHECK" -i "$f" -o "$out" >/dev/null 2>&1
  python3 -c "import json; print(json.load(open('$out'))['choices'][0]['message']['content'])"
  echo ""
done
