# Build notes

Fresh repair build for makefun-late-excuse-2, authored directly in this directory.

- Gate: funny excuse for being late, one line, at most 120 characters.
- Approach: flipped the snooze button — the alarm snoozed the sleeper back — for a short, relatable punchline that fits the tight limit.
- `main.ts` validates length, single line, and the lateness mention before writing `/output/entry.txt` (falling back to `output/entry.txt` locally).
- `test.sh` runs the program and re-checks the gate with Python.
- Node.js standard library only; no dependencies, no network, no spending.
