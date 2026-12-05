# Standalone CLI Utilities (`tools/`)

[Back to Repository](../README.md) · [Русская версия](../README.ru.md) · [Documentation Hub](../docs/README.md)

Standalone Python helpers used alongside Open WebUI and Codex CLI on the 3x3090 AI Lab local AI server.

| Script | Purpose | Quick Run |
| --- | --- | --- |
| [`codex2owui.py`](codex2owui.py) | Export Codex CLI conversation sessions into Open WebUI grouped by project folders | `python3 tools/codex2owui.py -o chats.json` |
| [`codex2owui_context.py`](codex2owui_context.py) | Migrate Codex skills, prompts, and workspace context into Open WebUI (dry-run by default) | `python3 tools/codex2owui_context.py` |
| [`openwebui_error_explainer.py`](openwebui_error_explainer.py) | Open WebUI diagnostic filter that maps HTTP / backend / stream errors to actionable Russian diagnostics | Upload via `Admin Panel -> Functions` |

Related troubleshooting guide: [Open WebUI Error Layers Guide (RU)](../docs/diagnostics/openwebui-errors-ru.md).
