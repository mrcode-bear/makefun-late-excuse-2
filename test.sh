#!/bin/sh
set -eu
cd "$(dirname "$0")"
node main.ts > /tmp/entry-late-excuse-2.txt
python3 - <<'PY'
text = open("/tmp/entry-late-excuse-2.txt").read().strip()
assert "\n" not in text, "entry must be one line"
assert len(text) <= 120, f"entry too long: {len(text)}"
assert "late" in text.lower(), "entry must mention being late"
print(f"ok: {len(text)} chars, one line, mentions late")
PY
