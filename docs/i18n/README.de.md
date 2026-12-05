<div align="center">

<img src="../../assets/hero-banner.svg" alt="3x3090 AI Lab — Self-Hosted 3x RTX 3090 Lokaler KI-Server" width="100%" />

<br />

<p>
  <img src="../../assets/icons/globe.svg" width="18" height="18" align="absmiddle" alt="" />&nbsp;
  <a href="../../README.md">English</a> ·
  <a href="../../README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.es.md">Español</a> ·
  <strong>Deutsch</strong>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://sayomiyori.github.io/3x3090-ai-lab/"><strong>Interaktives Benchmark-Dashboard</strong></a> ·
  <a href="../../llms.txt"><code>llms.txt</code></a>
</p>

<p>
  <a href="https://github.com/sayomiyori/3x3090-ai-lab/stargazers"><img src="https://img.shields.io/github/stars/sayomiyori/3x3090-ai-lab?style=flat-square&logo=github&color=22C55E&labelColor=0F172A" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/GPUs-3%C3%97%20RTX%203090%20(72%20GiB)-22C55E?style=flat-square&logo=nvidia&logoColor=22C55E&labelColor=0F172A" alt="3x RTX 3090 72 GiB" />
  <img src="https://img.shields.io/badge/PCIe%20P2P%20%2B%20NCCL-24.71%20GB%2Fs%20(7.9%C3%97)-38BDF8?style=flat-square&labelColor=0F172A" alt="PCIe P2P NCCL 24.71 GB/s" />
  <img src="https://img.shields.io/badge/llama.cpp-Tensor%20Parallel%20%2B%20MTP-F59E0B?style=flat-square&labelColor=0F172A" alt="llama.cpp Tensor Parallel and MTP" />
</p>

</div>

---

**3x3090 AI Lab** ist ein hardware-verifiziertes Engineering-Logbuch und Produktions-Toolkit für einen **Self-Hosted KI-Server mit 3× RTX 3090 (72 GiB VRAM)** auf **Ubuntu 24.04 + AMD EPYC 7543 (128 PCIe-4.0-Lanes, 3× Gen4 ×16) + Supermicro H12SSL-i + 512 GB DDR4 RAM (`503 GiB` unter Linux nutzbar)** inklusive **GPU-Mutex-Orchestrator (`gpu-manager`)** (`1+1+1`, `2+1 TP=2` statt `vLLM TP=3` KV-Head-Limit und `3-GPU llama.cpp + NCCL`).

Dokumentiert wird der gesamte Aufbau: Ubuntu-Server, **1C:Enterprise 8 MCP-Server (OData + COM)**, **Open WebUI**, **Hybrid-RAG mit Qdrant**, **ASUS TUF RTX 3090 VBIOS-Update (`AS15 → AS41`)** für **32 GiB ReBAR**, **6-Wege PCIe P2P ohne NVLink in einer QEMU/KVM VFIO Q35 VM (`24,71 GB/s` NCCL AllReduce — 7,9× über SHM)** sowie **Qwen3.8 Flash Next (93,67 GB MoE)** mit `llama.cpp` Tensor-Parallelismus + NCCL bei **80,72 tok/s (16K)** und **70,26 tok/s (128K)**.

---

## <img src="../../assets/icons/speed.svg" width="22" height="22" align="absmiddle" alt="" /> Verifizierte Benchmarks

<p align="center">
  <img src="../../assets/chart-3gpu-nccl.svg" alt="3x RTX 3090 Qwen3.8 Flash Next Benchmark" width="100%" />
</p>

<p align="center">
  <img src="../../assets/chart-27b-mtp.svg" alt="1x RTX 3090 Qwen3.8-27B MTP Benchmark" width="100%" />
</p>

<p align="center">
  <img src="../../assets/chart-p2p-rag.svg" alt="NCCL PCIe P2P Bandbreite und Qdrant Hybrid RAG" width="100%" />
</p>

## <img src="../../assets/icons/terminal.svg" width="22" height="22" align="absmiddle" alt="" /> Schnellstart (ohne GPU)

```bash
python -m unittest discover -s manager-demo -p test_archive_catalog.py -v
python -m unittest discover -s local-llm/gpu-manager -v
cd onec-mcp && npm test
```

## <img src="../../assets/icons/folder.svg" width="22" height="22" align="absmiddle" alt="" /> Zentrale Module

- [`ai-hub/`](../../ai-hub/README.md) — Modell-Dashboard, Agent, LAN-Gateway und OpenAI `traceproxy`
- [`local-llm/`](../../local-llm/README.md) — Dynamischer 3-GPU-Manager (`gpu-manager` VFIO/NCCL), Open WebUI Media-Filter, `gpu-status`
- [`onec-mcp/`](../../onec-mcp/README.md) — 1C:Enterprise 8 MCP-Server (12 Tools, OData + COM, RBAC, Audit)
- [`docs/README.md`](../README.md) — Vollständige Dokumentation · [`STATUS.md`](../../STATUS.md) — Server-Status
