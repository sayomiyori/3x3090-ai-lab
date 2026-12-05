# <img src="../assets/icons/faq.svg" width="24" height="24" align="absmiddle" alt="" /> Plain-Language AI & Hardware Decoder (From Zero to Bare Metal)

[Back to English README](../README.md) · [Русская версия словаря](glossary-ru.md) · [Documentation Hub](README.md) · [Interactive Decoder](https://sayomiyori.github.io/3x3090-ai-lab/#win-glossary)

New to self-hosted LLMs, multi-GPU servers, or enterprise RAG? Every acronym in this repository is explained below on three levels:
1. **In plain words** — an intuitive analogy anyone can grasp immediately.
2. **Why we need it** — the concrete problem it solves, backed by real numbers from our `3× RTX 3090` server.
3. **Why this way (and not another)** — the engineering trade-off behind each choice.

---

## 1. Models, Memory & Inference Speed

### `LLM` · Model Weights · `14B` / `27B` / `MoE`
- **In plain words:** An LLM is a file holding billions of numbers ("weights") distilled from codebases, books, and technical articles. `14B` and `27B` mean **14 and 27 billion parameters**. `MoE` (*Mixture of Experts*) works like a hospital with 60 specialists: the building is huge (`93.67 GB` on disk), but for each word only 2–4 relevant specialists wake up.
- **Why we need it:** `14B` handles fast concurrent API queries (`0.22 s`), dense `27B` excels at code and tool calls, and `MoE` (`Qwen3.8 Flash Next`) delivers frontier-class depth at **80.72 tok/s** across three GPUs.
- **Why this way:** Running a dense 90B model across 3× 3090 would read every single weight per token (~12–15 tok/s). `MoE` reads only active experts per token — ~5× faster.

### `VRAM` (Video Memory) vs System `RAM`
- **In plain words:** The GPU core is a chef chopping 20× faster than a CPU. `VRAM` (`24 GiB × 3 = 72 GiB`) is the cutting board directly under the chef's hands; system `RAM` (`503 GiB`) is a warehouse down the hall.
- **Why we need it:** Generating every single token requires reading model weights from memory. An RTX 3090 reads its `VRAM` at **~936 GB/s** vs ~100–150 GB/s for DDR4 RAM.
- **Why this way:** Running big models purely in system RAM works, but drops throughput 5–10×. Keeping active MoE experts inside `72 GiB VRAM` while offloading only the static `26.8 GiB` token-embedding lookup table to RAM boosted decode from **46.50 → 72.03 tok/s** and prefill **3.25×**.

### `GGUF` & Quantization (`Q5_K`, `UD-IQ4_XS`, `AWQ`)
- **In plain words:** Like compressing a 60 MB RAW photo into a crisp 12 MB WebP: practically indistinguishable quality, ~4× smaller, and much faster to load.
- **Why we need it:** Uncompressed 16-bit `27B` weights take ~54 GB — impossible for one 24 GB GPU. `Q5_K` compresses them to **19.5 GB**, leaving ~4.5 GB on the same card for 64K–128K conversation memory.
- **Why this way:** 2-bit rounding degrades code syntax and exact numbers; uncompressed `FP16` wastes hardware. 4–5 bit quantization (`AWQ`, `Q5_K`, `UD-IQ4_XS`) hits the optimal accuracy-per-gigabyte sweet spot.

### Tokens, `Prefill`, `TTFT`, and `Decode (tok/s)`
- **In plain words:**
  - **`Prefill`**: The model silently speed-reading your prompt and attached files.
  - **`TTFT` (*Time To First Token*)**: Seconds waited after pressing Enter until the very first character appears.
  - **`Decode` (`tok/s`)**: How fast the reply streams onto your screen.
- **Why we need it:** Humans read ~5–8 tok/s, while coding agents writing 400-line diffs or JSON tool calls feel sluggish at 20 tok/s and instant at **83.9 tok/s**.
- **Why this way:** Reporting `tok/s` without `TTFT` hides real trade-offs — e.g. at `128K`, Tensor Parallelism + NCCL boosts decode **+95.9%** (`35.87 → 70.26 tok/s`) while cold `TTFT` rises (`51.98 s → 79.99 s`). Tracking both lets you pick the right profile per workload.

### Context Window (`16K–128K`), `KV Cache`, and `Prefix Cache`
- **In plain words:** The context window is how many pages of text/code the AI holds in working memory at once (`128K` ≈ a 300-page book). `KV Cache` is its scratchpad in VRAM, and `Prefix Cache` bookmarks that scratchpad so follow-up questions don't re-read the whole book from page 1.
- **Why we need it:** Cold-reading 101,000 tokens takes **121.8 s** on one 3090; with `Prefix Cache`, follow-up questions start streaming in **0.56–0.76 s** (over **160× faster**).
- **Why this way:** Full-precision `128K` KV cache overflows 24 GiB VRAM (`OOM`). Quantizing K to `q8_0` and V to `q4_0` fits `128K + MTP` comfortably on one card.

### `MTP` (*Multi-Token Prediction* / Built-In Speculative Decoding)
- **In plain words:** A lightweight "draft head" built right inside the model proposes **3 upcoming tokens at once**, and the main model verifies all 3 in a single memory pass instead of 3 slow passes.
- **Why we need it:** Passing `--spec-type draft-mtp --spec-draft-n-max 3` lifted `Qwen3.8-27B Q5_K` from **38.5 → 70.2 tok/s (+82%)** on code and **38.3 → 83.9 tok/s (+119%)** on JSON tool calls — zero extra downloads.
- **Why this way:** Classic speculative decoding requires downloading and hosting a separate 1B draft model. Inspecting GGUF tensor headers revealed `blk.64.nextn.*` was already baked into `Qwen3.8` weights.

---

## 2. Multi-GPU Hardware, PCIe P2P & Virtualization

### `PCIe P2P` (*Peer-to-Peer*), `32 GiB ReBAR`, and `VBIOS`
- **In plain words:** Without P2P, GPUs pass messages via a slow middleman (system RAM). `PCIe P2P` lets GPU 0 write straight into GPU 1 & GPU 2 VRAM over PCIe Gen4. `ReBAR` widens each card's PCIe address window (`BAR1`) from a tiny `256 MiB` slot to the full `32 GiB`.
- **Why we need it:** Physical RTX 3090 NVLink bridges only connect **2 cards** — never 3. Enabling 6-direction PCIe P2P across all 3 GPUs accelerated collective bandwidth **7.9×** (`3.14 → 24.71 GB/s`, 0 errors).
- **Why this way:** One card (`ASUS TUF OC` in `SLOT7`) failed P2P because factory `VBIOS AS15` capped `BAR1` at `256 MiB`. Backing up its 1 MiB EEPROM and applying official ASUS `AS41` unlocked `32 GiB BAR1` across all three cards.

### `Layer Split` vs `Tensor Parallelism` + `NCCL`
- **In plain words:** `Layer Split` is a relay race (GPU 1 works while GPUs 2 & 3 wait). `Tensor Parallelism + NCCL` puts all 3 GPUs to work on **every layer simultaneously**, syncing partial sums via NVIDIA's `NCCL AllReduce`.
- **Why we need it:** At `128K` context, `Tensor + P2P + NCCL` nearly doubles decode speed over Layer Split (**70.26 vs 35.87 tok/s, +95.9%**) and hits **80.72 tok/s** at `16K`.
- **Why this way:** Tensor mode stalls without fast P2P + NCCL because GPUs sync hundreds of times per token. Compiling `llama-server` with `-DGGML_CUDA_NCCL=ON` + `NCCL_P2P_LEVEL=SYS` unlocked the full speedup.

### `QEMU/KVM` + `VFIO Q35` Passthrough VM & `gpu-unlock`
- **In plain words:** An isolated virtual Linux machine inside our server that temporarily claims direct hardware control of all 3 GPUs (`VFIO`) for 3-GPU NCCL jobs, then hands them cleanly back to Ubuntu host services when finished.
- **Why we need it:** Bare-metal EPYC + IOMMU + stock driver `580.178` blocks P2P (`CNS`). Inside a Q35/VFIO guest with 256 GiB MMIO64 and open kernel module `610.57.04 (aikitoria)`, all 6 P2P directions pass receiver verification while keeping the host OS 100% stock and stable. Meanwhile, `gpu-unlock` adds **+6.9%** prefill throughput on 101K prompts and rolls back cleanly via a single GRUB parameter.

### `TP=3` KV-Head Trap, `2+1` Split & `GPU Mutex` (`gpu-manager`)
- **In plain words:** Most modern LLMs group attention into `2, 4, 8, or 16` "KV heads". Because `8` cannot be split into `3` equal slices without a remainder, engines like `vLLM` and `SGLang` reject `--tensor-parallel-size 3` (`TP=3`) on three GPUs. A **`GPU Mutex`** (`local-llm/gpu-manager`) is a traffic controller that safely switches our 3 cards between independent workers (`1+1+1`), asymmetric `2+1` (`vLLM TP=2` on two cards + 3rd card for RAG/media), and unified `3-GPU` `llama.cpp` + `NCCL` (which splits tensors across 3 GPUs without power-of-two head limits).
- **Why we need it:** Prevents Docker/systemd services from fighting over VRAM (`CUDA OOM`) and unlocks all 72 GiB VRAM when a 93.67 GB MoE model needs all three cards.

### `PCIe Gen4 ×16` CPU Lanes (`EPYC` vs Desktop), `PHB` / `NODE`, and `Xid 79`
- **In plain words:** Think of PCIe lanes as highway lanes between CPU and GPUs. Consumer CPUs (`AM4/AM5`, `LGA1700`) have only `16–20` lanes, forcing a 3rd RTX 3090 onto a narrow `×4` side road. Server `AMD EPYC 7543` has **128 PCIe 4.0 lanes**, giving every card a full `16-lane` highway (`Gen4 ×16`). `PHB` means two GPUs share the same internal CPU hub (`SLOT7 + SLOT1`), `NODE` means they cross between CPU hubs (`SLOT3`), and **`Xid 79`** (*GPU has fallen off the bus*) is NVIDIA's hardware disconnect error tracked automatically by [`local-llm/gpu-status`](../local-llm/gpu-status).

---

## 3. Serving Engines, MCP & Hybrid RAG

### `vLLM` vs `llama.cpp`
- **In plain words:** `vLLM` is an express multi-lane highway for concurrent API traffic (`~139 tok/s` across 4 streams on GPU 0), while `llama.cpp` is a C++/CUDA Formula-1 car for GGUF quantization, CPU+GPU tensor placement, and built-in `MTP` (GPU 1 & 3-GPU mode).

### `MCP` (*Model Context Protocol*) & `Hybrid Qdrant RAG` (`BM25 + MiniLM + RRF`)
- **In plain words:**
  - **`MCP`** is a "USB-C port with a security guard" letting an AI call strictly typed read-only database/ERP tools (`free = stock − reserve`) without ever seeing DB credentials or executing raw writes (`ONEC_MODE=readonly` by default, `dryRun: true`, JSONL audit).
  - **`Hybrid RAG`** pairs exact part-number keyword matching (`BM25`) with semantic meaning vectors (`MiniLM`) merged via `RRF` in `Qdrant` — hitting **22/22 (100%) Top-3** retrieval in **11.61 ms** on a plain CPU.
