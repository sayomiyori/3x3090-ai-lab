<div align="center">

<img src="assets/hero-banner.svg" alt="3x3090 AI Lab — Self-Hosted 3x RTX 3090 Local AI Server" width="100%" />

<br />

<!-- Language Switcher -->
<p>
  <img src="assets/icons/globe.svg" width="18" height="18" align="absmiddle" alt="" />&nbsp;
  <strong>English</strong> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="docs/i18n/README.zh-CN.md">简体中文</a> ·
  <a href="docs/i18n/README.es.md">Español</a> ·
  <a href="docs/i18n/README.de.md">Deutsch</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://sayomiyori.github.io/3x3090-ai-lab/"><strong>Interactive Benchmark Dashboard</strong></a> ·
  <a href="llms.txt"><code>llms.txt</code></a>
</p>

<!-- Live & Stack Badges -->
<p>
  <a href="https://github.com/sayomiyori/3x3090-ai-lab/stargazers"><img src="https://img.shields.io/github/stars/sayomiyori/3x3090-ai-lab?style=flat-square&logo=github&color=22C55E&labelColor=0F172A" alt="GitHub Stars" /></a>
  <a href="https://github.com/sayomiyori/3x3090-ai-lab/commits/main"><img src="https://img.shields.io/github/last-commit/sayomiyori/3x3090-ai-lab?style=flat-square&logo=git&color=38BDF8&labelColor=0F172A" alt="Last Commit" /></a>
  <img src="https://img.shields.io/badge/GPUs-3%C3%97%20RTX%203090%20(72%20GiB)-22C55E?style=flat-square&logo=nvidia&logoColor=22C55E&labelColor=0F172A" alt="3x RTX 3090 72 GiB" />
  <img src="https://img.shields.io/badge/PCIe%20P2P%20%2B%20NCCL-24.71%20GB%2Fs%20(7.9%C3%97)-38BDF8?style=flat-square&logo=lightning&logoColor=38BDF8&labelColor=0F172A" alt="PCIe P2P NCCL 24.71 GB/s" />
  <img src="https://img.shields.io/badge/llama.cpp-Tensor%20Parallel%20%2B%20MTP-F59E0B?style=flat-square&labelColor=0F172A" alt="llama.cpp Tensor Parallel and MTP" />
  <img src="https://img.shields.io/badge/vLLM-0.34.0%20AWQ--Marlin-A855F7?style=flat-square&labelColor=0F172A" alt="vLLM 0.34.0" />
</p>

<p>
  <img src="https://img.shields.io/badge/Open%20WebUI-Multimodal%20%2B%20Coding-38BDF8?style=flat-square&labelColor=0F172A" alt="Open WebUI" />
  <img src="https://img.shields.io/badge/1C%3AEnterprise%208-MCP%20(OData%20%2B%20COM)-22C55E?style=flat-square&labelColor=0F172A" alt="1C Enterprise MCP" />
  <img src="https://img.shields.io/badge/Qdrant-Hybrid%20RAG%20(BM25%20%2B%20MiniLM)-A855F7?style=flat-square&labelColor=0F172A" alt="Qdrant Hybrid RAG" />
  <img src="https://img.shields.io/badge/ComfyUI-Wan%202.2%20%7C%20FLUX.2%20%7C%20Hunyuan3D-F43F5E?style=flat-square&labelColor=0F172A" alt="ComfyUI Media and 3D" />
  <img src="https://img.shields.io/badge/Ubuntu-24.04%20LTS%20%2B%20VFIO%20Q35-E95420?style=flat-square&logo=ubuntu&logoColor=E95420&labelColor=0F172A" alt="Ubuntu 24.04 LTS" />
</p>

<p>
  <a href="#the-build-journey">Build Journey</a> ·
  <a href="#verified-benchmarks">Benchmarks</a> ·
  <a href="#system-architecture">Architecture</a> ·
  <a href="#new-here-plain-language-decoder">Beginner Decoder</a> ·
  <a href="#quick-start-no-gpu-required">Quick Start</a> ·
  <a href="#repository-map">Repo Map</a> ·
  <a href="#technical-faq">FAQ</a> ·
  <a href="STATUS.md">Server Status</a>
</p>

</div>

---

**3x3090 AI Lab** is an open, hardware-verified **self-hosted AI lab & local LLM infrastructure** blueprint and production toolkit running **3× RTX 3090 (72 GiB VRAM)** on **Ubuntu 24.04 + AMD EPYC 7543 (128 PCIe 4.0 lanes) + Supermicro H12SSL-i + 512 GB DDR4 RAM (`503 GiB` usable in Linux)**.

It documents the complete real-world path to maximize **tokens per second (TPS)** and multi-GPU utilization without Kubernetes bloat — from bare-metal Ubuntu setup (starting as a 2-GPU pilot and scaling to 3 GPUs), **GPU Mutex & live VFIO orchestration (`gpu-manager`)**, **OpenAI-compatible AI Gateway & `traceproxy` (`ai-hub`)**, **ERP / 1C:Enterprise 8 MCP integration (OData + COM + BSL HTTP service)**, **Open WebUI** coding & multimodal workspaces (`num_ctx`, Context Compaction, Vision, `faster-whisper`), and **Hybrid Qdrant RAG** (`BM25 + MiniLM + RRF`), all the way to **Zagitta `gpu-unlock`** (`initramfs`, `350 W`), flashing an **ASUS TUF RTX 3090 OC VBIOS (`AS15 → AS41`)** for **32 GiB ReBAR**, unlocking **6-direction PCIe P2P without NVLink in an isolated QEMU/KVM VFIO Q35 VM (`24.71 GB/s` NCCL AllReduce — 7.9× over SHM)**, and running **Qwen3.8 Flash Next (93.67 GB MoE)** with **llama.cpp Tensor Parallelism + Flash Attention + NCCL** at **80.72 tok/s (16K)** and **70.26 tok/s (128K)**.

> [!TIP]
> All throughput numbers, latencies, and VRAM peaks below come from repeatable runs on the physical `3× RTX 3090` server, paired with `62` offline unit and integration tests you can run on any laptop in seconds.

