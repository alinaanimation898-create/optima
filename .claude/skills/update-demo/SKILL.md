---
name: update-demo
description: >-
  Retired: existing demo tenants are updated with the partner demo builder (the ALTAI Optima MCP connector in regular
  Claude chat, or the build-demo skill). Use when asked to "обнови демо", "поправь базу знаний демо X", "update demo <id>":
  follow the pointer below.
---

# update-demo (retired)

Demos of Vera are changed only with the partner demo builder (ALTAI #683). The server refuses changes from the scripts that
lived here (HTTP 426, nothing is saved); old copies of them can only read. Use one of these:
- **Regular Claude chat:** the ALTAI Optima connector (partner portal → «Демо»), then ask «обнови демо <название>». It is always up to
  date.
- **Terminal agent:** the `build-demo` skill, installed in `~/.altai/demo-builder/`. Not installed: follow
  `https://altai-optima-media.s3.eu-north-1.amazonaws.com/partners/demo-builder/START.md`. Then follow «Updating a demo» in its
  `SKILL.md`: `pull` also downloads demos you did not build, `update --presentation-only` changes only the look and the greeting.

## Keep build-demo up to date
- **When:** before every new demo and before every update of a demo.
- **How:** `python3 -I ~/.altai/demo-builder/sync.py`, then read `~/.altai/demo-builder/SKILL.md` again.
- **Installed version:** `python3 -I ~/.altai/demo-builder/scripts/push_demo.py version` (a copy that does not know this
  command is out of date).
- **The server says the skill is out of date (HTTP 426):** nothing was saved; run the sync and repeat the change.
