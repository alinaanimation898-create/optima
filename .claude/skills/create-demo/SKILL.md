---
name: create-demo
description: >-
  Retired: new demo stands are built with the partner demo builder (the ALTAI Optima MCP connector in regular Claude
  chat, or the build-demo skill in the ALTAI repo's demo-builder/). Use when asked to "создать демо", "сделай демо для
  сайта X", "new demo for <company>": follow the pointer below.
---

# create-demo (retired)

The template knowledge-base generator that lived here (`prompt_builder.py`, `create_demo.py`) is gone (ALTAI #70): it
filled a fixed template with invented filler. Demos are now built by an agent that writes the knowledge base from the
site's facts and passes a quality gate:
- **Regular Claude chat:** add the ALTAI Optima connector (partner portal → «Демо») and ask «сделай демо для <сайт>».
- **Terminal agent:** the `build-demo` skill from the ALTAI repo `demo-builder/` (`START.md` there).

`scripts/demo_api.py` stays: the `update-demo` skill uses it.
