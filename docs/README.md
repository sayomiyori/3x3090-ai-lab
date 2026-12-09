# <img src="../assets/icons/docs.svg" width="24" height="24" align="absmiddle" alt="" /> 3x3090 AI Lab — Documentation Hub

[English README](../README.md) · [Русский README](../README.ru.md) · [**Beginner Glossary (EN)**](glossary.md) · [**Словарь с нуля (RU)**](glossary-ru.md) · [Server Status](../STATUS.md) · [Interactive Dashboard](https://sayomiyori.github.io/3x3090-ai-lab/) · [`llms.txt`](../llms.txt)

All technical reports, hardware benchmarks, deployment guides, and diagnostics are organized into four thematic folders.

---

## <img src="../assets/icons/speed.svg" width="20" height="20" align="absmiddle" alt="" /> Benchmarks (`docs/benchmarks/`)

| Document | Hardware / Stack | Headline Measured Result |
| :--- | :--- | :--- |
| [`three-3090-flash-next.md`](benchmarks/three-3090-flash-next.md) | 3× RTX 3090 · EPYC 7543 · H12SSL-i · VFIO Q35 · NCCL 2.27 | **80.72 / 75.30 / 70.26 tok/s** (16K–128K), **24.71 GB/s** PCIe P2P AllReduce (7.9× SHM), ASUS VBIOS `AS15 → AS41` |
| [`llm-speed-27b.md`](benchmarks/llm-speed-27b.md) | 1× RTX 3090 · llama.cpp · Qwen3.8-27B Q5_K | Built-in **MTP `n=3`**: **38.5 → 70.2 tok/s** code (+82%), **38.3 → 83.9 tok/s** tool call (+119%) |
| [`qwen4-35b-stock.md`](benchmarks/qwen4-35b-stock.md) | 1× RTX 3090 · llama.cpp b13004 · Qwen4-35B-A3B `UD-IQ4_XS` | Stock MoE run: **7/7** checks, **110–125 tok/s** decode, 760 ms TTFT at ~1,200-word prompt, 20.6 GiB VRAM |
| [`long-context-27b.md`](benchmarks/long-context-27b.md) | 1× RTX 3090 · 128K ctx · Zagitta `gpu-unlock` | **53.0 tok/s** cold / **63.5 tok/s** warm at 101K input; **+6.9%** prefill (`835.6 tok/s`) |
| [`tuning-manager-14b.md`](benchmarks/tuning-manager-14b.md) | 1× RTX 3090 · vLLM 0.34.0 · Qwen3-14B-AWQ | `--gpu-memory-utilization 0.82` frees **2,402 MiB** with **30/30** accuracy & 0.221 s p50 |
| [`local-media.md`](benchmarks/local-media.md) | 1× RTX 3090 · ComfyUI v0.46.0 · PyTorch 2.9.1 | **FLUX.2 Klein** 4.1 s · **Z-Image Turbo** 6.1 s · **Wan 2.2** 10.1 s / 116.2 s |
| [`knowledge-retrieval-pilot.md`](benchmarks/knowledge-retrieval-pilot.md) | Qdrant In-Memory · FastEmbed · Ryzen 5 5600 | Hybrid BM25 + MiniLM RRF: **20/22 Top-1**, **22/22 Top-3** at **11.61 ms p95** |
| [`minimax-h3-tela.md`](benchmarks/minimax-h3-tela.md) | 1× RTX 3090 · tela 0.5.18 · MiniMax-H3 INT8 ConvRot | First single-card pass: `sm_86` supported, INT8 DiT **21.0 GB resident in 5.7 s**, peak **20 292 MiB**, VAE encoder 256 tokens in **931 ms**; video render waits on a 2.62 GB decoder file |

## <img src="../assets/icons/server.svg" width="20" height="20" align="absmiddle" alt="" /> Infrastructure & Operations (`docs/infrastructure/`)

| Document | Scope |
| :--- | :--- |
| [`server-setup.md`](infrastructure/server-setup.md) | Bare-metal Ubuntu 24.04 LTS setup: NVMe `/srv/models`, SSH keys & UFW, `tmux` CPU/GPU/NVMe sensors, vLLM API |
| [`chat-model-stack.md`](infrastructure/chat-model-stack.md) | Open WebUI stack: RAG documents, Vision model on CPU, ffmpeg video frames, `faster-whisper` ASR |
| [`manager-link-recovery.md`](infrastructure/manager-link-recovery.md) | Resilient 1C channel: SSH tunnel guard timer, signed fallback snapshots with timestamp, 30–40 s reboot recovery |

## <img src="../assets/icons/database.svg" width="20" height="20" align="absmiddle" alt="" /> Retail & 1C Assistants (`docs/assistants/`)

| Document | Scope |
| :--- | :--- |
| [`catalog-assistant.md`](assistants/catalog-assistant.md) | Dual-chat architecture (1C Manager + Storefront Customer), stock-minus-reserve logic, 14B vs 9B model selection |
| [`manager-dialog.md`](assistants/manager-dialog.md) · [`manager-dialog.patch`](assistants/manager-dialog.patch) | Multi-turn clarification logic and public unified diff patch |
| [`manager-qa-2026-11-25.md`](assistants/manager-qa-2026-11-25.md) · [`manager-equipment-slang.md`](assistants/manager-equipment-slang.md) | 50-question domain terminology & multi-turn clarification verification |
| [`storefront-knowledge-2026-11-25.md`](assistants/storefront-knowledge-2026-11-25.md) | Storefront knowledge base, sizing tables, and 100-question QA pass |
| [`storefront-widget-cards-2026-11-25.md`](assistants/storefront-widget-cards-2026-11-25.md) | Open product card context, kit/bundle cart builder, and MAX messenger handoff |
| [`storefront-security-2026-11-25.md`](assistants/storefront-security-2026-11-25.md) | Storefront prompt-injection, PII filtering, origin checks, and admission control |

## <img src="../assets/icons/tools.svg" width="20" height="20" align="absmiddle" alt="" /> Diagnostics & Component Guides

| Guide | Path |
| :--- | :--- |
| Open WebUI Layered Error Reference (RU) | [`docs/diagnostics/openwebui-errors-ru.md`](diagnostics/openwebui-errors-ru.md) |
| AI Hub (Board, Agent, Gateway, TraceProxy) | [`ai-hub/README.md`](../ai-hub/README.md) |
| 3-GPU VFIO / NCCL Profile Switcher | [`local-llm/gpu-manager/README.md`](../local-llm/gpu-manager/README.md) |
| 1C:Enterprise 8 MCP Server (OData & COM) | [`onec-mcp/README.md`](../onec-mcp/README.md) |
| Open WebUI Coding Workspace & Context Plaque | [`openwebui-coding/README.md`](../openwebui-coding/README.md) |
| Ubuntu Systemd Units & 27B Tuning Scripts | [`systemd/README.md`](../systemd/README.md) · [`systemd/tuning-27b/README.md`](../systemd/tuning-27b/README.md) |
| Standalone CLI Utilities (`tools/`) | [`tools/README.md`](../tools/README.md) |

## <img src="../assets/icons/globe.svg" width="20" height="20" align="absmiddle" alt="" /> International Editions (`docs/i18n/`)

- [English (Primary)](../README.md)
- [Русский (Russian)](../README.ru.md)
- [简体中文 (Simplified Chinese)](i18n/README.zh-CN.md)
- [Español (Spanish)](i18n/README.es.md)
- [Deutsch (German)](i18n/README.de.md)
