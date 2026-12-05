(() => {
  const I18N = {
    ru: {
      brandMeta: "EPYC 7543 · 3× RTX 3090 · Ubuntu 24.04",
      menuBtn: "Меню",
      navMain: "Обзор",
      navBench: "Замеры",
      navTopo: "3× GPU",
      navGlossary: "Словарь",
      navModules: "Модули",
      navFaq: "Вопросы",
      drw1: "Замеры 3× 3090 NCCL и 27B MTP",
      drw2: "Переключатель раскладки 3× GPU",
      drw3: "Словарь терминов простыми словами",
      drw4: "Примеры API и частые вопросы",
      heroHeadline: "Локальный ИИ-сервер на трёх RTX 3090: замеры, PCIe P2P и рабочий стек",
      heroLead: "Собранный на физическом стенде 72 ГиБ VRAM контур для разработки, агентных задач, интеграции с 1С по MCP и гибридного поиска Qdrant: прямой обмен PCIe P2P без NVLink (24,71 ГБ/с NCCL), 80,72 ток/с в тензорном режиме и 83,9 ток/с со встроенным MTP.",
      ctaRepo: "Репозиторий на GitHub ↗",
      ctaGlossary: "Словарь терминов с нуля",
      ctaRestoreAll: "Развернуть все окна",
      win01: "Qwen3.8 Flash Next (93,67 ГБ MoE) на трёх RTX 3090",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VFIO Q35 VM · 32 ГиБ ReBAR · медиана 3 прогонов",
      win02: "Qwen3.8-27B Q5_K на одной RTX 3090: встроенный MTP и 128K",
      win03: "Пропускная способность PCIe P2P и точность гибридного RAG",
      win04: "Переключатель раскладки трёх RTX 3090",
      win04Desc: "Переход между тремя изолированными службами хоста и единой 3-GPU VFIO VM с проверкой каналов",
      win05: "Словарь терминов: от базовых понятий до железа",
      win06: "Модули репозитория",
      win07: "Шесть этапов сборки сервера",
      win08: "Практические сценарии и частые вопросы",
      modeProd: "Хост Ubuntu: 3 сервиса",
      modeNccl: "VFIO VM: 3× GPU NCCL",
      busProd: "Ubuntu 24.04 · драйвер 580.178.04 · изоляция по GPU UUID",
      busNccl: "VFIO Q35 · aikitoria 610.57.04 · 6/6 PCIe P2P · NCCL 24,71 ГБ/с (7,9× к SHM)",
      searchLabel: "Фильтр",
      searchPlaceholder: "P2P, MTP, VRAM, RAG, MCP...",
      copyBtn: "Скопировать команду",
      copiedBtn: "Скопировано",
      openDocBtn: "Открыть отчёт ↗",
      dockLabel: "Свёрнутые окна:",
    },
    en: {
      brandMeta: "EPYC 7543 · 3× RTX 3090 · Ubuntu 24.04",
      menuBtn: "Menu",
      navMain: "Overview",
      navBench: "Benchmarks",
      navTopo: "3× GPU",
      navGlossary: "Glossary",
      navModules: "Modules",
      navFaq: "FAQ",
      drw1: "3× 3090 NCCL & 27B MTP benchmarks",
      drw2: "Dynamic 3× GPU layout switcher",
      drw3: "Plain-language hardware & AI glossary",
      drw4: "API examples & technical FAQ",
      heroHeadline: "Self-hosted 3× RTX 3090 AI server: benchmarks, PCIe P2P, and stack",
      heroLead: "Hardware-verified 72 GiB VRAM setup for coding, tool-calling agents, 1C:Enterprise MCP, and Qdrant hybrid RAG: 6-direction PCIe P2P without NVLink (24.71 GB/s NCCL), 80.72 tok/s tensor parallelism, and 83.9 tok/s built-in MTP.",
      ctaRepo: "GitHub repository ↗",
      ctaGlossary: "Plain-language glossary",
      ctaRestoreAll: "Restore all windows",
      win01: "Qwen3.8 Flash Next (93.67 GB MoE) on 3× RTX 3090",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VFIO Q35 VM · 32 GiB ReBAR · 3-run median",
      win02: "Qwen3.8-27B Q5_K on 1× RTX 3090: built-in MTP & 128K",
      win03: "PCIe P2P AllReduce bandwidth & Qdrant hybrid RAG",
      win04: "Dynamic 3× RTX 3090 layout switcher",
      win04Desc: "Live switch between 3 isolated Ubuntu host services and unified 3-GPU VFIO NCCL mode",
      win05: "Plain-language glossary: from basics to bare metal",
      win06: "Repository modules",
      win07: "Six stages of server build",
      win08: "Practical examples & technical FAQ",
      modeProd: "Ubuntu host: 3 services",
      modeNccl: "VFIO VM: 3× GPU NCCL",
      busProd: "Ubuntu 24.04 · driver 580.178.04 · isolated by GPU UUID",
      busNccl: "VFIO Q35 · aikitoria 610.57.04 · 6/6 PCIe P2P · NCCL 24.71 GB/s (7.9× vs SHM)",
      searchLabel: "Filter",
      searchPlaceholder: "P2P, MTP, VRAM, RAG, MCP...",
      copyBtn: "Copy command",
      copiedBtn: "Copied",
      openDocBtn: "Open report ↗",
      dockLabel: "Minimized:",
    },
    zh: {
      brandMeta: "EPYC 7543 · 3× RTX 3090 · Ubuntu 24.04",
      menuBtn: "菜单",
      navMain: "概览",
      navBench: "基准测试",
      navTopo: "三卡拓扑",
      navGlossary: "术语表",
      navModules: "核心模块",
      navFaq: "常见问题",
      drw1: "3× 3090 NCCL 与 27B MTP 基准",
      drw2: "三卡 VFIO 动态模式切换",
      drw3: "零基础硬件与大模型术语表",
      drw4: "API 示例与技术问答",
      heroHeadline: "自托管三卡 RTX 3090 本地 AI 服务器：实测基准与完整栈",
      heroLead: "基于 72 GiB 显存实机验证的代码生成、1C MCP 工具与 Qdrant 混合检索方案：无 NVLink 六向 PCIe P2P（24.71 GB/s NCCL）、80.72 tok/s 张量并行与 83.9 tok/s 内置 MTP 推测解码。",
      ctaRepo: "GitHub 仓库 ↗",
      ctaGlossary: "零基础术语指南",
      ctaRestoreAll: "恢复全部窗口",
      win01: "3× RTX 3090 运行 Qwen3.8 Flash Next (93.67 GB MoE)",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VFIO Q35 虚拟机 · 32 GiB ReBAR · 三次中位数",
      win02: "单卡 RTX 3090 运行 Qwen3.8-27B：内置 MTP 与 128K",
      win03: "PCIe P2P AllReduce 带宽与 Qdrant 混合检索",
      win04: "三卡 RTX 3090 动态布局切换",
      win04Desc: "在宿主机三服务独立运行与三卡 VFIO NCCL 聚合推理之间安全切换",
      win05: "通俗技术术语表：从入门到底层硬件",
      win06: "仓库代码模块",
      win07: "服务器搭建六阶段",
      win08: "实用示例与技术问答",
      modeProd: "宿主机：三服务独立",
      modeNccl: "虚拟机：三卡 NCCL",
      busProd: "Ubuntu 24.04 · 驱动 580.178.04 · 按 GPU UUID 隔离",
      busNccl: "VFIO Q35 · aikitoria 610.57.04 · 6/6 PCIe P2P · NCCL 24.71 GB/s (7.9×)",
      searchLabel: "筛选",
      searchPlaceholder: "P2P, MTP, VRAM, RAG, MCP...",
      copyBtn: "复制命令",
      copiedBtn: "已复制",
      openDocBtn: "查看完整报告 ↗",
      dockLabel: "已最小化：",
    },
    es: {
      brandMeta: "EPYC 7543 · 3× RTX 3090 · Ubuntu 24.04",
      menuBtn: "Menú",
      navMain: "Resumen",
      navBench: "Benchmarks",
      navTopo: "3× GPU",
      navGlossary: "Glosario",
      navModules: "Módulos",
      navFaq: "Preguntas",
      drw1: "Benchmarks 3× 3090 NCCL y 27B MTP",
      drw2: "Conmutador dinámico 3× GPU",
      drw3: "Glosario explicado desde cero",
      drw4: "Ejemplos API y preguntas técnicas",
      heroHeadline: "Servidor IA local con 3× RTX 3090: benchmarks, PCIe P2P y stack",
      heroLead: " Infraestructura verificada de 72 GiB VRAM para código, agentes MCP 1C y RAG híbrido Qdrant: PCIe P2P en 6 direcciones sin NVLink (24,71 GB/s NCCL), 80,72 tok/s con paralelismo de tensores y 83,9 tok/s con MTP integrado.",
      ctaRepo: "Repositorio GitHub ↗",
      ctaGlossary: "Glosario desde cero",
      ctaRestoreAll: "Restaurar ventanas",
      win01: "Qwen3.8 Flash Next (93,67 GB MoE) en 3× RTX 3090",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VM VFIO Q35 · 32 GiB ReBAR · mediana de 3 corridas",
      win02: "Qwen3.8-27B Q5_K en 1× RTX 3090: MTP integrado y 128K",
      win03: "Ancho de banda PCIe P2P y precisión Qdrant RAG",
      win04: "Conmutador dinámico de 3× RTX 3090",
      win04Desc: "Cambio seguro entre 3 servicios aislados en Ubuntu y modo unificado VFIO NCCL",
      win05: "Glosario técnico: explicado de forma sencilla",
      win06: "Módulos del repositorio",
      win07: "Seis etapas de construcción",
      win08: "Ejemplos prácticos y preguntas frecuentes",
      modeProd: "Host Ubuntu: 3 servicios",
      modeNccl: "VM VFIO: 3× GPU NCCL",
      busProd: "Ubuntu 24.04 · driver 580.178.04 · aislado por GPU UUID",
      busNccl: "VFIO Q35 · aikitoria 610.57.04 · 6/6 PCIe P2P · NCCL 24,71 GB/s (7,9× vs SHM)",
      searchLabel: "Filtro",
      searchPlaceholder: "P2P, MTP, VRAM, RAG, MCP...",
      copyBtn: "Copiar comando",
      copiedBtn: "Copiado",
      openDocBtn: "Abrir informe ↗",
      dockLabel: "Minimizadas:",
    }
  };

  // Single-accent chart discipline (unslop pass 7): lead series gets var(--accent), baselines use neutral steel steps
  const FLASH_DATA = [
    {
      ctx: "16K",
      tokens: "16 128 in",
      ubatch: "2048",
      gain: "+21.5% vs layer split",
      cmd: "GGML_CUDA_P2P=1 GGML_CUDA_ALLREDUCE=nccl NCCL_P2P_LEVEL=SYS ./llama-server -m Qwen3.8-Flash-Next.gguf --split-mode tensor --tensor-split 1,1,1 -c 16384 -b 2048 -ub 2048 -fa on",
      bars: [
        { name: "Layer split (no P2P)", decode: 66.46, ttft: 5.55, vram: 22524, lead: false, kv: "q8_0 / q8_0" },
        { name: "Tensor + P2P (butterfly)", decode: 61.61, ttft: 6.84, vram: 23144, lead: false, kv: "f16 / f16" },
        { name: "Tensor + P2P + NCCL", decode: 80.72, ttft: 5.02, vram: 23144, lead: true, kv: "f16 / f16" },
      ]
    },
    {
      ctx: "64K",
      tokens: "65 280 in",
      ubatch: "1536",
      gain: "+55.9% vs layer split",
      cmd: "GGML_CUDA_P2P=1 GGML_CUDA_ALLREDUCE=nccl NCCL_P2P_LEVEL=SYS ./llama-server -m Qwen3.8-Flash-Next.gguf --split-mode tensor --tensor-split 1,1,1 -c 65536 -b 2048 -ub 1536 -fa on",
      bars: [
        { name: "Layer split (no P2P)", decode: 48.29, ttft: 22.32, vram: 23034, lead: false, kv: "q8_0 / q8_0" },
        { name: "Tensor + P2P (butterfly)", decode: 58.49, ttft: 27.86, vram: 24018, lead: false, kv: "f16 / f16" },
        { name: "Tensor + P2P + NCCL", decode: 75.30, ttft: 23.16, vram: 24018, lead: true, kv: "f16 / f16" },
      ]
    },
    {
      ctx: "128K",
      tokens: "130 816 in",
      ubatch: "256",
      gain: "+95.9% vs layer split",
      cmd: "GGML_CUDA_P2P=1 GGML_CUDA_ALLREDUCE=nccl NCCL_P2P_LEVEL=SYS ./llama-server -m Qwen3.8-Flash-Next.gguf --split-mode tensor --tensor-split 1,1,1 -c 131072 -b 2048 -ub 256 -fa on",
      bars: [
        { name: "Layer split (no P2P)", decode: 35.87, ttft: 53.27, vram: 23252, lead: false, kv: "q8_0 / q8_0" },
        { name: "Tensor + P2P (butterfly)", decode: 55.29, ttft: 93.12, vram: 23870, lead: false, kv: "f16 / f16" },
        { name: "Tensor + P2P + NCCL", decode: 70.26, ttft: 79.99, vram: 24034, lead: true, kv: "f16 / f16" },
      ]
    }
  ];

  const MTP_DATA = {
    n3: {
      label: "MTP n=3 · пик 21,8 ГиБ VRAM (~2,2 ГиБ запаса)",
      rows: [
        { name: "JSON tool call", base: 38.3, val: 83.9, gain: "+119% vs base" },
        { name: "Короткий код (~220 ток.)", base: 38.5, val: 70.2, gain: "+82% vs base" },
        { name: "Контекст 33K (код)", base: 32.3, val: 64.8, gain: "+101% vs base" },
        { name: "Контекст 62K (код)", base: 28.5, val: 52.3, gain: "+84% vs base" },
      ]
    },
    n2: {
      label: "MTP n=2 · пик 21,6 ГиБ VRAM · доля принятия 0,66",
      rows: [
        { name: "JSON tool call", base: 38.3, val: 72.6, gain: "+90% vs base" },
        { name: "Короткий код (~220 ток.)", base: 38.5, val: 65.1, gain: "+69% vs base" },
        { name: "Контекст 33K (код)", base: 32.3, val: 56.7, gain: "+76% vs base" },
        { name: "Контекст 62K (код)", base: 28.5, val: 49.4, gain: "+73% vs base" },
      ]
    },
    n1: {
      label: "MTP n=1 · один черновой токен за шаг",
      rows: [
        { name: "JSON tool call", base: 38.3, val: 60.9, gain: "+59% vs base" },
        { name: "Короткий код (~220 ток.)", base: 38.5, val: 55.7, gain: "+45% vs base" },
        { name: "Контекст 33K (код)", base: 32.3, val: 47.7, gain: "+48% vs base" },
        { name: "Контекст 62K (код)", base: 28.5, val: 41.1, gain: "+44% vs base" },
      ]
    },
    "128k": {
      label: "Окно 128K + Zagitta gpu-unlock (K q8_0 / V q4_0 · 23,5 ГиБ)",
      rows: [
        { name: "101K холодный вход", base: 21.6, val: 53.0, gain: "+145% vs base" },
        { name: "101K с кешем префикса", base: 21.8, val: 63.5, gain: "+191% vs base" },
        { name: "15.8K холодный вход", base: 35.0, val: 83.0, gain: "+137% vs base" },
        { name: "15.8K с кешем префикса", base: 35.0, val: 97.2, gain: "+178% vs base" },
      ]
    }
  };

  const RAG_DATA = {
    internal: [
      { name: "BM25 (словарный стемминг)", top1: 18, top3: 21, total: 22, p95: "0.37 ms", lead: false },
      { name: "MiniLM (векторный поиск)", top1: 14, top3: 21, total: 22, p95: "11.74 ms", lead: false },
      { name: "Гибридный RRF (выбран)", top1: 20, top3: 22, total: 22, p95: "11.61 ms", lead: true },
    ],
    open: [
      { name: "BM25 (словарный стемминг)", top1: 15, top3: 17, total: 21, p95: "0.59 ms", lead: false },
      { name: "MiniLM (векторный поиск)", top1: 14, top3: 18, total: 21, p95: "11.22 ms", lead: false },
      { name: "Гибридный RRF (выбран)", top1: 17, top3: 20, total: 21, p95: "17.98 ms", lead: true },
    ]
  };

  const GLOSSARY = [
    {
      cat: "llm",
      code: "VRAM и RAM",
      title: { en: "VRAM (video memory) vs system RAM", ru: "VRAM (видеопамять) и системная ОЗУ" },
      simple: {
        en: "VRAM (24 GiB per RTX 3090) is the cutting board right under the GPU's hands; system RAM (512 GB DDR4 / 503 GiB usable in Linux) is a warehouse down the hall.",
        ru: "VRAM (24 ГиБ на каждой RTX 3090) — рабочий стол прямо под руками видеочипа, а системная ОЗУ (512 ГБ DDR4 / 503 ГиБ в Linux) — дальний склад в конце коридора."
      },
      why: {
        en: "Each RTX 3090 reads VRAM at ~936 GB/s vs ~100–150 GB/s for DDR4 RAM. Moving active MoE experts into 72 GiB VRAM raised decode from 46.50 to 72.03 tok/s.",
        ru: "RTX 3090 читает свою VRAM на скорости ~936 ГБ/с против ~100–150 ГБ/с у DDR4. Перенос рабочих экспертов MoE в 72 ГиБ VRAM поднял скорость с 46,50 до 72,03 ток/с."
      },
      whyNot: {
        en: "Running the whole model in 503 GiB RAM works, but drops speed 5–10×. We keep only the static 26.8 GiB token-embedding table in RAM.",
        ru: "Запуск целиком в 503 ГиБ ОЗУ уронит скорость в 5–10 раз. Поэтому в ОЗУ оставлена только статическая таблица эмбеддингов на 26,8 ГиБ."
      }
    },
    {
      cat: "llm",
      code: "GGUF / Q5_K / AWQ",
      title: { en: "GGUF & quantization (Q5_K, IQ4_XS, AWQ)", ru: "Формат GGUF и квантование весов" },
      simple: {
        en: "Compresses neural weights 3–4× (like RAW photo to crisp WebP) so large models fit on 24 GiB consumer GPUs.",
        ru: "Ужимает веса нейросети в 3–4 раза без заметной потери точности кода, чтобы большая модель помещалась на карту 24 ГиБ."
      },
      why: {
        en: "16-bit 27B weights need ~54 GB. `Q5_K` shrinks them to 19.5 GB, leaving room on one RTX 3090 for 64K–128K context.",
        ru: "Несжатая 27B занимает ~54 ГБ. Квантование `Q5_K` уменьшает её до 19,5 ГБ, оставляя место на той же карте под память диалога 64K–128K."
      },
      whyNot: {
        en: "2-bit quantization breaks code syntax and SKU numbers; 4–5 bit (`AWQ`, `Q5_K`, `UD-IQ4_XS`) preserves accuracy.",
        ru: "Сжатие до 2 бит ломает синтаксис кода и точные артикулы, а 4–5 бит (`AWQ`, `Q5_K`, `UD-IQ4_XS`) сохраняют рабочее качество."
      }
    },
    {
      cat: "llm",
      code: "Prefill / TTFT / Decode",
      title: { en: "Prefill, TTFT, and decode speed (tok/s)", ru: "Prefill, задержка TTFT и скорость Decode" },
      simple: {
        en: "`Prefill` reads your prompt, `TTFT` is the wait until the first character appears, and `Decode` (`tok/s`) is how fast the reply streams.",
        ru: "`Prefill` — чтение входного запроса, `TTFT` — секунды до первой буквы ответа, `Decode` (`ток/с`) — скорость генерации текста."
      },
      why: {
        en: "At 128K context, Tensor + NCCL boosts `Decode` +95.9% (35.87 → 70.26 tok/s), while Layer Split has shorter cold `TTFT` (51.98 s vs 79.99 s).",
        ru: "На окне 128K тензорный режим с NCCL ускоряет `Decode` на +95,9% (35,87 → 70,26 ток/с), но холодный `TTFT` короче у послойного режима (51,98 с против 79,99 с)."
      },
      whyNot: {
        en: "Reporting only `tok/s` hides prompt wait times; measuring `TTFT` and `Decode` separately shows the real trade-off.",
        ru: "Оценка только по `ток/с` скрывает время ожидания на длинных файлах, поэтому оба показателя замеряются раздельно."
      }
    },
    {
      cat: "llm",
      code: "MTP (draft-mtp)",
      title: { en: "Built-in MTP speculative decoding", ru: "Встроенное спекулятивное декодирование MTP" },
      simple: {
        en: "A lightweight draft head inside the model guesses 3 tokens at once, and the main model verifies all 3 in one memory pass.",
        ru: "Вшитая в модель лёгкая «голова» предлагает сразу 3 следующих токена, а основная сеть проверяет их за один проход по памяти."
      },
      why: {
        en: "Flags `--spec-type draft-mtp --spec-draft-n-max 3` raise 27B speed from 38.5 to **70.2 tok/s** on code and **83.9 tok/s** on JSON (+119%).",
        ru: "Флаги `--spec-type draft-mtp --spec-draft-n-max 3` поднимают скорость 27B с 38,5 до **70,2 ток/с** на коде и **83,9 ток/с** на JSON (+119%)."
      },
      whyNot: {
        en: "No separate 1B draft model needed: Qwen3.8 GGUF files already contain `blk.64.nextn.*` tensors.",
        ru: "Качать отдельную черновую модель не нужно: тензоры `blk.64.nextn.*` уже лежат внутри файла GGUF."
      }
    },
    {
      cat: "llm",
      code: "KV & Prefix Cache",
      title: { en: "KV cache & prefix caching", ru: "KV-кеш и кеширование префикса" },
      simple: {
        en: "Saves processed prompt states in VRAM so follow-up questions skip re-reading a 300-page codebase from scratch.",
        ru: "Сохраняет прочитанный контекст в видеопамяти, чтобы при уточняющих вопросах не перечитывать сотни страниц кода заново."
      },
      why: {
        en: "Cold 101K input takes 121.8 s on one 3090; with prefix cache, follow-up replies start in **0.56–0.76 s**.",
        ru: "Холодное чтение 101K токенов занимает 121,8 с, а с `Prefix Cache` следующий ответ стартует за **0,56–0,76 с**."
      },
      whyNot: {
        en: "Full FP16 KV at 128K overflows 24 GiB; quantizing K to `q8_0` and V to `q4_0` fits 128K + MTP on a single GPU.",
        ru: "Несжатый кеш на 128K переполняет 24 ГиБ, поэтому для 128K + MTP используется связка K `q8_0` и V `q4_0`."
      }
    },
    {
      cat: "hw",
      code: "PCIe P2P & ReBAR",
      title: { en: "PCIe P2P without NVLink & 32 GiB ReBAR", ru: "Прямой обмен PCIe P2P и окно ReBAR 32 ГиБ" },
      simple: {
        en: "Lets GPUs write directly into each other's VRAM across PCIe instead of bouncing through slow CPU memory.",
        ru: "Позволяет видеокартам писать данные напрямую в память друг друга по шине PCIe в обход медленной оперативки процессора."
      },
      why: {
        en: "RTX 3090 NVLink bridges only connect 2 cards. PCIe P2P connects **all 3 cards at 24.71 GB/s** (7.9× faster than 3.14 GB/s SHM).",
        ru: "Мостик NVLink у RTX 3090 соединяет максимум 2 карты. PCIe P2P связал **все 3 карты на скорости 24,71 ГБ/с** (в 7,9× быстрее SHM)."
      },
      whyNot: {
        en: "One ASUS TUF card failed P2P (`mapping of buffer object failed`) until VBIOS `AS15 → AS41` unlocked its BAR1 from 256 MiB to 32 GiB.",
        ru: "Карта ASUS TUF в `SLOT7` блокировала P2P из-за потолка BAR1 в 256 МиБ на прошивке `AS15` — обновление до `AS41` открыло 32 ГиБ на всех трёх картах."
      }
    },
    {
      cat: "hw",
      code: "Tensor + NCCL",
      title: { en: "Layer split vs tensor parallelism + NCCL", ru: "Послойный режим против тензорного + NCCL" },
      simple: {
        en: "Layer split runs GPUs one after another in a relay; tensor parallelism + NCCL puts all 3 GPUs to work on every layer together.",
        ru: "При послойном режиме карты работают по очереди, а при тензорном с `NCCL` все три карты считают каждый слой одновременно."
      },
      why: {
        en: "Building `llama.cpp` with `-DGGML_CUDA_NCCL=ON` hit **80.72 tok/s** at 16K and **70.26 tok/s** at 128K (+95.9% over layer split).",
        ru: "Сборка `llama.cpp` с `-DGGML_CUDA_NCCL=ON` дала **80,72 ток/с** на 16K и **70,26 ток/с** на 128K (+95,9% к послойному режиму)."
      },
      whyNot: {
        en: "Without P2P and NCCL, frequent syncs stall tensor mode; it wins only once direct 24.71 GB/s P2P channels are active.",
        ru: "Без быстрого P2P частые синхронизации тормозят тензорный режим — он раскрывается именно в паре с `NCCL_P2P_LEVEL=SYS`."
      }
    },
    {
      cat: "hw",
      code: "VFIO Q35 VM",
      title: { en: "QEMU/KVM + VFIO Q35 passthrough VM", ru: "Виртуальная машина QEMU/KVM + VFIO Q35" },
      simple: {
        en: "An isolated Linux VM that temporarily claims direct PCIe control of all 3 GPUs for NCCL runs, then hands them back to host services.",
        ru: "Изолированная виртуальная машина Linux, куда временно передаются все 3 карты для задач с P2P и NCCL с автоматическим возвратом хосту."
      },
      why: {
        en: "Bare-metal EPYC + IOMMU + stock driver `580.178` blocks P2P (`CNS`). Inside Q35/VFIO with `aikitoria 610.57.04`, all 6 P2P links pass `owner_verify`.",
        ru: "На физическом хосте со штатным драйвером `580.178` P2P закрыт (`CNS`), а внутри Q35/VFIO с модулем `aikitoria 610.57.04` работают все 6 направлений."
      },
      whyNot: {
        en: "Keeps the production Ubuntu host on unpatched LTS drivers while isolating custom P2P kernel modules safely inside the guest.",
        ru: "Основная ОС сервера остаётся на штатном стабильном драйвере Ubuntu без риска сломать рабочие службы."
      }
    },
    {
      cat: "hw",
      code: "gpu-unlock",
      title: { en: "Zagitta gpu-unlock (initramfs, 350 W)", ru: "Модуль Zagitta gpu-unlock (initramfs, 350 Вт)" },
      simple: {
        en: "Early-boot Linux module removing driver restrictions on RTX 3090 cards before standard NVIDIA initialization.",
        ru: "Модуль ранней загрузки Linux, снимающий программные ограничения драйвера на RTX 3090 до старта основного модуля NVIDIA."
      },
      why: {
        en: "Adds **+6.9% prefill speed** on heavy 101K prompts (`781.4 → 835.6 tok/s`) with one-line GRUB rollback.",
        ru: "Прибавляет **+6,9% к скорости чтения длинного входа** 101K (`781,4 → 835,6 ток/с`) и откатывается удалением одного параметра в GRUB."
      },
      whyNot: {
        en: "Requires no hardware mod and preserves clean thermal/power limits at 350 W.",
        ru: "Не требует модификации железа и работает в штатном теплопакете 350 Вт."
      }
    },
    {
      cat: "rag",
      code: "vLLM и llama.cpp",
      title: { en: "vLLM vs llama.cpp — using each where it wins", ru: "Связка vLLM и llama.cpp" },
      simple: {
        en: "`vLLM` batches concurrent API requests efficiently; `llama.cpp` squeezes maximum single-stream GGUF, hybrid RAM+VRAM, and MTP speed.",
        ru: "`vLLM` обслуживает параллельный поток API-запросов, а `llama.cpp` выжимает максимум из GGUF, гибрида GPU+RAM и встроенного MTP."
      },
      why: {
        en: "GPU 0 runs `vLLM 0.34.0` (`--gpu-memory-utilization 0.82` saves 2,402 MiB at 30/30 accuracy); GPU 1 & 3-GPU mode run `llama.cpp`.",
        ru: "На GPU 0 `vLLM` с лимитом `0,82` экономит 2 402 МиБ VRAM при 30/30 точных ответах, а `llama.cpp` ведёт кодинг 27B и 3-GPU MoE."
      },
      whyNot: {
        en: "Triton rejects `FP8 KV` on RTX 3090 (`SM 8.6`), so FP16 KV + prefix caching is the verified production configuration.",
        ru: "Бэкенд Triton не поддерживает `FP8 KV` на архитектуре RTX 3090 (`SM 8.6`), поэтому выбран проверенный профиль FP16 KV + prefix caching."
      }
    },
    {
      cat: "rag",
      code: "MCP (1C / ERP)",
      title: { en: "MCP server for 1C:Enterprise 8 (OData & COM)", ru: "MCP-сервер для 1С:Предприятие 8 (OData и COM)" },
      simple: {
        en: "Typed, permission-guarded adapter letting an AI query live ERP records without raw DB credentials.",
        ru: "Типизированный мост с разграничением прав, через который ИИ читает живые остатки и документы без прямого доступа к паролям БД."
      },
      why: {
        en: "Exposes 12 tools (`onec_query`, `onec_describe`, etc.) computing exact `stock − reserve` with timestamped snapshot fallback.",
        ru: "Даёт 12 инструментов с расчётом `остаток − резерв` в коде и резервным снимком с датой при недоступности базы."
      },
      whyNot: {
        en: "Defaults to `ONEC_MODE=readonly` before the network layer, serializes calls, supports `dryRun: true`, and writes JSONL audit logs.",
        ru: "По умолчанию заперт в `ONEC_MODE=readonly` до сетевого уровня, выполняет запросы последовательно и ведёт JSONL-аудит."
      }
    },
    {
      cat: "rag",
      code: "Hybrid RAG (Qdrant)",
      title: { en: "Hybrid RAG: BM25 + MiniLM + Qdrant RRF", ru: "Гибридный поиск Qdrant: BM25 + MiniLM + RRF" },
      simple: {
        en: "Merges exact SKU/error-code keyword matching (`BM25`) with semantic meaning (`MiniLM`) via Reciprocal Rank Fusion (`RRF`).",
        ru: "Объединяет точный поиск по артикулам и кодам (`BM25`) с поиском по смыслу (`MiniLM`) через ранжирование `RRF` в Qdrant."
      },
      why: {
        en: "Achieves **20/22 Top-1** and **22/22 (100%) Top-3** in **11.61 ms p95** on a plain Ryzen 5 5600 CPU.",
        ru: "Даёт **20/22 Top-1** и **22/22 (100%) Top-3** за **11,61 мс p95** на обычном процессоре без участия видеокарты."
      },
      whyNot: {
        en: "Stuffing 100K docs into every prompt costs 50–80 s TTFT; hybrid RAG retrieves the exact 3 chunks in 11 ms.",
        ru: "Чтение 100K токенов в каждом запросе занимает минуту, тогда как гибридный поиск достаёт нужные разделы за 11 миллисекунд."
      }
    },
    {
      cat: "hw",
      code: "TP=3, 2+1 и GPU Mutex",
      title: { en: "Why vLLM TP=3 fails & how GPU Mutex / 2+1 work", ru: "Ловушка TP=3, схема 2+1 и диспетчер GPU Mutex" },
      simple: {
        en: "Most LLMs have `2, 4, 8, or 16` KV heads — numbers that don't divide evenly by `3`, causing `vLLM TP=3` to error out.",
        ru: "У большинства моделей `2, 4, 8 или 16` KV-голов внимания — они не делятся на `3` поровну, поэтому `vLLM TP=3` выдаёт ошибку."
      },
      why: {
        en: "`gpu-manager` acts as a **GPU Mutex**, switching safely between `1+1+1` workers, `2+1` (`vLLM TP=2` on the `SLOT7+SLOT1` `PHB` pair + `GPU 2` worker), and unified `3-GPU` `llama.cpp + NCCL`.",
        ru: "`gpu-manager` работает как **GPU Mutex**, переключая сервер между `1+1+1`, схемой `2+1` (`vLLM TP=2` на паре `PHB` + `GPU 2`) и единым `3× GPU` `llama.cpp + NCCL`."
      },
      whyNot: {
        en: "Prevents services from fighting over VRAM (`CUDA OOM`) while keeping all 3 cards on full `PCIe Gen4 ×16` (128 EPYC lanes).",
        ru: "Исключает конфликты за видеопамять (`CUDA OOM`) при сохранении честных `PCIe Gen4 ×16` на всех трёх слотах EPYC."
      }
    }
  ];

  const MODULES = [
    {
      name: "ai-hub/",
      desc: {
        ru: "Панель моделей и замеров, агент разработки, LAN-шлюз (:8775) и OpenAI traceproxy (:9090) с метриками TTFT и tok/s.",
        en: "Model benchmark board, autonomous coding agent, LAN gateway (:8775), and OpenAI traceproxy (:9090) with TTFT & tok/s metrics."
      },
      cmd: "cd ai-hub && LAN_IP=192.0.2.10 DOMAIN=lab.example.invalid bash install.sh\npython3 ~/ailab/bin/lab-model.py list",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/ai-hub"
    },
    {
      name: "local-llm/gpu-manager/",
      desc: {
        ru: "Оркестратор переключения трёх RTX 3090 между хостом Ubuntu и VFIO Q35 VM с проверкой 6 каналов P2P и автооткатом.",
        en: "Signed plan/apply switcher for 3× RTX 3090 between Ubuntu host layout and VFIO Q35 NCCL mode with 6/6 P2P verification."
      },
      cmd: "python3 -m unittest discover -s local-llm/gpu-manager -v",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/local-llm/gpu-manager"
    },
    {
      name: "onec-mcp/",
      desc: {
        ru: "MCP-сервер для 1С:Предприятие 8 (Node.js 20+, 12 инструментов, OData + COM-мост, BSL HTTP-сервис, readonly/write/admin, аудит).",
        en: "12-tool Node.js 20+ MCP server over 1C OData & Windows COM bridge with RBAC, dryRun previews, and JSONL audit log."
      },
      cmd: "cd onec-mcp && npm test",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/onec-mcp"
    },
    {
      name: "manager-demo/",
      desc: {
        ru: "Демо складского поиска и FastAPI-виджета без GPU: остаток минус резерв, уточнение вариантов, фильтрация ПДн, 42 теста.",
        en: "Zero-GPU inventory & FastAPI widget demo: multi-warehouse stock minus reserve, variant disambiguation, and 42 unit/security tests."
      },
      cmd: "python -m unittest discover -s manager-demo -p test_archive_catalog.py -v",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/manager-demo"
    },
    {
      name: "knowledge-pilot/",
      desc: {
        ru: "Воспроизводимый бенчмарк гибридного поиска Qdrant + FastEmbed: сравнение BM25, MiniLM и RRF (22/22 Top-3 за 11,61 мс).",
        en: "Reproducible Qdrant in-memory + FastEmbed benchmark comparing lexical BM25, multilingual MiniLM, and RRF."
      },
      cmd: "python -X utf8 knowledge-pilot/retrieval.py --cache ./rag-cache benchmark",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/knowledge-pilot"
    },
    {
      name: "openwebui-coding/ & tools/",
      desc: {
        ru: "Docker Compose для работы с длинным кодом в Open WebUI (DEFAULT_NUM_CTX, свёртка контекста, context-plaque) и утилиты переноса сессий.",
        en: "Docker Compose for long-context Open WebUI coding, context-plaque token bar, Codex migrators, and layered error diagnostics."
      },
      cmd: "cd openwebui-coding && cp .env.example .env && docker compose up -d",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/openwebui-coding"
    }
  ];

  const state = {
    lang: "ru",
    metric: "decode",
    ctxFilter: "ALL",
    mtpMode: "n3",
    ragSuite: "internal",
    gpuMode: "prod",
    glossaryCat: "all",
    glossaryQuery: "",
    minimized: new Map(),
  };

  function fmtInline(str) {
    return str
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong style='color:var(--text-primary);font-weight:600'>$1</strong>");
  }
  function stripMd(str) {
    return str.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
  }

  function animateCounters() {
    document.querySelectorAll("[data-count]").forEach(el => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "2", 10);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 650;
      const tick = now => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function openModal(title, desc, cmd, url) {
    const dict = I18N[state.lang] || I18N.en;
    const backdrop = document.getElementById("modal-backdrop");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-desc").textContent = desc;
    document.getElementById("modal-cmd").textContent = cmd;
    document.getElementById("modal-copy").textContent = dict.copyBtn;
    const linkEl = document.getElementById("modal-link");
    linkEl.textContent = dict.openDocBtn;
    if (url) {
      linkEl.href = url;
      linkEl.style.display = "inline-flex";
    } else {
      linkEl.style.display = "none";
    }
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function renderFlashChart() {
    const container = document.getElementById("flash-bars");
    const filtered = state.ctxFilter === "ALL" ? FLASH_DATA : FLASH_DATA.filter(g => g.ctx === state.ctxFilter);
    const maxMap = { decode: 90, ttft: 100, vram: 24576 };
    const unitMap = { decode: " tok/s", ttft: " s", vram: " MiB" };
    const maxVal = maxMap[state.metric];
    const unit = unitMap[state.metric];

    container.innerHTML = filtered.map((grp, gi) => `
      <div class="bench-box">
        <div class="bench-box-head">
          <span>${grp.ctx} · <span class="tabular" style="color:var(--text-muted);font-family:var(--font-mono);font-size:12.5px">${grp.tokens}, ubatch ${grp.ubatch}</span></span>
          <span class="gain-tag">${grp.gain}</span>
        </div>
        ${grp.bars.map((b, bi) => {
          const val = b[state.metric];
          const pct = Math.min(100, (val / maxVal) * 100);
          const formatted = state.metric === "vram" ? val.toLocaleString("ru-RU") : val.toFixed(2);
          const fill = b.lead ? "var(--accent)" : (bi === 1 ? "#4c5c75" : "#324056");
          return `
            <div class="bench-row ${b.lead ? "is-lead" : ""}" data-gi="${gi}" data-bi="${bi}" tabindex="0" role="button" aria-label="${grp.ctx} ${b.name}: ${formatted}${unit}">
              <span class="b-label">${b.name}</span>
              <div class="b-track"><div class="b-fill" style="width:${pct.toFixed(1)}%;background:${fill}"></div></div>
              <span class="b-val">${formatted}${unit}</span>
            </div>
          `;
        }).join("")}
      </div>
    `).join("");

    const updateReadout = (grp, bar) => {
      const box = document.getElementById("flash-readout");
      box.classList.add("updating");
      setTimeout(() => {
        document.getElementById("insp-title").textContent = `${grp.ctx} · ${bar.name}`;
        document.getElementById("insp-decode").textContent = `${bar.decode.toFixed(2)} tok/s`;
        document.getElementById("insp-ttft").textContent = `${bar.ttft.toFixed(2)} s`;
        document.getElementById("insp-vram").textContent = `${bar.vram.toLocaleString("ru-RU")} / 24 576 MiB`;
        document.getElementById("insp-kv").textContent = bar.kv;
        document.getElementById("insp-ubatch").textContent = grp.ubatch;
        box.classList.remove("updating");
      }, 80);
    };

    const defGrp = filtered[filtered.length - 1];
    updateReadout(defGrp, defGrp.bars[2]);

    container.querySelectorAll(".bench-row").forEach(el => {
      const g = filtered[Number(el.dataset.gi)];
      const b = g.bars[Number(el.dataset.bi)];
      el.addEventListener("mouseenter", () => updateReadout(g, b));
      el.addEventListener("focus", () => updateReadout(g, b));
      el.addEventListener("click", () => {
        openModal(
          `${g.ctx} · ${b.name}`,
          `Медиана трёх прогонов на 3× RTX 3090: генерация ${b.decode.toFixed(2)} tok/s, холодный TTFT ${b.ttft.toFixed(2)} s, пик памяти ${b.vram.toLocaleString("ru-RU")} MiB, KV ${b.kv}.`,
          g.cmd,
          "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/benchmarks/three-3090-flash-next.md"
        );
      });
    });
  }

  function renderMtpChart() {
    const preset = MTP_DATA[state.mtpMode];
    document.getElementById("mtp-label").textContent = preset.label;
    const container = document.getElementById("mtp-bars");
    container.innerHTML = preset.rows.map(r => {
      const pct = Math.min(100, r.val);
      const basePct = Math.min(100, r.base);
      return `
        <div class="bench-box" style="cursor:pointer" data-mtp-row="${r.name}">
          <div class="bench-box-head">
            <span>${r.name}</span>
            <span class="gain-tag">${r.base.toFixed(1)} → ${r.val.toFixed(1)} tok/s (${r.gain})</span>
          </div>
          <div class="b-track" style="height:12px">
            <div class="b-fill" style="width:${pct.toFixed(1)}%;background:var(--accent);position:absolute;inset:0 auto 0 0"></div>
            <div style="width:${basePct.toFixed(1)}%;height:100%;background:#324056;border-right:2px solid var(--text-primary);position:absolute;inset:0 auto 0 0"></div>
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll("[data-mtp-row]").forEach(el => {
      el.addEventListener("click", () => {
        openModal(
          `Qwen3.8-27B Q5_K · ${el.dataset.mtpRow}`,
          `${preset.label}. Используется встроенная голова blk.64.nextn.* внутри GGUF без внешней черновой модели.`,
          "llama-server -m Qwen3.8-27B-Q5_K.gguf -ngl 999 -c 65536 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --spec-type draft-mtp --spec-draft-n-max 3",
          "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/benchmarks/llm-speed-27b.md"
        );
      });
    });
  }

  function renderRagChart() {
    const rows = RAG_DATA[state.ragSuite];
    const container = document.getElementById("rag-bars");
    container.innerHTML = rows.map(r => {
      const p1 = (r.top1 / r.total) * 100;
      const p3 = (r.top3 / r.total) * 100;
      const col = r.lead ? "var(--accent)" : "#4c5c75";
      return `
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-bottom:6px">
            <span style="color:${r.lead ? "var(--text-primary)" : "var(--text-secondary)"};font-weight:${r.lead ? "500" : "400"}">${r.name}</span>
            <span class="tabular" style="font-family:var(--font-mono);font-size:12.5px;color:var(--text-secondary)">Top-1: ${r.top1}/${r.total} · Top-3: <strong style="color:${r.lead ? "var(--accent)" : "var(--text-primary)"}">${r.top3}/${r.total}</strong> · ${r.p95}</span>
          </div>
          <div class="b-track">
            <div class="b-fill" style="width:${p3.toFixed(1)}%;background:${col};opacity:0.32;position:absolute;inset:0 auto 0 0"></div>
            <div class="b-fill" style="width:${p1.toFixed(1)}%;background:${col};position:absolute;inset:0 auto 0 0"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderTopology() {
    const grid = document.getElementById("topo-grid");
    grid.classList.add("switching");
    const isNccl = state.gpuMode === "nccl";
    const useRu = state.lang === "ru";
    const cards = isNccl ? [
      {
        slot: "GPU 0 · SLOT7 · ASUS TUF OC",
        title: useRu ? "VFIO ранг 0 · шард 1/3" : "VFIO rank 0 · tensor shard 1/3",
        desc: useRu
          ? "Прошивка обновлена с AS15 до AS41 (32 ГиБ BAR1). Прямая запись PCIe P2P подтверждена в обе стороны с GPU 1 и GPU 2."
          : "Firmware updated AS15 → AS41 unlocking 32 GiB BAR1. Direct PCIe P2P verified in both directions with GPU 1 & GPU 2.",
        chips: ["32 GiB ReBAR", "Gen4 ×16", "Peak 23.7 GiB", "Rank 0"]
      },
      {
        slot: "GPU 1 · SLOT1 · Palit A7",
        title: useRu ? "VFIO ранг 1 · шард 2/3" : "VFIO rank 1 · tensor shard 2/3",
        desc: useRu
          ? "Общий корневой комплекс PCIe (PHB) с GPU 0 и межкомплексный обмен (NODE) с GPU 2 на скорости 24,71 ГБ/с AllReduce."
          : "Shares PCIe root complex (PHB) with GPU 0 and bridges across NODE to GPU 2 at 24.71 GB/s AllReduce.",
        chips: ["32 GiB ReBAR", "Gen4 ×16", "Peak 23.7 GiB", "Rank 1"]
      },
      {
        slot: "GPU 2 · SLOT3 · ASUS B4",
        title: useRu ? "VFIO ранг 2 · шард 3/3" : "VFIO rank 2 · tensor shard 3/3",
        desc: useRu
          ? "Единый процесс llama-server обслуживает Qwen3.8 Flash Next (93,67 ГБ MoE): 80,72 ток/с на 16K и 70,26 ток/с на 128K."
          : "Single unified llama-server process running Qwen3.8 Flash Next (93.67 GB MoE) at 80.72 tok/s (16K) and 70.26 tok/s (128K).",
        chips: ["32 GiB ReBAR", "Gen4 ×16", "Peak 24.0 GiB", "Rank 2"]
      }
    ] : [
      {
        slot: "GPU 0 · SLOT7 · ASUS TUF OC",
        title: "vLLM 0.34.0 · Qwen3-14B-AWQ",
        desc: useRu
          ? "Параллельный API-контур и помощник по остаткам 1С: окно 40 960, prefix caching, медиана p50 0,221 с, точность 30/30."
          : "Concurrent API & 1C inventory service: 40,960 context, prefix caching, 0.221 s p50 latency, 30/30 accuracy.",
        chips: ["19.8 GiB @ 0.82", "85–139 tok/s", "127.0.0.1:8000"]
      },
      {
        slot: "GPU 1 · SLOT1 · Palit A7",
        title: "llama.cpp · Qwen3.8-27B Q5_K",
        desc: useRu
          ? "Модель для разработки и JSON tool calls со встроенным MTP n=3 и gpu-unlock. Рабочее окно до 128K на 24 ГиБ."
          : "Coding & JSON tool-calling model with built-in MTP n=3 and gpu-unlock. Sustains up to 128K context on 24 GiB.",
        chips: ["70.2–83.9 tok/s", "MTP n=3", "128K ctx"]
      },
      {
        slot: "GPU 2 · SLOT3 · ASUS B4",
        title: "ComfyUI + Hunyuan3D 2.1",
        desc: useRu
          ? "Генерация графики, видео и 3D: FLUX.2 Klein 4B (4,1 с), Z-Image Turbo (6,1 с), Wan 2.2 и Hunyuan3D GLB (36,25 с)."
          : "Dedicated media & 3D node: FLUX.2 Klein 4B (4.1 s), Z-Image Turbo (6.1 s), Wan 2.2 video, Hunyuan3D GLB (36.25 s).",
        chips: ["24 GiB", "ComfyUI v0.46", "CUDA 12.8"]
      }
    ];

    setTimeout(() => {
      grid.innerHTML = cards.map(c => `
        <div class="topo-card ${isNccl ? "nccl-linked" : ""}">
          <div class="topo-slot">${c.slot}</div>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
          <div class="chip-list">${c.chips.map(ch => `<span class="micro-chip">${ch}</span>`).join("")}</div>
        </div>
      `).join("");
      grid.classList.remove("switching");
    }, 120);

    const bus = document.getElementById("bus-strip");
    const dict = I18N[state.lang] || I18N.en;
    bus.className = `bus-strip ${isNccl ? "nccl-on" : ""}`;
    bus.innerHTML = `<span>${isNccl ? dict.busNccl : dict.busProd}</span><span>${isNccl ? "GGML_CUDA_P2P=1 · NCCL_P2P_LEVEL=SYS" : "gpu_profiles.py plan → apply"}</span>`;
  }

  function renderGlossary() {
    const container = document.getElementById("glossary-grid");
    const useRu = state.lang === "ru";
    const q = state.glossaryQuery.trim().toLowerCase();
    const items = GLOSSARY.filter(item => {
      const catOk = state.glossaryCat === "all" || item.cat === state.glossaryCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${item.code} ${item.title.en} ${item.title.ru} ${item.simple.en} ${item.simple.ru} ${item.why.en} ${item.why.ru}`.toLowerCase();
      return hay.includes(q);
    });

    container.innerHTML = items.map((it, idx) => `
      <article class="mod-tile" data-gloss="${idx}" tabindex="0" role="button">
        <h4>${useRu ? it.title.ru : it.title.en}</h4>
        <p>${fmtInline(useRu ? it.simple.ru : it.simple.en)}</p>
        <p style="border-top:1px solid var(--border-subtle);padding-top:8px;color:var(--text-muted)">${fmtInline(useRu ? it.why.ru : it.why.en)}</p>
      </article>
    `).join("");

    container.querySelectorAll("[data-gloss]").forEach(el => {
      const it = items[Number(el.dataset.gloss)];
      const openIt = () => {
        const title = useRu ? it.title.ru : it.title.en;
        const body = `${stripMd(useRu ? it.simple.ru : it.simple.en)}\n\n${stripMd(useRu ? it.why.ru : it.why.en)}`;
        const whyNot = `${useRu ? "# Почему выбрано именно это решение:\n" : "# Engineering trade-off:\n"}${stripMd(useRu ? it.whyNot.ru : it.whyNot.en)}`;
        openModal(title, body, whyNot, useRu ? "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/glossary-ru.md" : "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/glossary.md");
      };
      el.addEventListener("click", openIt);
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } });
    });
  }

  function renderModules() {
    const useRu = state.lang === "ru";
    const grid = document.getElementById("modules-grid");
    grid.innerHTML = MODULES.map((m, idx) => `
      <div class="mod-tile mono-title" data-mod="${idx}" tabindex="0" role="button">
        <h4>${m.name}</h4>
        <p>${useRu ? m.desc.ru : m.desc.en}</p>
      </div>
    `).join("");

    grid.querySelectorAll("[data-mod]").forEach(tile => {
      const mod = MODULES[Number(tile.dataset.mod)];
      const openMod = () => openModal(mod.name, useRu ? mod.desc.ru : mod.desc.en, mod.cmd, mod.url);
      tile.addEventListener("click", openMod);
      tile.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMod(); } });
    });
  }

  function renderDock() {
    const dict = I18N[state.lang] || I18N.en;
    const dock = document.getElementById("window-dock");
    const strip = document.getElementById("dock-strip");
    if (state.minimized.size === 0) {
      dock.classList.remove("has-items");
      strip.innerHTML = "";
      return;
    }
    dock.classList.add("has-items");
    strip.innerHTML = `<span class="dock-label">${dict.dockLabel}</span>` +
      Array.from(state.minimized.entries())
        .map(([id, label]) => `<button class="dock-chip" data-restore="${id}" type="button">+ ${label}</button>`)
        .join("");

    strip.querySelectorAll("[data-restore]").forEach(btn => {
      btn.addEventListener("click", () => restoreWindow(btn.dataset.restore));
    });
  }

  function minimizeWindow(winEl) {
    const id = winEl.id;
    const heading = winEl.querySelector(".win-heading")?.textContent || id;
    winEl.classList.add("minimized-away");
    state.minimized.set(id, heading.slice(0, 34));
    renderDock();
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector(".chrome-topbar");
    const offset = header && getComputedStyle(header).position === "sticky" ? header.offsetHeight + 16 : 16;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function restoreWindow(id, shouldScroll = true) {
    const winEl = document.getElementById(id);
    if (winEl) {
      winEl.classList.remove("minimized-away", "shaded");
      const shadeBtn = winEl.querySelector("[data-win-shade]");
      if (shadeBtn) {
        shadeBtn.textContent = "–";
        shadeBtn.setAttribute("aria-expanded", "true");
      }
      if (shouldScroll) scrollToSection(id);
    }
    state.minimized.delete(id);
    renderDock();
  }

  function restoreAllWindows() {
    document.querySelectorAll(".cad-window").forEach(w => {
      w.classList.remove("minimized-away", "shaded");
      const shadeBtn = w.querySelector("[data-win-shade]");
      if (shadeBtn) {
        shadeBtn.textContent = "–";
        shadeBtn.setAttribute("aria-expanded", "true");
      }
    });
    state.minimized.clear();
    renderDock();
  }

  function applyLang(animate = true) {
    const stage = document.getElementById("stage-content");
    const dict = I18N[state.lang] || I18N.en;
    const applyText = () => {
      document.documentElement.lang = state.lang;
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
      const searchInput = document.getElementById("glossary-search");
      if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
      document.querySelectorAll(".lang-pill").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
      renderTopology();
      renderGlossary();
      renderModules();
      renderDock();
    };

    if (!animate) {
      applyText();
      return;
    }
    stage.classList.add("lang-switching");
    setTimeout(() => {
      applyText();
      stage.classList.remove("lang-switching");
    }, 150);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-atmo]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.documentElement.setAttribute("data-atmosphere", btn.dataset.atmo);
        document.querySelectorAll("[data-atmo]").forEach(b => b.classList.toggle("active", b === btn));
      });
    });

    document.querySelectorAll(".lang-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.lang === btn.dataset.lang) return;
        state.lang = btn.dataset.lang;
        applyLang(true);
      });
    });

    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("command-drawer");
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("[data-jump]").forEach(item => {
      item.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        const targetId = item.dataset.jump;
        restoreWindow(targetId, false);
        setTimeout(() => scrollToSection(targetId), 60);
      });
    });

    document.getElementById("restore-all-btn")?.addEventListener("click", restoreAllWindows);

    document.querySelectorAll(".cad-window").forEach(win => {
      const shadeBtn = win.querySelector("[data-win-shade]");
      const minBtn = win.querySelector("[data-win-min]");
      const maxBtn = win.querySelector("[data-win-modal]");
      shadeBtn?.addEventListener("click", () => {
        const shaded = win.classList.toggle("shaded");
        shadeBtn.textContent = shaded ? "+" : "–";
        shadeBtn.setAttribute("aria-expanded", String(!shaded));
      });
      minBtn?.addEventListener("click", () => minimizeWindow(win));
      maxBtn?.addEventListener("click", () => {
        const title = win.querySelector(".win-heading")?.textContent || "3x3090 AI Lab";
        const desc = win.querySelector(".win-desc")?.textContent || "Воспроизводимые команды проверки и запуска модулей репозитория.";
        openModal(
          title,
          desc,
          "git clone https://github.com/sayomiyori/3x3090-ai-lab.git\ncd 3x3090-ai-lab && python -m unittest discover -s local-llm/gpu-manager -v",
          "https://github.com/sayomiyori/3x3090-ai-lab"
        );
      });
    });

    document.getElementById("modal-close")?.addEventListener("click", closeModal);
    document.getElementById("modal-backdrop")?.addEventListener("click", e => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });
    const copyBtn = document.getElementById("modal-copy");
    copyBtn?.addEventListener("click", () => {
      const dict = I18N[state.lang] || I18N.en;
      const txt = document.getElementById("modal-cmd")?.textContent || "";
      navigator.clipboard?.writeText(txt);
      copyBtn.textContent = dict.copiedBtn;
      setTimeout(() => { copyBtn.textContent = dict.copyBtn; }, 1300);
    });

    document.querySelectorAll("[data-metric]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.metric = btn.dataset.metric;
        document.querySelectorAll("[data-metric]").forEach(b => b.classList.toggle("active", b === btn));
        renderFlashChart();
      });
    });
    document.querySelectorAll("[data-ctx]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.ctxFilter = btn.dataset.ctx;
        document.querySelectorAll("[data-ctx]").forEach(b => b.classList.toggle("active", b === btn));
        renderFlashChart();
      });
    });
    document.querySelectorAll("[data-mtp]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mtpMode = btn.dataset.mtp;
        document.querySelectorAll("[data-mtp]").forEach(b => b.classList.toggle("active", b === btn));
        renderMtpChart();
      });
    });
    document.querySelectorAll("[data-rag]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.ragSuite = btn.dataset.rag;
        document.querySelectorAll("[data-rag]").forEach(b => b.classList.toggle("active", b === btn));
        renderRagChart();
      });
    });
    document.querySelectorAll("[data-gpumode]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.gpuMode = btn.dataset.gpumode;
        document.querySelectorAll("[data-gpumode]").forEach(b => b.classList.toggle("active", b === btn));
        renderTopology();
      });
    });

    document.querySelectorAll("[data-gcat]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.glossaryCat = btn.dataset.gcat;
        document.querySelectorAll("[data-gcat]").forEach(b => b.classList.toggle("active", b === btn));
        renderGlossary();
      });
    });
    document.getElementById("glossary-search")?.addEventListener("input", e => {
      state.glossaryQuery = e.target.value;
      renderGlossary();
    });

    document.querySelectorAll(".acc-trigger").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".acc-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    document.querySelectorAll("[data-kpi-jump]").forEach(cell => {
      cell.addEventListener("click", () => {
        const id = cell.dataset.kpiJump;
        restoreWindow(id, false);
        scrollToSection(id);
      });
    });

    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.classList.add("in-view");
          io.unobserve(ent.target);
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));

    renderFlashChart();
    renderMtpChart();
    renderRagChart();
    applyLang(false);
    animateCounters();
  });
})();
