# Concise manual workflow guides

Start with [the guide index](CONDENSED-GUIDES.md).

The `condensed-workflows` folder contains **15 Markdown guides**, one per workflow, covering all **105 steps**. Each step explains its inputs, specific tools, practical actions, output and completion check, independently of the application.

The earlier long-form playbooks and individual beginner guides have been removed. Their templates, outdated supporting documents and obsolete generation scripts have also been removed.

The `tools` folder retains the condensed guide generator/validator and the procedure/tool data still required by the existing application. Do not remove `procedures.py` or `tool_registry.py` without updating those dependencies.

## Validate

Run `python tools/validate_condensed_guides.py` from this folder.
