(() => {
  const I18N = {
    en: {
      actTag: "ACT: I // 3× RTX 3090 TELEMETRY ARCHIVE",
      utilAtmo: "atmosphere",
      menuBtn: "MENU",
      navMain: "MAIN",
      navBench: "BENCH",
      navTopo: "3-GPU",
      navGlossary: "DECODER",
      navModules: "MODULES",
      navFaq: "FAQ",
      heroMetaLeft: "SYS.HOST // EPYC 7543 · 503 GiB RAM · SUPERMICRO H12SSL-I · UBUNTU 24.04",
      heroMetaRight: "STATUS // 62/62 TESTS OK · 6/6 P2P VERIFIED",
      heroHeadline: "Self-Hosted 3× RTX 3090 AI Cluster & Engineering Chronicle",
      heroLead: "A complete hardware-verified blueprint for running production local LLMs, coding agents, ERP/1C MCP tools, and hybrid Qdrant RAG on three consumer 24 GiB GPUs — unlocking 6-direction PCIe P2P without NVLink (24.71 GB/s NCCL), 80.72 tok/s tensor parallelism, and 83.9 tok/s built-in MTP speculative decoding.",
      ctaRepo: "[ REPOSITORY ]",
      ctaGlossary: "[ NEW HERE? START DECODER ]",
      ctaDocs: "[ DOCS INDEX ]",
      ctaRestoreAll: "[ RESTORE WINDOWS ]",
      win01: "01 // 3× RTX 3090 — QWEN3.8 FLASH NEXT (93.67 GB MOE)",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VFIO Q35 VM · 32 GiB ReBAR · Click any bar for CLI recipe",
      win02: "02 // 1× RTX 3090 — QWEN3.8-27B BUILT-IN MTP & 128K UNLOCK",
      win03: "03 // PCIE P2P ALLREDUCE (NO NVLINK) & HYBRID QDRANT RAG",
      win04: "04 // DYNAMIC 3-GPU CLUSTER TOPOLOGY SWITCHER",
      win05: "05 // DECODER — EVERY TERM EXPLAINED FROM SCRATCH",
      win05Desc: "Plain-language explanations for newcomers without losing real engineering depth. Click any card for the full breakdown.",
      win06: "06 // VISION — REPOSITORY MODULES & ARCHITECTURE",
      win07: "07 // CHRONICLE — SIX STAGES OF SERVER EVOLUTION",
      win08: "08 // TRANSMIT — TECHNICAL FAQ & PRACTICAL EXAMPLES",
      modeProd: "MODE A // PRODUCTION SPLIT",
      modeNccl: "MODE B // 3-GPU VFIO NCCL",
      busProd: "HOST UBUNTU 24.04 · DRIVER 580.178.04 · 3 ISOLATED SERVICES PINNED BY GPU UUID",
      busNccl: "VFIO Q35 GUEST · AIKITORIA 610.57.04 · 6/6 PCIE P2P · NCCL 24.71 GB/S (7.9× SHM)",
      searchPlaceholder: "Filter: P2P, MTP, VRAM, RAG, MCP...",
      drw1: "3× 3090 NCCL & 27B MTP Benchmarks",
      drw2: "Interactive 3-GPU VFIO Switcher",
      drw3: "Plain-Language AI & GPU Decoder",
      drw4: "Neutral API Examples & Technical FAQ",
    },
    ru: {
      actTag: "ACT: I // АРХИВ ТЕЛЕМЕТРИИ 3× RTX 3090",
      utilAtmo: "палитра",
      menuBtn: "МЕНЮ",
      navMain: "ГЛАВНАЯ",
      navBench: "ЗАМЕРЫ",
      navTopo: "3-GPU",
      navGlossary: "СЛОВАРЬ",
      navModules: "МОДУЛИ",
      navFaq: "FAQ",
      heroMetaLeft: "SYS.HOST // EPYC 7543 · 503 ГиБ ОЗУ · SUPERMICRO H12SSL-I · UBUNTU 24.04",
      heroMetaRight: "СТАТУС // 62/62 ТЕСТОВ OK · 6/6 P2P ПРОВЕРЕНО",
      heroHeadline: "Локальный ИИ-кластер на 3× RTX 3090 и инженерная хроника",
      heroLead: "Проверенный на реальном железе маршрут сборки локального AI-сервера для кода, API-агентов, интеграции с ERP/1С по MCP и гибридного поиска Qdrant RAG на трёх картах по 24 ГиБ: прямой обмен PCIe P2P без NVLink (24,71 ГБ/с NCCL), 80,72 ток/с в тензорном режиме и 83,9 ток/с за счёт встроенного MTP.",
      ctaRepo: "[ РЕПОЗИТОРИЙ ]",
      ctaGlossary: "[ НОВИЧОК? ОТКРЫТЬ ГИД ]",
      ctaDocs: "[ ДОКУМЕНТАЦИЯ ]",
      ctaRestoreAll: "[ ВЕРНУТЬ ОКНА ]",
      win01: "01 // 3× RTX 3090 — QWEN3.8 FLASH NEXT (93,67 ГБ MOE)",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VFIO Q35 VM · 32 ГиБ ReBAR · Нажмите на строку для CLI-команды",
      win02: "02 // 1× RTX 3090 — QWEN3.8-27B ВСТРОЕННЫЙ MTP И 128K UNLOCK",
      win03: "03 // PCIE P2P ALLREDUCE (БЕЗ NVLINK) И ГИБРИДНЫЙ RAG QDRANT",
      win04: "04 // ЖИВОЙ ПЕРЕКЛЮЧАТЕЛЬ РЕЖИМОВ ТРЁХ ВИДЕОКАРТ",
      win05: "05 // ДЕКОДЕР ТЕРМИНОВ — ПРОСТЫМИ СЛОВАМИ БЕЗ ПОТЕРИ ГЛУБИНЫ",
      win05Desc: "Что означает каждое сокращение, зачем оно нужно и почему выбрано именно это инженерное решение — нажмите на любую карточку.",
      win06: "06 // МОДУЛИ — НАВИГАЦИЯ ПО КОДУ РЕПОЗИТОРИЯ",
      win07: "07 // ХРОНИКА — 6 ЭТАПОВ СБОРКИ И ОПТИМИЗАЦИИ СЕРВЕРА",
      win08: "08 // ПРАКТИКА — FAQ И УНИВЕРСАЛЬНЫЕ ПРИМЕРЫ ЗАПРОСОВ",
      modeProd: "РЕЖИМ A // 3 НЕЗАВИСИМЫХ СЕРВИСА",
      modeNccl: "РЕЖИМ B // 3-GPU VFIO NCCL",
      busProd: "ХОСТ UBUNTU 24.04 · ДРАЙВЕР 580.178.04 · 3 СЕРВИСА ИЗОЛИРОВАНЫ ПО GPU UUID",
      busNccl: "ГОСТЬ VFIO Q35 · AIKITORIA 610.57.04 · 6/6 PCIE P2P · NCCL 24,71 ГБ/С (7,9× К SHM)",
      searchPlaceholder: "Поиск: P2P, MTP, VRAM, RAG, MCP...",
      drw1: "Замеры 3× 3090 NCCL и 27B MTP",
      drw2: "Переключатель 3-GPU VFIO",
      drw3: "Декодер терминов с нуля",
      drw4: "Примеры API и технические вопросы",
    },
    zh: {
      actTag: "ACT: I // 3× RTX 3090 硬件实测档案",
      utilAtmo: "色调",
      menuBtn: "菜单",
      navMain: "主页",
      navBench: "基准",
      navTopo: "三卡拓扑",
      navGlossary: "术语百科",
      navModules: "模块",
      navFaq: "问答",
      heroMetaLeft: "SYS.HOST // EPYC 7543 · 503 GiB 内存 · SUPERMICRO H12SSL-I · UBUNTU 24.04",
      heroMetaRight: "状态 // 62/62 测试通过 · 6/6 P2P 已验证",
      heroHeadline: "自托管三卡 RTX 3090 本地 AI 集群工程实录",
      heroLead: "在三张 24 GiB 消费级显卡上构建生产级本地大模型、代码智能体、ERP/1C MCP 工具与 Qdrant 混合检索的完整实测指南：无需 NVLink 解锁六向 PCIe P2P（24.71 GB/s NCCL）、80.72 tok/s 张量并行与 83.9 tok/s 内置 MTP 推测解码。",
      ctaRepo: "[ GITHUB 仓库 ]",
      ctaGlossary: "[ 新手术语指南 ]",
      ctaDocs: "[ 文档索引 ]",
      ctaRestoreAll: "[ 恢复全部窗口 ]",
      win01: "01 // 3× RTX 3090 — QWEN3.8 FLASH NEXT (93.67 GB MOE)",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VFIO Q35 虚拟机 · 32 GiB ReBAR · 点击条目查看启动命令",
      win02: "02 // 单卡 RTX 3090 — QWEN3.8-27B 内置 MTP 与 128K 解锁",
      win03: "03 // PCIE P2P ALLREDUCE 带宽与 QDRANT 混合检索",
      win04: "04 // 三卡 RTX 3090 动态集群模式切换器",
      win05: "05 // 零基础术语解码器 — 通俗解释与底层权衡",
      win05Desc: "用最直白的比喻讲清每个缩写是什么、解决什么问题、为什么不选别的方案。",
      win06: "06 // 核心代码模块导航",
      win07: "07 // 服务器六阶段演进路线",
      win08: "08 // 技术问答与通用开发示例",
      modeProd: "模式 A // 生产三卡独立分工",
      modeNccl: "模式 B // 三卡 VFIO NCCL 聚合",
      busProd: "UBUNTU 宿主机 · 驱动 580.178.04 · 按 GPU UUID 隔离三项服务",
      busNccl: "VFIO Q35 虚拟机 · AIKITORIA 610.57.04 · 6/6 PCIE P2P · NCCL 24.71 GB/S (7.9×)",
      searchPlaceholder: "搜索术语 (如 P2P, MTP, VRAM, RAG, MCP, VFIO)...",
    },
    es: {
      actTag: "ACT: I // ARCHIVO DE TELEMETRÍA 3× RTX 3090",
      utilAtmo: "atmósfera",
      menuBtn: "MENÚ",
      navMain: "INICIO",
      navBench: "BENCH",
      navTopo: "3-GPU",
      navGlossary: "GLOSARIO",
      navModules: "MÓDULOS",
      navFaq: "FAQ",
      heroMetaLeft: "SYS.HOST // EPYC 7543 · 503 GiB RAM · SUPERMICRO H12SSL-I · UBUNTU 24.04",
      heroMetaRight: "ESTADO // 62/62 TESTS OK · 6/6 P2P VERIFICADO",
      heroHeadline: "Clúster IA Local 3× RTX 3090 y Crónica de Ingeniería",
      heroLead: "Guía verificada en hardware real para ejecutar LLMs locales, agentes de código, servidor MCP ERP/1C y RAG híbrido Qdrant en tres GPUs de 24 GiB: PCIe P2P en 6 direcciones sin NVLink (24,71 GB/s NCCL), 80,72 tok/s con paralelismo de tensores y 83,9 tok/s con MTP integrado.",
      ctaRepo: "[ REPOSITORIO ]",
      ctaGlossary: "[ GUÍA DESDE CERO ]",
      ctaDocs: "[ DOCUMENTACIÓN ]",
      ctaRestoreAll: "[ RESTAURAR VENTANAS ]",
      win01: "01 // 3× RTX 3090 — QWEN3.8 FLASH NEXT (93,67 GB MOE)",
      win01Desc: "llama.cpp b12375 · UD-IQ4_XS · VM VFIO Q35 · 32 GiB ReBAR · Clic en cualquier barra",
      win02: "02 // 1× RTX 3090 — QWEN3.8-27B MTP INTEGRADO Y 128K UNLOCK",
      win03: "03 // PCIE P2P ALLREDUCE Y RAG HÍBRIDO QDRANT",
      win04: "04 // CONMUTADOR DINÁMICO DE TOPOLOGÍA 3-GPU",
      win05: "05 // DECODIFICADOR DE TÉRMINOS — EXPLICADO DESDE CERO",
      win05Desc: "Cada sigla explicada de forma sencilla sin perder rigor técnico. Haz clic en cualquier tarjeta.",
      win06: "06 // MÓDULOS DEL REPOSITORIO",
      win07: "07 // CRÓNICA DE SEIS ETAPAS DEL SERVIDOR",
      win08: "08 // PREGUNTAS TÉCNICAS Y EJEMPLOS UNIVERSALES",
      modeProd: "MODO A // PRODUCCIÓN DIVIDIDA",
      modeNccl: "MODO B // 3-GPU VFIO NCCL",
      busProd: "HOST UBUNTU 24.04 · DRIVER 580.178.04 · 3 SERVICIOS AISLADOS POR UUID",
      busNccl: "VM VFIO Q35 · AIKITORIA 610.57.04 · 6/6 PCIE P2P · NCCL 24,71 GB/S (7,9× SHM)",
      searchPlaceholder: "Filtrar términos (ej. P2P, MTP, VRAM, RAG, MCP, VFIO)...",
    }
  };

  // Verified Benchmark Data
  const FLASH_DATA = [
    {
      ctx: "16K",
      tokens: "16,128 in",
      ubatch: "2048",
      gain: "+21.5% VS LAYER",
      cmd: "GGML_CUDA_P2P=1 GGML_CUDA_ALLREDUCE=nccl NCCL_P2P_LEVEL=SYS ./llama-server -m Qwen3.8-Flash-Next.gguf --split-mode tensor --tensor-split 1,1,1 -c 16384 -b 2048 -ub 2048 -fa on",
      bars: [
        { name: "Layer Split (No P2P)", decode: 66.46, ttft: 5.55, vram: 22524, color: "#4c5b73", kv: "q8_0 / q8_0" },
        { name: "Tensor + P2P (Butterfly)", decode: 61.61, ttft: 6.84, vram: 23144, color: "#e8a8c8", kv: "f16 / f16" },
        { name: "Tensor + P2P + NCCL", decode: 80.72, ttft: 5.02, vram: 23144, color: "#00e5ff", kv: "f16 / f16" },
      ]
    },
    {
      ctx: "64K",
      tokens: "65,280 in",
      ubatch: "1536",
      gain: "+55.9% VS LAYER",
      cmd: "GGML_CUDA_P2P=1 GGML_CUDA_ALLREDUCE=nccl NCCL_P2P_LEVEL=SYS ./llama-server -m Qwen3.8-Flash-Next.gguf --split-mode tensor --tensor-split 1,1,1 -c 65536 -b 2048 -ub 1536 -fa on",
      bars: [
        { name: "Layer Split (No P2P)", decode: 48.29, ttft: 22.32, vram: 23034, color: "#4c5b73", kv: "q8_0 / q8_0" },
        { name: "Tensor + P2P (Butterfly)", decode: 58.49, ttft: 27.86, vram: 24018, color: "#e8a8c8", kv: "f16 / f16" },
        { name: "Tensor + P2P + NCCL", decode: 75.30, ttft: 23.16, vram: 24018, color: "#00e5ff", kv: "f16 / f16" },
      ]
    },
    {
      ctx: "128K",
      tokens: "130,816 in",
      ubatch: "256",
      gain: "+95.9% VS LAYER",
      cmd: "GGML_CUDA_P2P=1 GGML_CUDA_ALLREDUCE=nccl NCCL_P2P_LEVEL=SYS ./llama-server -m Qwen3.8-Flash-Next.gguf --split-mode tensor --tensor-split 1,1,1 -c 131072 -b 2048 -ub 256 -fa on",
      bars: [
        { name: "Layer Split (No P2P)", decode: 35.87, ttft: 53.27, vram: 23252, color: "#4c5b73", kv: "q8_0 / q8_0" },
        { name: "Tensor + P2P (Butterfly)", decode: 55.29, ttft: 93.12, vram: 23870, color: "#e8a8c8", kv: "f16 / f16" },
        { name: "Tensor + P2P + NCCL", decode: 70.26, ttft: 79.99, vram: 24034, color: "#00e5ff", kv: "f16 / f16" },
      ]
    }
  ];

  const MTP_DATA = {
    n3: {
      label: "MTP n=3 (Selected · 21.8 GiB VRAM · ~2.2 GiB headroom)",
      rows: [
        { name: "JSON Tool Call", base: 38.3, val: 83.9, gain: "+119%", color: "#00e5ff" },
        { name: "Short Code (~220 tok)", base: 38.5, val: 70.2, gain: "+82%", color: "#38d6e8" },
        { name: "33K Code Repository", base: 32.3, val: 64.8, gain: "+101%", color: "#e8a8c8" },
        { name: "62K Code Repository", base: 28.5, val: 52.3, gain: "+84%", color: "#d49b35" },
      ]
    },
    n2: {
      label: "MTP n=2 (21.6 GiB VRAM · 0.66 draft acceptance)",
      rows: [
        { name: "JSON Tool Call", base: 38.3, val: 72.6, gain: "+90%", color: "#00e5ff" },
        { name: "Short Code (~220 tok)", base: 38.5, val: 65.1, gain: "+69%", color: "#38d6e8" },
        { name: "33K Code Repository", base: 32.3, val: 56.7, gain: "+76%", color: "#e8a8c8" },
        { name: "62K Code Repository", base: 28.5, val: 49.4, gain: "+73%", color: "#d49b35" },
      ]
    },
    n1: {
      label: "MTP n=1 (Single speculative draft token)",
      rows: [
        { name: "JSON Tool Call", base: 38.3, val: 60.9, gain: "+59%", color: "#00e5ff" },
        { name: "Short Code (~220 tok)", base: 38.5, val: 55.7, gain: "+45%", color: "#38d6e8" },
        { name: "33K Code Repository", base: 32.3, val: 47.7, gain: "+48%", color: "#e8a8c8" },
        { name: "62K Code Repository", base: 28.5, val: 41.1, gain: "+44%", color: "#d49b35" },
      ]
    },
    "128k": {
      label: "128K Context + Zagitta gpu-unlock (K q8_0 / V q4_0 · 23.5 GiB)",
      rows: [
        { name: "101K Cold Input Decode", base: 21.6, val: 53.0, gain: "+145%", color: "#e8a8c8" },
        { name: "101K Warm Prefix Cache", base: 21.8, val: 63.5, gain: "+191%", color: "#00e5ff" },
        { name: "15.8K Cold Input Decode", base: 35.0, val: 83.0, gain: "+137%", color: "#38d6e8" },
        { name: "15.8K Warm Prefix Cache", base: 35.0, val: 97.2, gain: "+178%", color: "#00e5ff" },
      ]
    }
  };

  const RAG_DATA = {
    internal: [
      { name: "BM25 (Lexical Stem)", top1: 18, top3: 21, total: 22, p95: "0.37 ms", color: "#4c5b73" },
      { name: "MiniLM (Dense Vector)", top1: 14, top3: 21, total: 22, p95: "11.74 ms", color: "#38d6e8" },
      { name: "Hybrid RRF (Selected)", top1: 20, top3: 22, total: 22, p95: "11.61 ms", color: "#e8a8c8" },
    ],
    open: [
      { name: "BM25 (Lexical Stem)", top1: 15, top3: 17, total: 21, p95: "0.59 ms", color: "#4c5b73" },
      { name: "MiniLM (Dense Vector)", top1: 14, top3: 18, total: 21, p95: "11.22 ms", color: "#38d6e8" },
      { name: "Hybrid RRF (Selected)", top1: 17, top3: 20, total: 21, p95: "17.98 ms", color: "#e8a8c8" },
    ]
  };

  // Beginner-Friendly + Deep Engineering Glossary (Bilingual RU / EN)
  const GLOSSARY = [
    {
      cat: "llm",
      code: "VRAM vs RAM",
      title: { en: "VRAM (Video Memory) vs System RAM", ru: "VRAM (видеопамять) против обычной ОЗУ" },
      simple: {
        en: "Think of the GPU chip as a chef who chops 20× faster than a regular CPU. VRAM (24 GiB per RTX 3090) is the cutting board right under the chef's hands, while system RAM (503 GiB) is a pantry down the hallway.",
        ru: "Представь, что чип видеокарты — это шеф-повар, который режет в 20 раз быстрее обычного процессора. VRAM (24 ГиБ на каждой RTX 3090) — это стол прямо перед его руками, а обычная ОЗУ (503 ГиБ) — кладовка в конце коридора."
      },
      why: {
        en: "To generate every single word, the LLM must read almost all its weights. An RTX 3090 reads VRAM at ~936 GB/s vs ~100–150 GB/s from DDR4 RAM. Three 3090s give 72 GiB of ultra-fast VRAM.",
        ru: "Чтобы родить КАЖДОЕ следующее слово, нейросеть обязана прочитать почти все свои веса целиком. У RTX 3090 скорость чтения VRAM — ~936 ГБ/с против ~100–150 ГБ/с у DDR4. Три карты дают 72 ГиБ быстрой памяти."
      },
      whyNot: {
        en: "Why not run everything in 503 GiB RAM? It works, but drops speed 5–10×. Instead, we keep active MoE experts in 72 GiB VRAM and park only the static 26.8 GiB embedding lookup table in RAM (lifting decode from 46.5 → 72.0 tok/s).",
        ru: "Почему не крутить модель целиком в 503 ГиБ ОЗУ? Она запустится, но будет отвечать в 5–10 раз медленнее. Поэтому рабочие эксперты модели лежат в 72 ГиБ VRAM, а в ОЗУ вынесена только редкая таблица словаря на 26,8 ГиБ (скорость выросла с 46,5 до 72,0 ток/с)."
      }
    },
    {
      cat: "llm",
      code: "GGUF & QUANT",
      title: { en: "GGUF & Quantization (Q5_K, IQ4_XS, AWQ)", ru: "GGUF и квантование (Q5_K, IQ4_XS, AWQ)" },
      simple: {
        en: "Like saving a 50 MB RAW photo as a crisp 8 MB WebP: visually nearly identical, but fits on your card and loads way faster.",
        ru: "Как сохранить тяжёлое RAW-фото на 50 МБ в чёткий формат без видимой потери деталей: весит в 3–4 раза меньше, помещается на видеокарту и читается в разы быстрее."
      },
      why: {
        en: "Original 16-bit weights of a 27B model take ~54 GB — impossible for one 24 GB card. Q5_K compresses it to 19.5 GB so the model + 64K–128K memory fit on a single RTX 3090.",
        ru: "В исходном 16-битном виде модель 27B весит ~54 ГБ — на одну карту 24 ГБ она просто не влезет. Сжатие Q5_K уменьшает её до 19,5 ГБ, оставляя место под длинный диалог на одной RTX 3090."
      },
      whyNot: {
        en: "Why not compress down to 2-bit? Too much rounding breaks code syntax and exact SKU numbers. Q5_K / AWQ 4-bit hit the sweet spot: near-lossless logic at ~3× smaller footprint.",
        ru: "Почему не сжать ещё сильнее, до 2 бит? Начнёт «плыть» логика в коде и точных числах. 4–5 бит (AWQ, Q5_K, UD-IQ4_XS) — золотая середина: точность почти как у оригинала, а скорость выше в разы."
      }
    },
    {
      cat: "llm",
      code: "TTFT / PREFILL / DECODE",
      title: { en: "Prefill, TTFT & Decode (tok/s)", ru: "Prefill, TTFT и Decode (ток/с)" },
      simple: {
        en: "Prefill is the AI silently speed-reading your entire document. TTFT (Time To First Token) is how many seconds you wait before the first letter appears. Decode (tok/s) is how fast it types out the answer.",
        ru: "Prefill — нейросеть молча «проглатывает» глазами твой длинный вопрос. TTFT — сколько секунд ты ждёшь до появления первой буквы ответа. Decode (ток/с) — с какой скоростью бегут строчки ответа на экране."
      },
      why: {
        en: "Human reading speed is ~5–8 tok/s, while coding agents pasting files want 60–85+ tok/s and sub-second TTFT on follow-ups.",
        ru: "Человек читает ~5–8 ток/с, но когда нейросеть пишет большой файл кода или вызывает цепочку инструментов, разница между 25 и 83 ток/с — это разница между ожиданием и мгновенным откликом."
      },
      whyNot: {
        en: "Why track both TTFT and Decode separately? Because a tweak like Tensor Parallelism boosts 128K Decode +96% (35.9 → 70.3 tok/s) while making cold TTFT longer (52 s → 80 s). Measuring only one hides the trade-off.",
        ru: "Почему нельзя мерить одну среднюю цифру? Потому что настройка вроде тензорного режима ускоряет генерацию на +96%, но удлиняет холодный старт TTFT. Честный инженер всегда смотрит оба числа."
      }
    },
    {
      cat: "llm",
      code: "MTP (DRAFT-MTP)",
      title: { en: "MTP — Built-In Speculative Decoding", ru: "MTP — встроенное спекулятивное угадывание" },
      simple: {
        en: "Like smart autocomplete: a tiny built-in 'assistant head' guesses the next 3 words at once, and the big model verifies all 3 in one single glance instead of 3 slow trips to memory.",
        ru: "Представь умный Т9 внутри самой модели: лёгкая «голова-черновик» накидывает сразу 3 следующих слова, а большая модель проверяет их за ОДИН поход в память вместо трёх отдельных шагов."
      },
      why: {
        en: "Reading 19.5 GB of weights per word caps a single RTX 3090 at ~38.5 tok/s physically. Enabling `--spec-type draft-mtp --spec-draft-n-max 3` jumps to 70.2 tok/s on code and 83.9 tok/s on JSON (+119%)!",
        ru: "Физика памяти RTX 3090 ограничивает 27B потолком ~38,5 ток/с. Включение уже вшитой в GGUF головы MTP (`n=3`) без потери качества разгоняет ту же карту до 70,2 ток/с на коде и 83,9 ток/с на JSON (+119%)!"
      },
      whyNot: {
        en: "Why not run a separate 1B draft model? Usually you have to download and manage two models in VRAM. Qwen3.5/3.8 already ships `blk.64.nextn.*` inside the same GGUF — zero extra downloads.",
        ru: "Почему не ставили отдельную маленькую модель-черновик? Обычно приходится держать в памяти две разные модели. В Qwen3.8 голова MTP уже лежала внутри того же файла весов — мы просто включили её флагом."
      }
    },
    {
      cat: "llm",
      code: "KV & PREFIX CACHE",
      title: { en: "KV Cache & Prefix Caching", ru: "KV-кеш и кеш префикса (Prefix Cache)" },
      simple: {
        en: "Instead of re-reading a 300-page codebase from page 1 on every follow-up question, the AI saves bookmarks of its thoughts in VRAM.",
        ru: "Чтобы при каждом уточняющем вопросе не перечитывать с первой страницы весь 300-страничный проект кода, нейросеть сохраняет «конспект прочитанного» прямо в видеопамяти."
      },
      why: {
        en: "On 101,000 tokens (~250 pages of code), cold reading takes 121.8 s. With Prefix Cache, the next question starts answering in 0.56–0.76 s!",
        ru: "Первое чтение 101 тысячи токенов (~250 страниц кода) занимает 121,8 с. Но благодаря Prefix Cache следующий вопрос по этому же коду получает ответ уже через 0,56–0,76 секунды!"
      },
      whyNot: {
        en: "Why quantize V-cache to `q4_0` at 128K? Uncompressed 128K KV cache overflows 24 GiB VRAM. Compressing K to `q8_0` and V to `q4_0` fits 128K + MTP on one 3090 with 1 GiB safety margin.",
        ru: "Зачем сжимали V-кеш до `q4_0` на окне 128K? Несжатый блокнот такой длины просто взрывает 24 ГиБ памяти (OOM). Сжатие кеша позволило уместить окно 128K + ускоритель MTP на одной карте."
      }
    },
    {
      cat: "hw",
      code: "PCIE P2P & REBAR",
      title: { en: "PCIe P2P (Peer-to-Peer) & 32 GiB ReBAR", ru: "PCIe P2P и окно ReBAR 32 ГиБ (без NVLink)" },
      simple: {
        en: "Normally GPUs pass notes through a slow middleman (CPU RAM). PCIe P2P lets GPU 0 write straight into GPU 1 & GPU 2's memory across the motherboard highway. ReBAR opens the 'mailbox slot' from tiny 256 MB to the full 32 GB.",
        ru: "Обычно видеокарты передают данные друг другу через посредника — оперативную память процессора (медленно). PCIe P2P позволяет карте писать напрямую в память соседки. А ReBAR расширяет «окошко приёма» с крошечных 256 МБ до полных 32 ГБ."
      },
      why: {
        en: "Physical NVLink bridges on RTX 3090 can only connect 2 cards — never 3! Unlocking PCIe P2P across all 3 cards boosted collective bandwidth 7.9× (3.14 → 24.71 GB/s).",
        ru: "Физический мостик NVLink у RTX 3090 умеет соединять только ДВЕ карты, три им не связать физически! Прямой обмен по шине PCIe P2P ускорил синхронизацию трёх карт в 7,9 раза (с 3,14 до 24,71 ГБ/с)."
      },
      whyNot: {
        en: "Why flash VBIOS `AS15 → AS41` on one ASUS card? That card's early 2020 factory firmware locked its mailbox (BAR1) at 256 MiB, causing 4 of 6 P2P directions to fail until updated to official ReBAR firmware.",
        ru: "Зачем прошивали VBIOS `AS15 → AS41` на одной карте ASUS? Старая заводская прошивка 2020 года жёстко зажимала окно BAR1 на 256 МиБ, из-за чего 4 из 6 каналов прямого обмена падали с ошибкой."
      }
    },
    {
      cat: "hw",
      code: "TENSOR + NCCL",
      title: { en: "Layer Split vs Tensor Parallelism + NCCL", ru: "Послойный режим против Тензорного + NCCL" },
      simple: {
        en: "Layer Split = an assembly line where Worker 1 works while Workers 2 & 3 sit idle waiting. Tensor Parallel + NCCL = all 3 workers saw the same beam simultaneously and sync results instantly.",
        ru: "Послойно (Layer Split) — конвейер: пока 1-я карта считает, 2-я и 3-я сидят и ждут очереди. Тензорно + NCCL — все три карты наваливаются на КАЖДЫЙ слой одновременно и мгновенно сверяют итог."
      },
      why: {
        en: "At 128K context, Layer Split crawls at 35.87 tok/s. Compiling `llama.cpp` with NVIDIA NCCL 2.27 + PCIe P2P nearly doubles throughput to 70.26 tok/s (+95.9%) and hits 80.72 tok/s at 16K!",
        ru: "На длинном контексте 128K послойный режим падает до 35,87 ток/с. Сборка `llama.cpp` с библиотекой коллективного обмена NVIDIA NCCL 2.27 почти удваивает скорость — до 70,26 ток/с (+95,9%) и 80,72 ток/с на 16K!"
      },
      whyNot: {
        en: "Why didn't Tensor Parallel win without P2P + NCCL? Because syncing 3 GPUs hundreds of times per token over slow shared RAM stalls the cards. Tensor Parallel shines ONLY once fast P2P + NCCL are active.",
        ru: "Почему тензорный режим тормозит на обычных настройках? Потому что три карты сотни раз за секунду сверяют числа. Без быстрого P2P и NCCL они тратят всё время на пересылку, а с ними — улетают вперёд."
      }
    },
    {
      cat: "hw",
      code: "VFIO / Q35 VM",
      title: { en: "QEMU/KVM + VFIO Q35 Passthrough VM", ru: "Виртуальная машина QEMU/KVM + VFIO Q35" },
      simple: {
        en: "A clean, isolated virtual room inside the Linux server where we hand over all 3 physical GPUs directly when we need maximum 3-GPU P2P speed, then hand them back when done.",
        ru: "Изолированная «чистая комната» внутри сервера, куда мы по кнопке временно передаём все три физические видеокарты для рекордов скорости с P2P, а после задачи за 30 секунд возвращаем их обычным сервисам."
      },
      why: {
        en: "On bare-metal EPYC + Linux IOMMU + stock driver `580.178`, NVIDIA blocks P2P (`CNS`). Inside a Q35/VFIO guest with clean virtual PCIe root ports and open module `610.57` (aikitoria), all 6 P2P links work with 0 bit errors.",
        ru: "На «голом железе» EPYC со штатным драйвером `580.178` проверка P2P заблокирована. А внутри виртуальной машины Q35/VFIO с чистой топологией портов и патчем открытого модуля `610.57` все 6 направлений работают без единой ошибки данных."
      },
      whyNot: {
        en: "Why not patch the bare-metal host kernel permanently? Keeping the host on stock LTS drivers protects 24/7 stability; isolating the custom P2P driver inside VFIO gives zero risk to the main OS.",
        ru: "Почему не ломать драйвер прямо на основной ОС сервера? Основной хост остаётся на 100% штатном стабильном драйвере Ubuntu, а экспериментальный P2P-стек живёт в изолированном гостевом образе без риска уронить сервер."
      }
    },
    {
      cat: "rag",
      code: "vLLM vs llama.cpp",
      title: { en: "vLLM vs llama.cpp — Why Use Both?", ru: "vLLM против llama.cpp — зачем нужны оба?" },
      simple: {
        en: "`vLLM` is an airport shuttle built to serve many concurrent API requests smoothly. `llama.cpp` is a Formula-1 car tuned in C++/CUDA to squeeze maximum tokens/s and GGUF tricks out of consumer GPUs.",
        ru: "`vLLM` — это скоростной поезд для потока одновременных запросов от десятков клиентов API. А `llama.cpp` — болид C++/CUDA, выжимающий максимум из сжатых GGUF-моделей, гибрида GPU+RAM и встроенного MTP."
      },
      why: {
        en: "GPU 0 runs `vLLM` (Qwen3-14B-AWQ) for concurrent catalog/API queries (~139 tok/s across 4 streams), while GPU 1 / 3-GPU mode runs `llama.cpp` for 27B coding & 93.7 GB MoE models.",
        ru: "На GPU 0 стоит `vLLM` (14B AWQ) для параллельных API-запросов (~139 ток/с в 4 потока), а на GPU 1 и в режиме 3×GPU работает `llama.cpp` для тяжёлого кодинга 27B и гиганта MoE 93,7 ГБ."
      },
      whyNot: {
        en: "Why not pick just one engine? vLLM doesn't run GGUF CPU+GPU tensor overrides or Qwen's GGUF draft-mtp head, while single-slot llama.cpp isn't aimed at high-concurrency batching.",
        ru: "Один движок не закрывает обе задачи идеально: `vLLM` не умеет гибко раскидывать тензоры GGUF между ОЗУ и VRAM, а `llama.cpp` лучше раскрывается на глубоком контексте одного разработчика."
      }
    },
    {
      cat: "rag",
      code: "MCP (1C / ERP)",
      title: { en: "MCP — Model Context Protocol (Safe DB/ERP Bridge)", ru: "MCP — безопасный мост ИИ к базе данных и 1С/ERP" },
      simple: {
        en: "A strict 'USB-C adapter with a security guard' between an AI model and your company database (PostgreSQL, REST, or 1C:Enterprise). The AI never gets raw DB credentials — only approved tools.",
        ru: "Универсальный «переходник с охранником» между нейросетью и живой базой компании (API, склад, ERP/1С). Нейросеть не получает пароль от базы — ей разрешено нажимать только строго проверенные кнопки-инструменты."
      },
      why: {
        en: "LLMs hallucinate if forced to guess live stock or prices. With MCP (`onec_query`, `onec_describe`), the model fetches real-time rows (`free = stock - reserve`) with timestamps.",
        ru: "Нейросеть нельзя просить «вспомнить» остаток товара или статус счёта из головы — она выдумает. Через MCP она за доли секунды читает реальную цифру (`остаток минус резерв`) на текущую минуту."
      },
      whyNot: {
        en: "Why not let the LLM write raw SQL/OData writes directly? Dangerous! Our MCP server defaults to `ONEC_MODE=readonly` (blocking POST/PATCH/DELETE before the network), supports `dryRun`, and writes a JSONL audit log.",
        ru: "Почему нельзя дать ИИ прямой полный доступ? Опасно! В нашем MCP-сервере по умолчанию включён жёсткий `readonly` на уровне кода, белые списки таблиц, предпросмотр `dryRun` и полный журнал аудита."
      }
    },
    {
      cat: "rag",
      code: "HYBRID RAG + RRF",
      title: { en: "Hybrid RAG (BM25 + MiniLM Embeddings + Qdrant RRF)", ru: "Гибридный RAG (BM25 + векторы MiniLM + Qdrant)" },
      simple: {
        en: "Combining two detectives: Detective 1 (`BM25`) hunts exact SKU codes and part numbers (`NVMe-990-PRO`); Detective 2 (`MiniLM`) understands human meaning even in slang. `RRF` merges their top picks.",
        ru: "Два сыщика работают в паре: первый (`BM25`) ищет точные артикулы и коды ошибок букву в букву, а второй (`MiniLM`) понимает человеческий смысл даже при перефразировании. Алгоритм `RRF` объединяет их лучшие находки."
      },
      why: {
        en: "Pure vector search misses exact model IDs (`14/22` Top-1), while pure keyword search fails on paraphrased questions. Combining both in Qdrant hit `20/22` Top-1 and `22/22` (100%) Top-3 in just 11.61 ms on CPU!",
        ru: "Чисто векторный поиск часто путает похожие артикулы (`14/22`), а словарный — пасует перед синонимами. Гибрид в Qdrant дал **22 из 22 (100%)** попаданий в тройку всего за **11,61 мс** даже на обычном процессоре без GPU!"
      },
      whyNot: {
        en: "Why not stuff all docs into a 128K prompt instead of RAG? Reading 100K tokens takes ~50–80 s; Hybrid RAG pulls the exact 3 paragraphs in 0.011 s so the LLM answers in under half a second.",
        ru: "Почему просто не закидывать все инструкции в огромное окно 128K при каждом вопросе? Чтение 100K занимает минуту, а гибридный RAG за 0,011 секунды достаёт нужный абзац, и клиент получает ответ мгновенно."
      }
    },
    {
      cat: "hw",
      code: "GPU-UNLOCK",
      title: { en: "Zagitta gpu-unlock & Power Headroom", ru: "Zagitta gpu-unlock и снятие лимитов драйвера" },
      simple: {
        en: "An early-boot Linux kernel module that unlocks hidden driver capabilities on consumer GeForce RTX 3090 cards before the standard NVIDIA module initializes.",
        ru: "Модуль ранней загрузки Linux (в `initramfs`), который снимает искусственные программные ограничения на потребительских RTX 3090 ещё до старта основного драйвера NVIDIA."
      },
      why: {
        en: "At 350 W power limit on identical 128K settings, `gpu-unlock` boosted heavy prefill speed by +6.9% (`781.4 → 835.6 tok/s`), cutting cold 101K wait time by 8.5 seconds.",
        ru: "При прочих равных на тяжёлом входе 101 тыс. токенов `gpu-unlock` ускорил фазу чтения промпта (prefill) на **+6,9%** (`781,4 → 835,6 ток/с`), сэкономив почти 9 секунд ожидания."
      },
      whyNot: {
        en: "Why keep an instant GRUB rollback? Kernel-level tweaks must always be reversible: removing `gpu_unlock.targets=all` in GRUB cleanly restores stock behavior in one reboot.",
        ru: "Любой низкоуровневый тюнинг должен откатываться за минуту: достаточно убрать один параметр в загрузчике GRUB, и сервер возвращается в полностью штатный режим."
      }
    }
  ];

  const MODULES = [
    {
      num: "01",
      code: "CONTROL PLANE",
      name: "ai-hub/",
      desc: "Unified local model board, autonomous coding agent (shell, files, skills, MCP), LAN gateway (:8775), and OpenAI traceproxy (:9090) appending live TTFT & tok/s telemetry to every chat reply.",
      cmd: "cd ai-hub && LAN_IP=192.0.2.10 DOMAIN=lab.example.invalid bash install.sh\npython3 ~/ailab/bin/lab-model.py list",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/ai-hub"
    },
    {
      num: "02",
      code: "3-GPU SWITCHER",
      name: "local-llm/gpu-manager/",
      desc: "Signed plan/apply orchestrator switching 3× RTX 3090 between Host Split Mode (14B + 27B + ComfyUI) and VFIO Q35 NCCL Mode with 6-direction owner_verify checks and automatic rollback.",
      cmd: "python3 -m unittest discover -s local-llm/gpu-manager -v",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/local-llm/gpu-manager"
    },
    {
      num: "03",
      code: "ERP / 1C BRIDGE",
      name: "onec-mcp/",
      desc: "12-tool Node.js 20+ MCP server over Standard OData & Windows COM bridge with RBAC (readonly/write/admin), object allowlists, dryRun previews, and JSONL audit logging.",
      cmd: "cd onec-mcp && npm test",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/onec-mcp"
    },
    {
      num: "04",
      code: "INVENTORY & API DEMO",
      name: "manager-demo/",
      desc: "Zero-GPU runnable catalog & storefront FastAPI demo: multi-warehouse stock minus reserve, variant clarification, bundle cart math, PII filtering, and 42 unit/security tests.",
      cmd: "python -m unittest discover -s manager-demo -p test_archive_catalog.py -v",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/manager-demo"
    },
    {
      num: "05",
      code: "HYBRID RAG",
      name: "knowledge-pilot/",
      desc: "Reproducible Qdrant in-memory + FastEmbed benchmark comparing lexical BM25, dense multilingual MiniLM embeddings, and Reciprocal Rank Fusion (22/22 Top-3 in 11.61 ms).",
      cmd: "python -X utf8 knowledge-pilot/retrieval.py --cache ./rag-cache benchmark",
      url: "https://github.com/sayomiyori/3x3090-ai-lab/tree/main/knowledge-pilot"
    },
    {
      num: "06",
      code: "DEV WORKSPACE & CLI",
      name: "openwebui-coding/ & tools/",
      desc: "Docker Compose for long-context coding in Open WebUI, live context-plaque token meter, Codex CLI session migrators, and layered HTTP/stream error diagnostics.",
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
    minimized: new Map(), // winId -> title
  };

  function fmtInline(str) {
    return str
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong style='color:var(--silver)'>$1</strong>");
  }
  function stripMd(str) {
    return str.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
  }

  // Word-by-word animated headline cascade
  function animateHeadline(el, text) {
    if (!el) return;
    const words = text.trim().split(/\s+/);
    el.innerHTML = words
      .map((w, i) => `<span class="word-anim" style="animation-delay:${i * 42}ms">${w}</span>`)
      .join(" ");
  }

  // Smooth numeric count-up for KPIs
  function animateCounters() {
    document.querySelectorAll("[data-count]").forEach(el => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "2", 10);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 900;
      const tick = now => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Modal Inspector Window
  function openModal(title, desc, cmd, url) {
    const backdrop = document.getElementById("modal-backdrop");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-desc").textContent = desc;
    const codeBox = document.getElementById("modal-cmd");
    codeBox.textContent = cmd || "# Verified hardware measurement — see documentation for full log";
    const linkEl = document.getElementById("modal-link");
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

  // Render 3x 3090 Flash Next Live Chart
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
          <span>${grp.ctx} Context <span style="color:var(--text-muted);font-weight:400;font-family:var(--font-mono)">(${grp.tokens} · ubatch ${grp.ubatch})</span></span>
          <span class="gain-tag">${grp.gain}</span>
        </div>
        ${grp.bars.map((b, bi) => {
          const val = b[state.metric];
          const pct = Math.min(100, (val / maxVal) * 100);
          const formatted = state.metric === "vram" ? val.toLocaleString() : val.toFixed(2);
          return `
            <div class="bench-row" data-gi="${gi}" data-bi="${bi}" tabindex="0" role="button" aria-label="${grp.ctx} ${b.name}: ${formatted}${unit}">
              <span class="b-label">${b.name}</span>
              <div class="b-track"><div class="b-fill" style="width:${pct.toFixed(1)}%;background:${b.color}"></div></div>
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
        document.getElementById("insp-title").textContent = `${grp.ctx} // ${bar.name}`;
        document.getElementById("insp-decode").textContent = `${bar.decode.toFixed(2)} tok/s`;
        document.getElementById("insp-ttft").textContent = `${bar.ttft.toFixed(2)} s`;
        document.getElementById("insp-vram").textContent = `${bar.vram.toLocaleString()} / 24,576 MiB`;
        document.getElementById("insp-kv").textContent = bar.kv;
        document.getElementById("insp-ubatch").textContent = grp.ubatch;
        box.classList.remove("updating");
      }, 90);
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
          `Verified 3-run median on 3× RTX 3090: Decode ${b.decode} tok/s, Cold TTFT ${b.ttft} s, Peak VRAM ${b.vram.toLocaleString()} MiB, KV Cache ${b.kv}.`,
          g.cmd,
          "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/benchmarks/three-3090-flash-next.md"
        );
      });
    });
  }

  // Render 27B MTP Chart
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
            <span class="gain-tag">${r.gain} (${r.base} → ${r.val} tok/s)</span>
          </div>
          <div class="b-track" style="height:16px">
            <div class="b-fill" style="width:${pct.toFixed(1)}%;background:${r.color};position:absolute;inset:0 auto 0 0"></div>
            <div style="width:${basePct.toFixed(1)}%;height:100%;background:rgba(20,30,52,0.88);border-right:2px solid #ffffff;position:absolute;inset:0 auto 0 0"></div>
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll("[data-mtp-row]").forEach(el => {
      el.addEventListener("click", () => {
        openModal(
          `Qwen3.8-27B Q5_K — ${el.dataset.mtpRow}`,
          `${preset.label}. Uses the built-in blk.64.nextn.* Multi-Token Prediction head inside the existing GGUF file without any external draft model.`,
          "llama-server -m Qwen3.8-27B-Q5_K.gguf -ngl 999 -c 65536 --flash-attn on --cache-type-k q8_0 --cache-type-v q8_0 --spec-type draft-mtp --spec-draft-n-max 3",
          "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/benchmarks/llm-speed-27b.md"
        );
      });
    });
  }

  // Render RAG Chart
  function renderRagChart() {
    const rows = RAG_DATA[state.ragSuite];
    const container = document.getElementById("rag-bars");
    container.innerHTML = rows.map(r => {
      const p1 = (r.top1 / r.total) * 100;
      const p3 = (r.top3 / r.total) * 100;
      return `
        <div style="margin-bottom:13px">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
            <strong style="color:var(--silver)">${r.name}</strong>
            <span style="font-family:var(--font-mono);color:var(--text-muted)">Top-1: <b style="color:#fff">${r.top1}/${r.total}</b> · Top-3: <b style="color:var(--cyan)">${r.top3}/${r.total}</b> · p95 ${r.p95}</span>
          </div>
          <div class="b-track" style="height:14px">
            <div class="b-fill" style="width:${p3.toFixed(1)}%;background:${r.color};opacity:0.32;position:absolute;inset:0 auto 0 0"></div>
            <div class="b-fill" style="width:${p1.toFixed(1)}%;background:${r.color};position:absolute;inset:0 auto 0 0"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render 3-GPU Topology with smooth fade-slide
  function renderTopology() {
    const grid = document.getElementById("topo-grid");
    grid.classList.add("switching");
    const isNccl = state.gpuMode === "nccl";
    const cards = isNccl ? [
      {
        slot: "GPU 0 // SLOT7 · ASUS TUF OC",
        title: "VFIO Rank 0 · Tensor Shard 1/3",
        desc: "Firmware updated AS15 → AS41 unlocking full 32 GiB BAR1. Direct PCIe P2P verified in both directions with GPU 1 & GPU 2.",
        chips: ["32 GiB ReBAR", "Gen4 ×16", "Peak 23.7 GiB", "NCCL Rank 0"]
      },
      {
        slot: "GPU 1 // SLOT1 · PALIT A7",
        title: "VFIO Rank 1 · Tensor Shard 2/3",
        desc: "Shares PCIe root complex (PHB) with GPU 0 and bridges across root complex (NODE) to GPU 2 at 24.71 GB/s AllReduce.",
        chips: ["32 GiB ReBAR", "Gen4 ×16", "Peak 23.7 GiB", "NCCL Rank 1"]
      },
      {
        slot: "GPU 2 // SLOT3 · ASUS B4",
        title: "VFIO Rank 2 · Tensor Shard 3/3",
        desc: "Unified single llama-server process serving Qwen3.8 Flash Next (93.67 GB MoE) at 80.72 tok/s (16K) & 70.26 tok/s (128K).",
        chips: ["32 GiB ReBAR", "Gen4 ×16", "Peak 24.0 GiB", "NCCL Rank 2"]
      }
    ] : [
      {
        slot: "GPU 0 // SLOT7 · ASUS TUF OC",
        title: "vLLM 0.34.0 · Qwen3-14B-AWQ",
        desc: "High-concurrency API & ERP/1C inventory assistant. 40,960 context, prefix caching, 0.221 s p50 latency, 30/30 accuracy.",
        chips: ["19.8 GiB @ 0.82", "85–139 tok/s", "Loopback :8000", "Systemd"]
      },
      {
        slot: "GPU 1 // SLOT1 · PALIT A7",
        title: "llama.cpp · Qwen3.8-27B Q5_K",
        desc: "Developer coding & JSON tool-calling model with built-in MTP n=3 + gpu-unlock. Sustains up to 128K context on 24 GiB.",
        chips: ["70.2–83.9 tok/s", "MTP n=3", "128K Ready", "21.8 GiB @ 64K"]
      },
      {
        slot: "GPU 2 // SLOT3 · ASUS B4",
        title: "ComfyUI + Hunyuan3D 2.1",
        desc: "Dedicated media & 3D generation node: FLUX.2 Klein 4B (4.1 s), Z-Image Turbo (6.1 s), Wan 2.2 Video, Hunyuan3D GLB (36.2 s).",
        chips: ["24 GiB Isolated", "ComfyUI v0.46", "CUDA 12.8", "On-Demand"]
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
    }, 150);

    const bus = document.getElementById("bus-strip");
    const dict = I18N[state.lang] || I18N.en;
    bus.className = `bus-strip ${isNccl ? "nccl-on" : ""}`;
    bus.innerHTML = `<span>${isNccl ? dict.busNccl : dict.busProd}</span><span>${isNccl ? "GGML_CUDA_P2P=1 · NCCL_P2P_LEVEL=SYS" : "gpu_profiles.py plan → apply → rollback"}</span>`;
  }

  // Render Beginner-to-Senior Glossary Decoder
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

    const lblWhat = useRu ? "Простыми словами:" : "In plain words:";
    const lblWhy = useRu ? "Зачем и в чём масштаб:" : "Why it matters (real numbers):";
    const lblAlt = useRu ? "Нажмите, чтобы узнать «почему так, а не иначе» →" : "Click to see 'Why this & not another way?' →";

    container.innerHTML = items.map((it, idx) => `
      <article class="mod-tile" data-gloss="${idx}" tabindex="0" role="button">
        <span class="mod-code">[ ${it.code} ]</span>
        <h4>${useRu ? it.title.ru : it.title.en}</h4>
        <p><strong style="color:var(--silver)">${lblWhat}</strong> ${fmtInline(useRu ? it.simple.ru : it.simple.en)}</p>
        <p style="border-top:1px dashed rgba(70,83,104,0.4);padding-top:7px"><strong style="color:var(--cyan-soft)">${lblWhy}</strong> ${fmtInline(useRu ? it.why.ru : it.why.en)}</p>
        <span class="mod-action">${lblAlt}</span>
      </article>
    `).join("");

    container.querySelectorAll("[data-gloss]").forEach(el => {
      const it = items[Number(el.dataset.gloss)];
      const openIt = () => {
        const title = `${it.code} — ${useRu ? it.title.ru : it.title.en}`;
        const body = `${useRu ? "ПРОСТЫМИ СЛОВАМИ:" : "PLAIN WORDS:"} ${stripMd(useRu ? it.simple.ru : it.simple.en)}\n\n${useRu ? "ЗАЧЕМ ЭТО НУЖНО:" : "WHY WE NEED IT:"} ${stripMd(useRu ? it.why.ru : it.why.en)}`;
        const whyNot = `${useRu ? "# ПОЧЕМУ ИМЕННО ТАК, А НЕ ИНАЧЕ:\n" : "# WHY THIS APPROACH INSTEAD OF ALTERNATIVES:\n"}${stripMd(useRu ? it.whyNot.ru : it.whyNot.en)}`;
        openModal(title, body, whyNot, "https://github.com/sayomiyori/3x3090-ai-lab/blob/main/docs/glossary-ru.md");
      };
      el.addEventListener("click", openIt);
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } });
    });
  }

  // Render Modules with Uptown Gothic Vision numbered selector
  function renderModules(activeNum = "ALL") {
    const numBar = document.getElementById("vision-nums");
    numBar.innerHTML = [`<button class="num-btn ${activeNum === "ALL" ? "active" : ""}" data-vnum="ALL" type="button">ALL</button>`]
      .concat(MODULES.map(m => `<button class="num-btn ${activeNum === m.num ? "active" : ""}" data-vnum="${m.num}" type="button">-${m.num}-</button>`))
      .join("");

    const grid = document.getElementById("modules-grid");
    grid.innerHTML = MODULES.map(m => `
      <div class="mod-tile ${activeNum === m.num ? "highlighted" : ""}" data-mod="${m.num}" tabindex="0" role="button" style="${activeNum !== "ALL" && activeNum !== m.num ? "opacity:0.42" : ""}">
        <span class="mod-code">// MODULE ${m.num} · ${m.code}</span>
        <h4>${m.name}</h4>
        <p>${m.desc}</p>
        <span class="mod-action">[ INSPECT &amp; CLI ] →</span>
      </div>
    `).join("");

    numBar.querySelectorAll("[data-vnum]").forEach(btn => {
      btn.addEventListener("click", () => renderModules(btn.dataset.vnum));
    });
    grid.querySelectorAll("[data-mod]").forEach(tile => {
      const mod = MODULES.find(x => x.num === tile.dataset.mod);
      tile.addEventListener("click", () => openModal(`${mod.num} // ${mod.name}`, mod.desc, mod.cmd, mod.url));
    });
  }

  // Window Dock Management (Smooth Minimize & Restore)
  function renderDock() {
    const dock = document.getElementById("window-dock");
    const strip = document.getElementById("dock-strip");
    if (state.minimized.size === 0) {
      dock.classList.remove("has-items");
      strip.innerHTML = "";
      return;
    }
    dock.classList.add("has-items");
    strip.innerHTML = `<span class="util-label">MINIMIZED WINDOWS:</span>` +
      Array.from(state.minimized.entries())
        .map(([id, label]) => `<button class="dock-chip" data-restore="${id}" type="button">[ + ] ${label}</button>`)
        .join("");

    strip.querySelectorAll("[data-restore]").forEach(btn => {
      btn.addEventListener("click", () => restoreWindow(btn.dataset.restore));
    });
  }

  function minimizeWindow(winEl) {
    const id = winEl.id;
    const heading = winEl.querySelector(".win-heading")?.textContent || id;
    winEl.classList.add("minimized-away");
    state.minimized.set(id, heading.slice(0, 28));
    renderDock();
  }

  function restoreWindow(id) {
    const winEl = document.getElementById(id);
    if (winEl) {
      winEl.classList.remove("minimized-away", "shaded");
      winEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    state.minimized.delete(id);
    renderDock();
  }

  function restoreAllWindows() {
    document.querySelectorAll(".cad-window").forEach(w => w.classList.remove("minimized-away", "shaded"));
    state.minimized.clear();
    renderDock();
  }

  // Language Apply with Smooth Blur Cross-Fade
  function applyLang(animate = true) {
    const stage = document.getElementById("stage-content");
    const dict = I18N[state.lang] || I18N.en;
    const applyText = () => {
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (!dict[key]) return;
        if (key === "heroHeadline") {
          animateHeadline(el, dict[key]);
        } else {
          el.textContent = dict[key];
        }
      });
      const searchInput = document.getElementById("glossary-search");
      if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
      document.querySelectorAll(".lang-pill").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
      renderTopology();
      renderGlossary();
    };

    if (!animate) {
      applyText();
      return;
    }
    stage.classList.add("lang-switching");
    setTimeout(() => {
      applyText();
      stage.classList.remove("lang-switching");
    }, 180);
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Atmosphere Presets (-01- -02- -03-)
    document.querySelectorAll("[data-atmo]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.documentElement.setAttribute("data-atmosphere", btn.dataset.atmo);
        document.querySelectorAll("[data-atmo]").forEach(b => b.classList.toggle("active", b === btn));
      });
    });

    // Language Pills
    document.querySelectorAll(".lang-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.lang === btn.dataset.lang) return;
        state.lang = btn.dataset.lang;
        applyLang(true);
      });
    });

    // Command Drawer Menu Toggle (Smooth Open / Hide)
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
        restoreWindow(targetId);
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Restore All Windows CTA
    document.getElementById("restore-all-btn")?.addEventListener("click", restoreAllWindows);

    // CAD Window Controls (Shade [—], Expand Modal [⤢], Minimize to Dock [_])
    document.querySelectorAll(".cad-window").forEach(win => {
      const shadeBtn = win.querySelector("[data-win-shade]");
      const minBtn = win.querySelector("[data-win-min]");
      const maxBtn = win.querySelector("[data-win-modal]");
      shadeBtn?.addEventListener("click", () => {
        const shaded = win.classList.toggle("shaded");
        shadeBtn.textContent = shaded ? "+" : "—";
        shadeBtn.setAttribute("aria-expanded", String(!shaded));
      });
      minBtn?.addEventListener("click", () => minimizeWindow(win));
      maxBtn?.addEventListener("click", () => {
        const title = win.querySelector(".win-heading")?.textContent || "TELEMETRY WINDOW";
        const desc = win.querySelector(".win-desc")?.textContent || "Hardware-verified telemetry section from the 3x3090 AI Lab server.";
        openModal(title, desc, "git clone https://github.com/sayomiyori/3x3090-ai-lab.git\ncd 3x3090-ai-lab && python -m unittest discover -s local-llm/gpu-manager -v", "https://github.com/sayomiyori/3x3090-ai-lab");
      });
    });

    // Modal Events & Copy CLI
    document.getElementById("modal-close")?.addEventListener("click", closeModal);
    document.getElementById("modal-backdrop")?.addEventListener("click", e => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });
    const copyBtn = document.getElementById("modal-copy");
    copyBtn?.addEventListener("click", () => {
      const txt = document.getElementById("modal-cmd")?.textContent || "";
      navigator.clipboard?.writeText(txt);
      const prev = copyBtn.textContent;
      copyBtn.textContent = "[ COPIED OK ]";
      setTimeout(() => { copyBtn.textContent = prev; }, 1400);
    });

    // Benchmark Tabs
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

    // Glossary Filter & Search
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

    // Smooth Animated Accordion FAQ
    document.querySelectorAll(".acc-trigger").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".acc-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // KPI Click -> Jump to Benchmark
    document.querySelectorAll("[data-kpi-jump]").forEach(cell => {
      cell.addEventListener("click", () => {
        const id = cell.dataset.kpiJump;
        restoreWindow(id);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Scroll Reveal Observer
    const io = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.classList.add("in-view");
          io.unobserve(ent.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));

    // Initial Render
    renderFlashChart();
    renderMtpChart();
    renderRagChart();
    renderModules("ALL");
    applyLang(false);
    animateCounters();
  });
})();
