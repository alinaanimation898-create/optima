---
name: create-demo
description: >-
  Retired: new demo stands are built with the partner demo builder (the ALTAI Optima MCP connector in regular Claude
  chat, or the build-demo skill). Use when asked to "создать демо", "сделай демо для сайта X", "new demo for <company>":
  follow the pointer below.
---

# create-demo (retired)

Demos of Vera are changed only with the partner demo builder (ALTAI #683). The server refuses changes from the scripts that
lived here (HTTP 426, nothing is saved); old copies of them can only read. Use one of these:
- **Regular Claude chat:** the ALTAI Optima connector (partner portal → «Демо»), then ask «сделай демо для <сайт>». It is always up to
  date.
- **Terminal agent:** the `build-demo` skill, installed in `~/.altai/demo-builder/`. Not installed: follow
  `https://altai-optima-media.s3.eu-north-1.amazonaws.com/partners/demo-builder/START.md`. Then follow its `SKILL.md`.

## Keep build-demo up to date
- **When:** before every new demo and before every update of a demo.
- **How:** `python3 -I ~/.altai/demo-builder/sync.py`, then read `~/.altai/demo-builder/SKILL.md` again.
- **Installed version:** `python3 -I ~/.altai/demo-builder/scripts/push_demo.py version` (a copy that does not know this
  command is out of date).
- **The server says the skill is out of date (HTTP 426):** nothing was saved; run the sync and repeat the change.
