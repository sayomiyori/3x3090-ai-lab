<div align="center">

<img src="../../assets/hero-banner.svg" alt="3x3090 AI Lab — 自托管三卡 RTX 3090 本地 AI 服务器" width="100%" />

<br />

<p>
  <img src="../../assets/icons/globe.svg" width="18" height="18" align="absmiddle" alt="" />&nbsp;
  <a href="../../README.md">English</a> ·
  <a href="../../README.ru.md">Русский</a> ·
  <strong>简体中文</strong> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.de.md">Deutsch</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://sayomiyori.github.io/3x3090-ai-lab/"><strong>交互式基准仪表板</strong></a> ·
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

**3x3090 AI Lab** 是一份完整的生产级本地 AI 服务器工程实践与工具集，运行在 **Ubuntu 24.04 + AMD EPYC 7543（128 条 PCIe 4.0 通道，三卡满速 Gen4 ×16）+ Supermicro H12SSL-i + 512 GB DDR4 内存（Linux 可用 `503 GiB`）+ 三张 RTX 3090（72 GiB 显存）** 上，内置 **GPU Mutex 动态调度器（`gpu-manager`）**，支持在 `1+1+1` 独立服务、`2+1`（规避 `vLLM TP=3` KV 头无法整除限制）与 `3× GPU llama.cpp + NCCL` 之间安全切换。

本仓库记录了从零搭建物理服务器的完整路线：从 NVMe 存储与 `systemd` 守护、**1C:Enterprise 8 MCP 服务器（OData + COM）**、**Open WebUI** 多模态工作站和 **Qdrant 混合 RAG**，到刷写 **ASUS TUF RTX 3090 VBIOS（`AS15 → AS41`）** 开启 **32 GiB ReBAR**、在 **QEMU/KVM VFIO Q35 虚拟机** 中解锁 **无 NVLink 的六向 PCIe P2P（NCCL AllReduce 24.71 GB/s，较 SHM 提升 7.9×）**，以及通过 **llama.cpp 张量并行 + NCCL** 将 **Qwen3.8 Flash Next（93.67 GB MoE）** 推至 **80.72 tok/s（16K）** 和 **70.26 tok/s（128K）**。

---

## <img src="../../assets/icons/speed.svg" width="22" height="22" align="absmiddle" alt="" /> 实测基准数据

### 1. 三卡 RTX 3090 — Qwen3.8 Flash Next（93.67 GB MoE）

<p align="center">
  <img src="../../assets/chart-3gpu-nccl.svg" alt="3x RTX 3090 Qwen3.8 Flash Next 基准测试图表" width="100%" />
</p>

| 上下文窗口 | 输入 Token | 分层切分（无 P2P） | 张量并行 + P2P | 张量并行 + P2P + **NCCL 2.27** | 相对分层提升 | TTFT（分层 → NCCL） | 峰值显存 |
| :---: | ---: | ---: | ---: | ---: | ---: | :---: | ---: |
| **16K** | 16,128 | 66.46 tok/s | 61.61 tok/s | **80.72 tok/s** | **+21.5%** | 5.55 s → **5.02 s** | 23,144 MiB |
| **64K** | 65,280 | 48.29 tok/s | 58.49 tok/s | **75.30 tok/s** | **+55.9%** | 22.32 s → 23.16 s | 24,018 MiB |
| **128K** | 130,816 | 35.87 tok/s | 55.29 tok/s | **70.26 tok/s** | **+95.9%** | 53.27 s → 79.99 s | 24,034 MiB |

### 2. 单卡 RTX 3090 — Qwen3.8-27B Q5_K 内置 MTP 推测解码与 `gpu-unlock`

<p align="center">
  <img src="../../assets/chart-27b-mtp.svg" alt="单卡 RTX 3090 Qwen3.8-27B MTP 推测解码基准" width="100%" />
</p>

- **内置 MTP 头（`--spec-type draft-mtp --spec-draft-n-max 3`）**：无需额外草稿模型，代码补全从 **38.5 → 70.2 tok/s（+82%）**，工具调用从 **38.3 → 83.9 tok/s（+119%）**。
- **128K 长上下文 + Zagitta `gpu-unlock`**：101K 冷输入下从 **21.6 → 53.0 tok/s（+145%）**，前缀缓存命中后达 **63.5 tok/s**，Prefill 提升 **+6.9%（835.6 tok/s）**。

### 3. 无 NVLink 的 PCIe P2P（NCCL）与 Qdrant 混合检索

<p align="center">
  <img src="../../assets/chart-p2p-rag.svg" alt="NCCL PCIe P2P 带宽与 Qdrant 混合检索准确率" width="100%" />
</p>

- **3× RTX 3090 NCCL AllReduce（64 MiB）**：开启 `NCCL_P2P_LEVEL=SYS` 后达到 **24.71 GB/s**（SHM 默认仅 `3.14 GB/s`，**7.9× 加速**，0 校验错误）。
- **Qdrant 混合 RAG（BM25 + 多语言 MiniLM + RRF）**：22 题技术文档与目录测试集 **Top-1 20/22**、**Top-3 22/22（100%）**，p95 延迟 **11.61 ms**。

---

## <img src="../../assets/icons/terminal.svg" width="22" height="22" align="absmiddle" alt="" /> 快速体验（无需 GPU）

```bash
python -m unittest discover -s manager-demo -p test_archive_catalog.py -v
python -m unittest discover -s local-llm/gpu-manager -v
cd onec-mcp && npm test
```

## <img src="../../assets/icons/folder.svg" width="22" height="22" align="absmiddle" alt="" /> 核心模块导航

- [`ai-hub/`](../../ai-hub/README.md) — 本地模型看板、Agent、LAN 网关、OpenAI `traceproxy`
- [`local-llm/`](../../local-llm/README.md) — 三卡 VFIO/NCCL 动态切换器（`gpu-manager`）、Open WebUI 多模态过滤器、`gpu-status`
- [`onec-mcp/`](../../onec-mcp/README.md) — 1C:Enterprise 8 MCP 服务器（12 工具、OData + COM、权限分级与审计）
- [`docs/README.md`](../README.md) — 完整技术文档索引（基准测试、服务器部署、零售助手与排障指南）
- [`STATUS.md`](../../STATUS.md) — 服务器最新实测状态快照