---

## <img src="assets/icons/timeline.svg" width="22" height="22" align="absmiddle" alt="" /> The Build Journey

How a single bare-metal Ubuntu box evolved into a multi-GPU production AI cluster with zero-downtime workload switching:

| Stage | Milestone | Key Engineering Result | Detailed Report |
| :---: | :--- | :--- | :--- |
| **01** | **Bare-Metal Server & Storage** | Ubuntu 24.04 LTS, dedicated 4 TB NVMe mounted at `/srv/models`, SSH key hardening, UFW firewall, live CPU/GPU/NVMe `tmux` telemetry | [`server-setup.md`](docs/infrastructure/server-setup.md) |
| **02** | **1C:Enterprise & Retail Assistants** | Open WebUI manager chat backed by live 1C stock (`free = stock − reserve`) with signed fallback snapshot + storefront widget with open-card context, bundle builder & MAX handoff | [`catalog-assistant.md`](docs/assistants/catalog-assistant.md) · [`manager-link-recovery.md`](docs/infrastructure/manager-link-recovery.md) |
| **03** | **1C MCP Server & Hybrid RAG** | 12-tool MCP server for 1C:Enterprise 8 (OData + Windows COM bridge + BSL HTTP service, RBAC `readonly/write/admin`) + Qdrant BM25/MiniLM RRF hybrid search (**22/22 Top-3** in **11.61 ms p95**) | [`onec-mcp/README.md`](onec-mcp/README.md) · [`knowledge-retrieval-pilot.md`](docs/benchmarks/knowledge-retrieval-pilot.md) |
| **04** | **AI Hub & Multimodal Stack** | LAN gateway, model registry & live bench board (`lab-model`), OpenAI `traceproxy` (TTFT + tok/s footer), coding Open WebUI (`context-plaque`), Vision + `faster-whisper` media filter, ComfyUI (`FLUX.2`, `Wan 2.2`, `Hunyuan3D 2.1`) | [`ai-hub/README.md`](ai-hub/README.md) · [`local-media.md`](docs/benchmarks/local-media.md) |
| **05** | **Single-GPU Speedups (14B & 27B)** | vLLM `0.82` VRAM tuning frees **2,402 MiB** with 30/30 accuracy; `Qwen3.8-27B Q5_K` built-in **MTP `n=3`** reaches **83.9 tok/s** (+119%); **128K context + Zagitta `gpu-unlock`** hits **53.0 tok/s** cold / **63.5 tok/s** warm at 101K input | [`tuning-manager-14b.md`](docs/benchmarks/tuning-manager-14b.md) · [`llm-speed-27b.md`](docs/benchmarks/llm-speed-27b.md) · [`long-context-27b.md`](docs/benchmarks/long-context-27b.md) |
| **06** | **3× RTX 3090: ReBAR, PCIe P2P & NCCL** | Identified ASUS TUF OC in `SLOT7` via EEPROM dump, flashed `AS15 → AS41` for **32 GiB BAR1** on all 3 cards, validated all 6 P2P directions in VFIO Q35 VM (**24.71 GB/s** NCCL AllReduce), built `llama-server` with NCCL (**80.72 / 75.30 / 70.26 tok/s** across 16K–128K) and automated live switching via `gpu-manager` | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) · [`gpu-manager/README.md`](local-llm/gpu-manager/README.md) |

---

## <img src="assets/icons/speed.svg" width="22" height="22" align="absmiddle" alt="" /> Verified Benchmarks

