<div align="center">

<img src="../../assets/hero-banner.svg" alt="3x3090 AI Lab — Servidor de IA Local Autoalojado con 3x RTX 3090" width="100%" />

<br />

<p>
  <img src="../../assets/icons/globe.svg" width="18" height="18" align="absmiddle" alt="" />&nbsp;
  <a href="../../README.md">English</a> ·
  <a href="../../README.ru.md">Русский</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <strong>Español</strong> ·
  <a href="README.de.md">Deutsch</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://sayomiyori.github.io/3x3090-ai-lab/"><strong>Panel Interactivo de Benchmarks</strong></a> ·
  <a href="../../llms.txt"><code>llms.txt</code></a>
</p>

<p>
  <a href="https://github.com/sayomiyori/3x3090-ai-lab/stargazers"><img src="https://img.shields.io/github/stars/sayomiyori/3x3090-ai-lab?style=flat-square&logo=github&color=22C55E&labelColor=0F172A" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/GPUs-3%C3%97%20RTX%203090%20(72%20GiB)-22C55E?style=flat-square&logo=nvidia&logoColor=22C55E&labelColor=0F172A" alt="3x RTX 3090 72 GiB" />
  <img src="https://img.shields.io/badge/PCIe%20P2P%20%2B%20NCCL-24.71%20GB%2Fs%20(7.9%C3%97)-38BDF8?style=flat-square&labelColor=0F172A" alt="PCIe P2P NCCL 24.71 GB/s" />
  <img src="https://img.shields.io/badge/llama.cpp-Tensor%20Parallel%20%2B%20MTP-F59E0B?style=flat-square&labelColor=0F172A" alt="llama.cpp Tensor Parallel and MTP" />
  <img src="https://img.shields.io/badge/1C%3AEnterprise%208-MCP%20(OData%20%2B%20COM)-22C55E?style=flat-square&labelColor=0F172A" alt="1C Enterprise MCP" />
</p>

</div>

---

**3x3090 AI Lab** es una bitácora de ingeniería verificada en hardware real y un conjunto de herramientas de producción para construir un **servidor de IA local autoalojado con 3× RTX 3090 (72 GiB VRAM)** sobre **Ubuntu 24.04 + AMD EPYC 7543 (128 líneas PCIe 4.0, 3× Gen4 ×16) + Supermicro H12SSL-i + 512 GB DDR4 RAM (`503 GiB` visibles en Linux)** con orquestador **GPU Mutex (`gpu-manager`)** (`1+1+1`, `2+1 TP=2` cuando `vLLM TP=3` falla por `KV heads`, y `3-GPU llama.cpp + NCCL`).

Documenta el recorrido completo: configuración bare-metal de Ubuntu, **servidor MCP para 1C:Enterprise 8 (OData + COM)**, espacios de trabajo con **Open WebUI**, **RAG híbrido con Qdrant**, actualización de **VBIOS ASUS TUF RTX 3090 (`AS15 → AS41`)** para **ReBAR de 32 GiB**, **PCIe P2P en 6 direcciones sin NVLink dentro de una VM QEMU/KVM VFIO Q35 (`24,71 GB/s` en NCCL AllReduce — 7,9× sobre SHM)** y ejecución de **Qwen3.8 Flash Next (93,67 GB MoE)** con paralelismo de tensores + NCCL a **80,72 tok/s (16K)** y **70,26 tok/s (128K)**.

---

## <img src="../../assets/icons/speed.svg" width="22" height="22" align="absmiddle" alt="" /> Benchmarks Verificados

### 1. 3× RTX 3090 — Qwen3.8 Flash Next (93,67 GB MoE)

<p align="center">
  <img src="../../assets/chart-3gpu-nccl.svg" alt="Benchmark 3x RTX 3090 Qwen3.8 Flash Next" width="100%" />
</p>

| Ventana de Contexto | Tokens Entrada | Por Capas (Sin P2P) | Tensor + P2P | Tensor + P2P + **NCCL 2.27** | Mejora vs Capas | TTFT (Capas → NCCL) | Pico VRAM |
| :---: | ---: | ---: | ---: | ---: | ---: | :---: | ---: |
| **16K** | 16.128 | 66,46 tok/s | 61,61 tok/s | **80,72 tok/s** | **+21,5%** | 5,55 s → **5,02 s** | 23.144 MiB |
| **64K** | 65.280 | 48,29 tok/s | 58,49 tok/s | **75,30 tok/s** | **+55,9%** | 22,32 s → 23,16 s | 24.018 MiB |
| **128K** | 130.816 | 35,87 tok/s | 55,29 tok/s | **70,26 tok/s** | **+95,9%** | 53,27 s → 79,99 s | 24.034 MiB |

### 2. 1× RTX 3090 — Qwen3.8-27B Q5_K con MTP Integrado y `gpu-unlock`

<p align="center">
  <img src="../../assets/chart-27b-mtp.svg" alt="Benchmark 1x RTX 3090 Qwen3.8-27B MTP" width="100%" />
</p>

- **Cabeza MTP integrada (`--spec-type draft-mtp --spec-draft-n-max 3`)**: sin modelo borrador externo; código corto sube de **38,5 → 70,2 tok/s (+82%)** y *tool calling* de **38,3 → 83,9 tok/s (+119%)**.
- **Contexto 128K + `gpu-unlock`**: a 101K de entrada en frío pasa de **21,6 → 53,0 tok/s (+145%)** y **63,5 tok/s** con caché de prefijo.

### 3. PCIe P2P sin NVLink (NCCL) y RAG Híbrido (Qdrant)

<p align="center">
  <img src="../../assets/chart-p2p-rag.svg" alt="Ancho de banda NCCL PCIe P2P y precisión RAG Híbrido Qdrant" width="100%" />
</p>

---

## <img src="../../assets/icons/terminal.svg" width="22" height="22" align="absmiddle" alt="" /> Inicio Rápido (Sin GPU)

```bash
python -m unittest discover -s manager-demo -p test_archive_catalog.py -v
python -m unittest discover -s local-llm/gpu-manager -v
cd onec-mcp && npm test
```

## <img src="../../assets/icons/folder.svg" width="22" height="22" align="absmiddle" alt="" /> Módulos Principales

- [`ai-hub/`](../../ai-hub/README.md) — Panel de modelos, agente autónomo, gateway LAN y `traceproxy` OpenAI
- [`local-llm/`](../../local-llm/README.md) — Gestor dinámico de 3 GPU (`gpu-manager` VFIO/NCCL), filtro multimedia Open WebUI y `gpu-status`
- [`onec-mcp/`](../../onec-mcp/README.md) — Servidor MCP para 1C:Enterprise 8 (12 herramientas, OData + COM, RBAC y auditoría)
- [`docs/README.md`](../README.md) — Índice completo de documentación técnica
- [`STATUS.md`](../../STATUS.md) — Estado verificado del servidor