All charts below are rendered directly from verified server measurements. For interactive filtering (16K / 64K / 128K, TTFT vs Decode vs VRAM), open the **[Interactive Benchmark Dashboard](https://sayomiyori.github.io/3x3090-ai-lab/)**.

### 1. 3× RTX 3090 — Qwen3.8 Flash Next (93.67 GB MoE) · Layer vs Tensor P2P vs NCCL

<p align="center">
  <img src="assets/chart-3gpu-nccl.svg" alt="3x RTX 3090 Qwen3.8 Flash Next Decode Benchmark: Layer Split vs Tensor P2P vs Tensor + NCCL" width="100%" />
</p>

| Context Window | Input Tokens | Layer Split (No P2P) | Tensor + P2P (Butterfly) | Tensor + P2P + **NCCL 2.27** | Gain vs Layer Split | TTFT (Layer → NCCL) | Peak VRAM (Max GPU) |
| :---: | ---: | ---: | ---: | ---: | ---: | :---: | ---: |
| **16K** (`ubatch 2048`) | 16,128 | 66.46 tok/s | 61.61 tok/s | **80.72 tok/s** | **+21.5%** | 5.55 s → **5.02 s** | 23,144 MiB |
| **64K** (`ubatch 1536`) | 65,280 | 48.29 tok/s | 58.49 tok/s | **75.30 tok/s** | **+55.9%** | 22.32 s → 23.16 s | 24,018 MiB |
| **128K** (`ubatch 256`) | 130,816 | 35.87 tok/s | 55.29 tok/s | **70.26 tok/s** | **+95.9%** | 53.27 s → 79.99 s | 24,034 MiB |

> **Additional verified 3-GPU results:** Moving MoE experts from RAM to 3× GPU lifted short-prompt decode from **46.50 → 72.03 tok/s** and prefill **3.25×** (`319.65 → 1,038.64 tok/s`). Unsloth MTP speculative decoding reached **84.48 tok/s** at 16K. Full methodology & CMake build flags: [`docs/benchmarks/three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md).

### 2. Single RTX 3090 — Qwen3.8-27B Q5_K Built-In MTP & 128K + `gpu-unlock`

<p align="center">
  <img src="assets/chart-27b-mtp.svg" alt="Single RTX 3090 Qwen3.8-27B Q5_K MTP Speculative Decoding Benchmark" width="100%" />
</p>

| Scenario (1× RTX 3090, 24 GiB) | Baseline (No MTP) | MTP `n=1` | MTP `n=2` | **MTP `n=3` (Selected)** | Speedup | Peak VRAM |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Short Code** (~220 tok) | 38.5 tok/s | 55.7 tok/s | 65.1 tok/s | **70.2 tok/s** | **+82%** | 21.8 GiB |
| **Tool Call** (JSON schema) | 38.3 tok/s | 60.9 tok/s | 72.6 tok/s | **83.9 tok/s** | **+119%** | 21.8 GiB |
| **33K Context** (real code dump) | 32.3 tok/s | 47.7 tok/s | 56.7 tok/s | **64.8 tok/s** | **+101%** | 21.8 GiB |
| **62K Context** (real code dump) | 28.5 tok/s | 41.1 tok/s | 49.4 tok/s | **52.3 tok/s** | **+84%** | 21.8 GiB |
| **101K Cold** (128K ctx, K `q8_0`/V `q4_0` + `gpu-unlock`) | 21.6 tok/s | — | — | **53.0 tok/s** | **+145%** | 23.5 GiB |
| **101K Warm** (Prefix Cache, 144 tok reply) | 21.8 tok/s (7.15 s) | — | — | **63.5 tok/s (3.02 s)** | **+191%** | 23.5 GiB |

### 3. PCIe P2P Without NVLink (NCCL 2.27.5) & Hybrid RAG (Qdrant)

<p align="center">
  <img src="assets/chart-p2p-rag.svg" alt="NCCL 3x RTX 3090 PCIe P2P Bus Bandwidth and Hybrid RAG Qdrant Precision" width="100%" />
</p>

<details>
<summary><strong>Expand Local Media, 3D Generation &amp; vLLM 14B Benchmark Tables</strong></summary>

#### Local Media & 3D Factory (1× RTX 3090, ComfyUI v0.46.0 / PyTorch 2.9.1 CUDA 12.8)

| Workload | Model | Settings | Measured Result | Report |
| :--- | :--- | :--- | ---: | :--- |
| Image (Text → Image) | **FLUX.2 Klein 4B** (BF16) | 512×512, 4 steps | **4.1 s** | [`local-media.md`](docs/benchmarks/local-media.md) |
| Image Editing (Ref) | **FLUX.2 Klein 4B** (BF16) | 512×512, 4 steps | **4.1 s** (preserves product shape) | [`local-media.md`](docs/benchmarks/local-media.md) |
| Fast Photoreal Image | **Z-Image Turbo 6B** (BF16) | 512×512, 9 steps | **6.1 s** | [`local-media.md`](docs/benchmarks/local-media.md) |
| Video (Image → Video) | **Wan 2.2 TI2V-5B** (FP16) | 384×256, 33f / 1280×704, 49f | **10.1 s** / **116.2 s** | [`local-media.md`](docs/benchmarks/local-media.md) |
| 3D Mesh from Photo | **Hunyuan3D 2.1 Shape** | Product photo → GLB | **36.25 s** | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |
| 3D PBR Material Mesh | **TRELLIS.2** | 512 PBR / 1024 PBR | **145 s** (15.1 GiB) / **758 s** (22.9 GiB) | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |

#### Manager Model Tuning — vLLM 0.34.0 `Qwen3-14B-AWQ` (1× RTX 3090, 40,960 ctx)

| Profile | Accuracy | Peak VRAM | Short p50 | Mixed Load p95 | 38K Cold | 38K Prefix Cache |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: |
| FP16 KV · `0.92` (Control) | 30/30 | 22,182 MiB | 0.223 s | 3.875 s | 25.14 s | 0.433 s |
| **FP16 KV · `0.82` (Selected)** | **30/30** | **19,780 MiB (−2.35 GiB)** | **0.221 s** | **3.870 s** | 25.15 s | 0.434 s |
| FP16 KV · `0.82` + N-gram | 30/30 | 18,950 MiB | 0.243 s | 4.017 s | 25.73 s | 1.097 s |

</details>

### 4. Single RTX 3090 — Qwen4-35B-A3B (UD-IQ4_XS): stock run

A 35B MoE with ~3B active parameters and a 20B n-gram table (engram) that lives on SSD — the 4-bit quant sits entirely on one card. Stock config without MTP, llama.cpp b13004, 32 768 context, one slot. Methodology and upgrade plan: [`docs/benchmarks/qwen4-35b-stock.md`](docs/benchmarks/qwen4-35b-stock.md).

| Check (December 8, 2026) | Result |
| :--- | ---: |
| Control set, 7 validator-backed checks | **7/7**, 3.3 s total |
| Decode, short answers | **110–125 tok/s** |
| TTFT, short prompt | 185–315 ms |
| TTFT, ~1 200-word prompt (needle) | 760 ms |
| VRAM for the model | 20.6 of 24 GiB |
| Stage 1: MTP `n=2` on weights with the updated head — working-set average (json, code, tool, catalog, ctx) | 122 → **185 tok/s (+52 %)**, tool call up to **202 tok/s** |
| Stage 2: 128K context (ubatch 1024 + KV `q8_0`) — ~79K-token needle found | prefill **~4.5K tok/s**, VRAM 23.9 of 24 GiB |
| Stage 3: engram Q8_0 via `--ple` — table precision raised to BF16 level | decode within noise, 7/7 checks |
| Stage 4: GSQ-RCO IQ3_XXS (14 GB on GPU) — 256K window, ~190K-token needle found | decode within noise, VRAM 21.7 of 24 GiB |
| Stage 5: MTP depth 4 on the updated head (3-run series) | 185 → **205 tok/s (+11 %)**, total **+68 % over stock** |
| Stage 6: ubatch 2048 + V q4_0 — 245K-token needle found | short answers **213 tok/s (+75 % over stock)**, depth 103 tok/s |
| Stage 7: DFlash 2 (code +35 %) and MTP+ngram combo | general mode **213 tok/s**, code mode 304 tok/s |
| Stage 8: Strata engine (alesha-pro fork) on the same weights | **274.9 tok/s working average (+49 % over llama.cpp)**, code 409, 245K depth — 194 tok/s |
| Stage 9: Seppia engine + SealKV | prefill **~7.1K tok/s** and TTFT 54–95 ms — best on the rig; short answers slower than Strata; depth crash before GPU reset |
| Stage 10: long-form generation (900-1500 tokens) | **seppia DFlash2 - 391-415 tok/s** (llama 181, Strata 272); the "700+" chat claims decoded: short answers vs long generations |
| Stage 11: suffix corpus from codex histories (4.8M tokens) | 36.7 MiB corpus, auto-loaded by the server; UI via SSH tunnel |
| Stage 12: depths 256K/512K/1M (seppia seal2 + DFlash2) | **256K: 189-210 tok/s, needles found**; 512K/1M - nondeterministic sm_86 kernel crashes (beta) |
| Stage 13: uncensored - alesha vs Unbound v1.1 | **Unbound: 208 tok/s on B-tree, 0/10 refusals, code compiles**; alesha - 140 tok/s, 1/10 |
| Stage 14: Unbound in the Strata fork — rig default | **code 404.5 / B-tree 410.3 tok/s, 0/10 refusals**; roles default/agent/chat → Unbound, assistant → stock |
| Stage 15: Unbound on three engines | **short answers - Strata (code 404.5), long B-tree - seppia 507.6 tok/s**; llama 208; 0/10 refusals on all |
| Stage 17: 12-repo review | **11 real, quant-mind is 404**; Maya 155 tok/s (3.6x slower than seppia), Strata batch +6 % - single-card HBM bandwidth is the wall |
| Stage 18: three-card layer split | **8 streams - 829.5 tok/s** (431.8 on one card, 2.04x); single stream drops to 173.5 (MTP instead of DFlash2) |
| Stage 20: their c1json harness | **their 1039 does not reproduce**: on their own prompts 400-554 copy-heavy, 205-217 free text; prefill 3.6-4.4k tok/s |

---

## <img src="assets/icons/architecture.svg" width="22" height="22" align="absmiddle" alt="" /> System Architecture

The server runs on **AMD EPYC 7543 (32C/64T, 128 PCIe 4.0 CPU lanes) · 512 GB DDR4 RAM (`503 GiB` OS-visible) · Supermicro H12SSL-i (rev 1.10, BIOS 3.3) · 3× RTX 3090 (72 GiB VRAM)** and dynamically switches via a signed **GPU Mutex / Lease Orchestrator (`local-llm/gpu-manager`)** between **Production Split Mode** (`1+1+1` independent services on bare-metal Ubuntu) and **3-GPU VFIO NCCL Mode** (one unified 93.67 GB MoE model with verified 6-direction PCIe P2P).

```mermaid
flowchart LR
    subgraph Clients["Clients & Channels"]
        OWUI["Open WebUI\n(Managers & Devs)"]
        WIDGET["Storefront Widget\n(Customers + MAX Handoff)"]
        CLI["SSH / CLI / Codex"]
    end

    subgraph Control["AI Hub Control Plane"]
        GW["LAN Gateway :8775\n(HTTP Basic + Loopback)"]
        TRACE["TraceProxy :9090\n(TTFT + tok/s Footer)"]
        AGENT["ailab-agent\n(Shell, Files, Skills, MCP)"]
        GPUMGR["3-GPU Profile Manager\n(Plan -> Verify -> Switch -> Rollback)"]
    end

    subgraph ModeA["Mode A: Production Split (Ubuntu Host)"]
        G0["GPU 0 · RTX 3090\nvLLM Qwen3-14B-AWQ\n1C Manager (85 tok/s)"]
        G1["GPU 1 · RTX 3090\nllama.cpp Qwen3.8-27B\nMTP n=3 (70-84 tok/s)"]
        G2["GPU 2 · RTX 3090\nComfyUI + Hunyuan3D\nMedia & 3D Factory"]
    end

    subgraph ModeB["Mode B: Dedicated 3-GPU VFIO Q35 VM"]
        VM["All 3× RTX 3090 (32 GiB ReBAR)\nPCIe P2P 6/6 Verified · NCCL 24.71 GB/s\nQwen3.8 Flash Next 16K/64K/128K (70-81 tok/s)"]
    end

    subgraph Data["Enterprise Data & Retrieval"]
        ONEC[("1C:Enterprise 8\nOData / COM MCP + Snapshot")]
        QDRANT[("Qdrant Hybrid RAG\nBM25 + MiniLM RRF")]
    end

    OWUI --> GW
    WIDGET --> G0
    CLI --> AGENT
    GW --> TRACE
    GW --> AGENT
    TRACE --> G0
    TRACE --> G1
    AGENT --> ONEC
    G0 --> ONEC
    G0 --> QDRANT
    GPUMGR -.->|"Production Layout"| ModeA
    GPUMGR -.->|"VFIO Passthrough"| ModeB

    classDef dark fill:#1E293B,stroke:#334155,color:#F8FAFC
    classDef green fill:#052E16,stroke:#22C55E,color:#DCFCE7
    classDef cyan fill:#082F49,stroke:#38BDF8,color:#E0F2FE
    classDef purple fill:#2E1065,stroke:#A855F7,color:#F3E8FF
    class OWUI,WIDGET,CLI dark
    class GW,TRACE,AGENT,GPUMGR cyan
    class G0,G1,G2,VM green
    class ONEC,QDRANT purple
```

### Hardware Platform, PCIe 4.0 Topology &amp; 3× RTX 3090 Execution Modes

**Why Server EPYC / HEDT Matters for 3× RTX 3090:** Consumer desktop platforms (`AM4/AM5`, `LGA1700`) expose only `16–20` CPU PCIe lanes, forcing a third GPU onto a chipset `PCIe 3.0/4.0 ×4` link that bottlenecks `NCCL` collectives and tensor splits. On **AMD EPYC 7543 + Supermicro H12SSL-i**, all three RTX 3090s sit on dedicated CPU root ports at full **`PCIe Gen4 ×16`**:

| GPU Index | Physical Slot &amp; Card | PCIe Link (Load) | Active `BAR1` (ReBAR) | CPU Root Complex Topology | Short-Load Snapshot (`350 W` Cap) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| **`GPU 0`** | `SLOT7` · ASUS TUF RTX 3090 OC (`10DE:2204` / Subsys `1043:87B3`, flashed `AS15 → AS41`) | `Gen4 ×16` | `32 GiB` | Shared with `SLOT1` (`PHB` to `GPU 1`) | `56 °C` · `304 W` |
| **`GPU 1`** | `SLOT1` · Palit RTX 3090 (VBIOS `*A7`) | `Gen4 ×16` | `32 GiB` | Shared with `SLOT7` (`PHB` to `GPU 0`) | `48 °C` · `287 W` |
| **`GPU 2`** | `SLOT3` · ASUS RTX 3090 (VBIOS `*B4`) | `Gen4 ×16` | `32 GiB` | Separate root complex (`NODE` to `GPU 0/1`) | `58 °C` · `304 W` |

> **Telemetry & Measurement Scope:** [`local-llm/gpu-status`](local-llm/gpu-status) reads `libnvidia-ml.so.1` (`NVML`) directly via `ctypes` (no `nvidia-smi` fork stalls under load), decodes hardware throttle bitmasks (`power-cap`, `hw-slowdown`, `sw-thermal`, `hw-thermal`, `power-brake`), and caches PCI bus presence for 72h to catch **`Xid 79` (`GPU has fallen off the bus`)** drops immediately. Temperatures and wattages above are end-of-short-benchmark snapshots at the `350 W` cap (`gpu-unlock 2.0.0` active, `0` `Xid`/`AER` errors); `210–250 W` power-limit efficiency curves and multi-hour GDDR6X backplate `Tjunction` soak tests were not measured in this series.

**Solving the Odd 3-GPU (`72 GiB`) Problem & the `vLLM TP=3` KV-Head Trap:**
Unlike 2-GPU or 4-GPU rigs, running `vLLM` or `SGLang` with `--tensor-parallel-size 3` (`TP=3`) fails on most models because `num_key_value_heads` (`2, 4, 8, 16`) is **not divisible by 3**. Here is how 3× RTX 3090 architectures handle this in practice:

| 3× 3090 Layout | Engine / Mechanism | Status in This Repo | When to Choose It |
| :--- | :--- | :--- | :--- |
| **`1 + 1 + 1` Workers + GPU Mutex** | `vLLM` (`GPU 0`) + `llama.cpp` (`GPU 1`) + `ComfyUI` (`GPU 2`) via `gpu-manager` + `ai-hub` Gateway | **Active default on host** | Zero contention between concurrent ERP API traffic (`14B`), coding/agents (`27B MTP`), and image/video/3D jobs. |
| **`3-GPU` Tensor Parallel + NCCL** | `llama-server --split-mode tensor --tensor-split 1,1,1` + `GGML_CUDA_ALLREDUCE=nccl` in `VFIO Q35 VM` | **Verified (`80.72` / `70.26 tok/s`)** | `llama.cpp` splits 3-GPU tensors without power-of-two head limits — ideal for `70B–100B+` MoE (`Qwen3.8 Flash Next` `93.67 GB`) up to `128K`. |
| **`3-GPU` Layer / Pipeline Split** | `llama.cpp --split-mode layer` on host (or `vLLM --pipeline-parallel-size 3`) | **Verified (`66.46` / `35.87 tok/s` layer)** | Works on bare-metal Ubuntu without P2P or VFIO, allows `q8_0` KV cache, and gives faster cold `TTFT` at `128K` (`51.98 s`). |
| **`2 + 1` Asymmetric Split (`TP=2` + `1`)** | `vLLM --tensor-parallel-size 2` on `PHB` pair (`SLOT7 + SLOT1`, `48 GiB`) + `GPU 2` (`24 GiB`) worker | **Supported via UUID pinning** | Best way to serve dense `32B–72B` AWQ/GPTQ in `vLLM`/`SGLang` (`KV heads` divide cleanly by `2`) while keeping `GPU 2` for RAG/draft/media. |

### Universal Practical Example (Live Inventory / ERP Tool Call)

> **Operator / Dev** — How many Kingston KC3000 NVMe SSDs are available right now?
> **Assistant** — Which capacity do you need — `1 TB` or `2 TB`?
> **Operator / Dev** — `2 TB`. Check both North and Central warehouses.
> **Assistant** — As of 12:00 UTC: **North** has **14 free units** (`18 in stock − 4 reserved`), **Central** has **0**.

Available quantity is computed deterministically in application code as `stock − reserve` per exact SKU variant and warehouse — never guessed by the LLM. Confirmed `0` is strictly separated from a missing warehouse row (`unknown`), and if the upstream ERP/1C endpoint is unreachable, the service degrades gracefully to the latest signed snapshot and displays its exact timestamp.

---

## <img src="assets/icons/faq.svg" width="22" height="22" align="absmiddle" alt="" /> New Here? Plain-Language Decoder

Not familiar with every GPU, virtualization, or LLM acronym yet? Here is the quick cheat-sheet — read the **[Full Plain-Language Decoder (`docs/glossary.md`)](docs/glossary.md)** (or [Russian version](docs/glossary-ru.md)) for analogies, real numbers, and *"why this approach instead of another"*:

| Term | In Plain Words | Why We Use It Here |
| :--- | :--- | :--- |
| **`VRAM` vs `RAM`** | GPU's cutting board (`936 GB/s`) vs hallway pantry (`DDR4`). | Keeping MoE experts in `72 GiB VRAM` lifted speed **46.5 → 72.0 tok/s**. |
| **`GGUF` / `Q5_K` / `AWQ`** | Lossless-feeling smart compression for neural weights. | Shrinks a ~54 GB `27B` model to `19.5 GB` so it fits one 24 GB card with long context. |
| **`Prefill`, `TTFT`, `Decode`** | Reading speed, wait until 1st char, and typing speed (`tok/s`). | Separates cold prompt reading (`TTFT`) from live streaming speed (`Decode`). |
| **`MTP` (`draft-mtp`)** | Built-in autocomplete guessing 3 tokens per memory pass. | Boosts `27B` from **38.3 → 83.9 tok/s (+119%)** with zero extra draft models. |
| **`PCIe P2P` + `32G ReBAR`** | Direct GPU-to-GPU highway bypassing CPU RAM (`BAR1 = 32 GiB`). | RTX 3090 NVLink bridges only link 2 GPUs; PCIe P2P links **all 3 at 24.71 GB/s (7.9×)**. |
| **`Tensor Parallel + NCCL`** | All 3 GPUs compute every layer together instead of waiting in line. | Nearly doubles `128K` speed vs Layer Split (**70.26 vs 35.87 tok/s, +95.9%**). |
| **`VFIO Q35 VM`** | Isolated Linux VM temporarily borrowing all 3 physical GPUs. | Unlocks 6/6 P2P links cleanly without patching or risking the host Ubuntu OS. |
| **`MCP` + `Hybrid RAG`** | Safe read-only DB adapter (`MCP`) + keyword/vector search (`Qdrant`). | Eliminates hallucinated numbers and hits **22/22 Top-3** doc retrieval in **11.61 ms**. |

---

## <img src="assets/icons/terminal.svg" width="22" height="22" align="absmiddle" alt="" /> Quick Start (No GPU Required)

You can verify the catalog logic, security guards, 3-GPU state machine, and 1C MCP server locally in under 10 seconds with **Python 3** and **Node.js 20+** — no GPUs, model weights, or 1C credentials required:

```bash
# 1. Retail catalog & clarification logic (3 tests)
python -m unittest discover -s manager-demo -p test_archive_catalog.py -v

# 2. Storefront assistant, slang & prompt-injection security (39 tests, requires fastapi + httpx)
PYTHONPATH=manager-demo:manager-demo/web python -m unittest discover -s manager-demo/web -p "test_*.py" -v

# 3. 3-GPU VFIO / NCCL switcher & rollback safety (11 tests)
python -m unittest discover -s local-llm/gpu-manager -v

# 4. 1C:Enterprise MCP server against local mock OData (9 integration checks)
cd onec-mcp && npm test
```

---

## <img src="assets/icons/folder.svg" width="22" height="22" align="absmiddle" alt="" /> Repository Map

Everything is grouped by layer so you can jump straight to the configs, benchmarks, or runnable tools you need:

| Module | Layer | What's Inside | Entry Point |
| :--- | :--- | :--- | :--- |
| <img src="assets/icons/hub.svg" width="18" height="18" align="absmiddle" alt="" /> **`ai-hub/`** | Control Plane | Live model benchmark board, autonomous coding agent (`ailab-agent`), LAN gateway (`:8775`), OpenAI `traceproxy` (`:9090`), model registry (`lab-model`) | [`ai-hub/README.md`](ai-hub/README.md) |
| <img src="assets/icons/gpu.svg" width="18" height="18" align="absmiddle" alt="" /> **`local-llm/`** | Multi-GPU & Media | Dynamic 3-GPU VFIO/NCCL profile switcher (`gpu-manager`), Flash Next 16K–128K configs & benchmark client, Open WebUI Vision + `faster-whisper` media filter, `gpu-status` telemetry CLI | [`local-llm/README.md`](local-llm/README.md) · [`gpu-manager`](local-llm/gpu-manager/README.md) |
| <img src="assets/icons/database.svg" width="18" height="18" align="absmiddle" alt="" /> **`onec-mcp/`** | 1C Integration | Node.js 20+ MCP server for 1C:Enterprise 8 (12 tools, OData + Windows COM bridge, BSL HTTP service for document posting, RBAC, dry-run, audit JSONL) | [`onec-mcp/README.md`](onec-mcp/README.md) |
| <img src="assets/icons/shield.svg" width="18" height="18" align="absmiddle" alt="" /> **`manager-demo/`** | Inventory & API Demo | Offline catalog search, domain terminology lexicon, FastAPI customer widget, bundle/cart math, operator handoff, 42 unit & security tests | [`manager-demo/README.md`](manager-demo/README.md) |
| <img src="assets/icons/search.svg" width="18" height="18" align="absmiddle" alt="" /> **`knowledge-pilot/`** | Hybrid RAG | Reproducible Qdrant in-memory + FastEmbed benchmark comparing BM25, Multilingual MiniLM, and Reciprocal Rank Fusion (RRF) | [`knowledge-retrieval-pilot.md`](docs/benchmarks/knowledge-retrieval-pilot.md) |
| <img src="assets/icons/media.svg" width="18" height="18" align="absmiddle" alt="" /> **`openwebui-coding/`** | Dev Workspace | Docker Compose for coding Open WebUI, context compaction settings, `bench_context_guard.py`, live `context-plaque.user.js` token meter | [`openwebui-coding/README.md`](openwebui-coding/README.md) |
| <img src="assets/icons/server.svg" width="18" height="18" align="absmiddle" alt="" /> **`systemd/`** | Operations | Ubuntu 24.04 user systemd units, GPU UUID pinning, 1C SSH link guard timer, autostart installer, 14B & 27B tuning benchmark suites | [`systemd/README.md`](systemd/README.md) |
| <img src="assets/icons/tools.svg" width="18" height="18" align="absmiddle" alt="" /> **`tools/`** | CLI Utilities | `codex2owui.py` & `codex2owui_context.py` (Codex CLI → Open WebUI migrators), `openwebui_error_explainer.py` (layered error diagnostics) | [`tools/README.md`](tools/README.md) |
| <img src="assets/icons/docs.svg" width="18" height="18" align="absmiddle" alt="" /> **`docs/`** | Knowledge Base | Plain-language [`glossary.md`](docs/glossary.md) + deep reports: `benchmarks/`, `infrastructure/`, `assistants/`, `diagnostics/`, `i18n/` | [`docs/README.md`](docs/README.md) |
| <img src="assets/icons/speed.svg" width="18" height="18" align="absmiddle" alt="" /> **`site/`** | Web Portal | Zero-dependency interactive GitHub Pages dashboard with live filterable charts, 3-GPU layout switcher, i18n, and JSON-LD SEO metadata | [`site/index.html`](site/index.html) |
| <img src="assets/icons/folder.svg" width="18" height="18" align="absmiddle" alt="" /> **`archive/`** | History | Early 2-GPU `lan-hub/` snapshot preserved for reference | [`archive/README.md`](archive/README.md) |

---

## <img src="assets/icons/tools.svg" width="22" height="22" align="absmiddle" alt="" /> Niche Recipes, TPS Tuning &amp; Exact Error Fixes

Quick reference for the most frequently searched self-hosted multi-GPU, TPS optimization, Open WebUI, vLLM, and 1C MCP issues verified on this server:

| Topic / Exact Error | Verified Root Cause &amp; Working Fix | Source |
| :--- | :--- | :--- |
| **3× RTX 3090 without NVLink** (`nvidia-smi topo -p2p` = `CNS`, `cuDeviceCanAccessPeer` = `0` under Linux `IOMMU` vs `tinygrad` bare-metal patches) | Bare-metal `H12SSL-i` + `580.178.04` blocks P2P (`CNS`), and bare-metal patched drivers across EPYC root complexes risk zeroed transfers / `Xid 79`. Isolating all 3 GPUs inside a **QEMU/KVM Q35 + OVMF + VFIO** guest (`256 GiB MMIO64`, **32 GiB BAR1**, `aikitoria` open kernel module `610.57.04`, `NCCL_P2P_LEVEL=SYS`, `GGML_CUDA_P2P=1`) passes 6/6 `owner_verify` checks at **24.71 GB/s** (7.9× SHM) while keeping the Ubuntu host on stock drivers. | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |
| **`vLLM` / `SGLang` `TP=3` fails** (`num_key_value_heads must be divisible by tensor parallel size`) on **3× RTX 3090** | Standard GQA models use `2, 4, 8, or 16` KV heads (`% 3 != 0`). Use **`llama.cpp --split-mode tensor` + `NCCL`** for unified 3-GPU inference, **`2+1` split** (`vLLM --tensor-parallel-size 2` on the `SLOT7+SLOT1` `PHB` pair + `GPU 2` for RAG/media), or `vLLM --pipeline-parallel-size 3`. | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) · [`systemd/README.md`](systemd/README.md) |
| **`mapping of buffer object failed`** in `cudaDeviceEnablePeerAccess` / NCCL **`CUDA error 205`** (+ VBIOS safety) | `ASUS TUF OC` in `SLOT7` shipped with VBIOS `AS15` (`256 MiB` BAR1 cap). After dumping full `1 MiB` EEPROM (`IS25WP080`) and matching exact PCI/Subsystem ID `10DE:2204` / `1043:87B3` + Board `0x023E` + PPID `TUF-RTX3090-O24G-2I3S`, official `RTX3090_V4.exe` (`AS15 → AS41`) unlocked `32 GiB BAR1` (`NCCL_CUMEM_ENABLE=0` bypassed SHM error 205 before flashing; **never flash without matching exact SKU/Subsystem ID**). | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |
| **`llama.cpp` warning: `model has unused tensor blk.64.nextn.*`** (Boost TPS without a draft model) | Qwen3.5/3.8 GGUFs ship a built-in MTP head. Pass `--spec-type draft-mtp --spec-draft-n-max 3` + `--flash-attn on` → **38.5 → 70.2 tok/s** code (+82%) and **38.3 → 83.9 tok/s** JSON tool calls (+119%). | [`llm-speed-27b.md`](docs/benchmarks/llm-speed-27b.md) |
| **Zagitta `gpu-unlock` on RTX 3090** (Linux `initramfs`, `350 W`) | Loads before stock NVIDIA driver via GRUB `gpu_unlock.targets=all`; adds **+6.9%** heavy prefill TPS (`781.4 → 835.6 tok/s` at 101K tokens) with instant GRUB rollback. | [`long-context-27b.md`](docs/benchmarks/long-context-27b.md) |
| **vLLM `FP8 KV` cache fails on RTX 3090 (`SM 8.6`)** &amp; VRAM headroom | Triton rejects FP8 KV cache on Ampere `SM 8.6` and FlashInfer requires `nvcc`. Keep FP16 KV + Flash Attention + `--enable-prefix-caching` + `--gpu-memory-utilization 0.82` → saves **2,402 MiB VRAM** at **30/30** accuracy. | [`tuning-manager-14b.md`](docs/benchmarks/tuning-manager-14b.md) |
| **Open WebUI cuts context (`num_ctx` = `2048` / `prompt is too long`)** | Never toggle `num_ctx` manually in UI (defaults to `2048`). Set `DEFAULT_NUM_CTX` + `CONTEXT_COMPACTION_TOKEN_THRESHOLD` in `.env` / Docker Compose and monitor usage with `context-plaque.user.js`. | [`openwebui-coding/README.md`](openwebui-coding/README.md) |
| **Expose loopback LLM / Open WebUI to one LAN PC safely** | Keep engines bound to `127.0.0.1` and bridge via user `systemd-socket-proxyd` + strict per-IPv4 `UFW` allow rule. | [`local-media.md`](docs/benchmarks/local-media.md) |
| **Connect Local LLM to 1C:Enterprise 8 safely** (OData / COM / BSL) | Run [`onec-mcp`](onec-mcp/README.md) with `ONEC_MODE=readonly` (12 tools, sequential queue, `dryRun: true`, JSONL audit) + optional `HTTPService-ailab.bsl` for document posting. | [`onec-mcp/README.md`](onec-mcp/README.md) |

---

## <img src="assets/icons/faq.svg" width="22" height="22" align="absmiddle" alt="" /> Technical FAQ

<details>
<summary><strong>Can you enable PCIe P2P on 3× RTX 3090 without NVLink on Supermicro H12SSL-i — and why use a VFIO Q35 VM instead of a bare-metal patched driver?</strong></summary>

Yes — inside an isolated **QEMU/KVM Q35 + OVMF + VFIO** Linux guest with **32 GiB BAR1 (Resizable BAR)** on all three cards, a 256 GiB MMIO64 window, the modified open NVIDIA kernel module (`610.57.04`, `aikitoria` fork of `open-gpu-kernel-modules`), and `NCCL_P2P_LEVEL=SYS`. On bare-metal `H12SSL-i`, stock driver `580.178.04` + EPYC `IOMMU` blocks P2P (`CNS`), and community bare-metal P2P patches (`tinygrad` / `aikitoria`) across EPYC root complexes (`PHB` + `NODE`) have reported zero-filled transfers and hangs. Running P2P inside the disposable VFIO VM passed all 6 directional `owner_verify` receiver checks (**24.71 GB/s** NCCL AllReduce vs **3.14 GB/s** SHM, **7.9×**) while keeping the bare-metal Ubuntu 24.04 host 100% stock. **VBIOS safety note:** one card (`ASUS TUF RTX 3090 OC` in `SLOT7`) required updating `AS15 → AS41` via official `RTX3090_V4.exe` — only perform VBIOS updates after backing up the full `1 MiB` EEPROM via `NVFlash` and confirming exact PCI ID (`10DE:2204`), Subsystem ID (`1043:87B3`), Board ID (`0x023E`), and hardware Dual-BIOS switch. Full log: [`docs/benchmarks/three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md).

</details>

<details>
<summary><strong>Why does <code>vLLM --tensor-parallel-size 3</code> (TP=3) fail on 3× RTX 3090, and how should you split 72 GiB VRAM?</strong></summary>

In `vLLM` and `SGLang`, `TP=3` requires attention and KV head counts (`num_key_value_heads`, typically `2, 4, 8, or 16`) to divide evenly by `3`. On a 3× RTX 3090 server you have three clean alternatives: (1) **`1+1+1` independent workers** orchestrated by our `gpu-manager` mutex (`vLLM` 14B + `llama.cpp` 27B + `ComfyUI`), (2) **unified 3-GPU `llama.cpp` Tensor Parallelism + NCCL** (`--split-mode tensor --tensor-split 1,1,1`), which has no power-of-two KV-head restriction and reaches **80.72 / 75.30 / 70.26 tok/s** on 93.67 GB MoE, or (3) **`2+1` asymmetric split** (`vLLM --tensor-parallel-size 2` pinned to the same-root-complex `SLOT7 + SLOT1` `PHB` pair for `48 GiB`, leaving `GPU 2` for RAG/draft/media) or `vLLM --pipeline-parallel-size 3`.

</details>

<details>
<summary><strong>Does llama.cpp Tensor Parallelism + NCCL actually beat Layer Split on 3× RTX 3090?</strong></summary>

At **16K** context, Tensor + P2P without NCCL (`61.61 tok/s`) actually trailed Layer Split (`66.46 tok/s`), but compiling `llama-server` with `-DGGML_CUDA_NCCL=ON` (`GGML_CUDA_ALLREDUCE=nccl`, `GGML_CUDA_P2P=1`, `NCCL_P2P_LEVEL=SYS`) pushed decode to **80.72 tok/s** at 16K (**+21.5%**), **75.30 tok/s** at 64K (**+55.9%**), and **70.26 tok/s** at 128K (**+95.9%** over Layer Split's `35.87 tok/s`), while reducing 16K TTFT to **5.02 s**. Trade-off: tensor mode requires unquantized `f16` KV cache and longer cold TTFT at 128K (`79.99 s` vs `51.98 s` layer split).

</details>

<details>
<summary><strong>How do you speed up Qwen3.8-27B Q5_K on a single RTX 3090 without changing weights?</strong></summary>

Qwen3.5/3.8 GGUF files already embed a Multi-Token Prediction (MTP) head (`blk.64.nextn.*`) that `llama.cpp` ignores by default. Enabling `--spec-type draft-mtp --spec-draft-n-max 3` accelerates decode by **+82% to +119%** (**38.5 → 70.2 tok/s** short code, **38.3 → 83.9 tok/s** tool calling) at only ~1.2 GiB extra VRAM. Combining K `q8_0` / V `q4_0` + MTP `n=3` + Zagitta `gpu-unlock` sustains **128K context** on a single 24 GiB card at **53.0 tok/s** cold / **63.5 tok/s** warm on 101K input tokens.

</details>

<details>
<summary><strong>How do you connect a local LLM or AI agent to 1C:Enterprise 8 safely?</strong></summary>

[`onec-mcp/`](onec-mcp/README.md) exposes **12 MCP tools** over 1C Standard OData (or Windows COM bridge when OData isn't published) plus an optional BSL HTTP service (`HTTPService-ailab.bsl`) for document posting. Safety is enforced in code: default `ONEC_MODE=readonly` blocks all writes before the network layer, `ONEC_ALLOW`/`ONEC_DENY` globs scope accessible objects, `dryRun: true` previews mutations, calls serialize sequentially, and `ONEC_AUDIT` logs every invocation to JSONL.

</details>

<details>
<summary><strong>What is the difference between working production features and pilot/experimental components?</strong></summary>

- **Verified in production / repeatable tests:** Ubuntu systemd stack, vLLM 14B manager (`0.92` active, `0.82` verified candidate), 27B MTP + `gpu-unlock`, 3× RTX 3090 VFIO NCCL Flash Next + `gpu-manager` switcher, offline retail catalog & security tests (42 tests), 1C OData MCP integration mock (9 tests), ComfyUI / Hunyuan3D / Wan 2.2 runs.
- **Pilot / requires site-specific setup:** Hybrid Qdrant RAG wiring into live chats, 1C live document posting & power-loss recovery sign-off, Flowise workflows, and private 1C credentials / GGUF weights. See [`STATUS.md`](STATUS.md) for the latest verification snapshot.

</details>

---

<div align="center">

<sub>Built &amp; benchmarked by <a href="https://github.com/sayomiyori">@sayomiyori</a> · <a href="docs/README.md">All Documentation</a> · <a href="docs/glossary.md">Plain-Language Glossary</a> · <a href="STATUS.md">Server Status</a> · <a href="llms.txt">llms.txt</a></sub>

</div>
