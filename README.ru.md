<div align="center">

<img src="assets/hero-banner.svg" alt="3x3090 AI Lab — Локальный AI-сервер на трёх RTX 3090" width="100%" />

<br />

<!-- Переключатель языков -->
<p>
  <img src="assets/icons/globe.svg" width="18" height="18" align="absmiddle" alt="" />&nbsp;
  <a href="README.md">English</a> ·
  <strong>Русский</strong> ·
  <a href="docs/i18n/README.zh-CN.md">简体中文</a> ·
  <a href="docs/i18n/README.es.md">Español</a> ·
  <a href="docs/i18n/README.de.md">Deutsch</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://sayomiyori.github.io/3x3090-ai-lab/"><strong>Интерактивный дашборд замеров</strong></a> ·
  <a href="llms.txt"><code>llms.txt</code></a>
</p>

<!-- Баджи -->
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
  <a href="#путь-настройки-сервера">Путь настройки</a> ·
  <a href="#подтверждённые-замеры">Замеры</a> ·
  <a href="#архитектура-стенда">Архитектура</a> ·
  <a href="#новичок-словарь-терминов-простыми-словами">Словарь с нуля</a> ·
  <a href="#быстрый-старт-без-gpu">Быстрый старт</a> ·
  <a href="#структура-репозитория">Структура</a> ·
  <a href="#частые-вопросы">FAQ</a> ·
  <a href="STATUS.md">Статус стенда</a>
</p>

</div>

---

**3x3090 AI Lab** — открытый инженерный журнал и готовый набор инструментов для **локального AI-сервера (self-hosted AI lab / homelab AI infrastructure) на трёх RTX 3090 (72 ГиБ VRAM)** на базе **Ubuntu 24.04 + AMD EPYC 7543 (128 линий PCIe 4.0) + Supermicro H12SSL-i + 512 ГБ DDR4 (`503 ГиБ` доступно Linux)**.

Здесь по шагам разобрана оптимизация **скорости генерации (TPS / tokens per second)** и оркестрация трёх карт без тяжёлого Kubernetes: базовая сборка Ubuntu и `systemd` (от пилота на 2 картах до кластера на 3 GPU), **оркестратор GPU Mutex (`gpu-manager`)**, **единый OpenAI-совместимый шлюз и `traceproxy` (`ai-hub`)**, **MCP-сервер для 1С:Предприятие 8 (OData + COM + HTTP-сервис BSL)**, настройка **Open WebUI** под код (`num_ctx`, Context Compaction, `context-plaque`) и медиа (`Vision + faster-whisper`), **гибридный RAG на Qdrant** (`BM25 + MiniLM + RRF`), разблокировка **Zagitta `gpu-unlock`** (`initramfs`, `350 W`), прошивка **VBIOS ASUS TUF RTX 3090 OC (`AS15 → AS41`)** ради **32 ГиБ ReBAR**, запуск **PCIe P2P без NVLink в изолированной QEMU/KVM VFIO Q35 VM (`24,71 ГБ/с` в NCCL AllReduce — в 7,9× быстрее SHM)** и разгон **Qwen3.8 Flash Next (93,67 ГБ MoE)** с тензорным параллелизмом, **Flash Attention** и **NCCL** до **80,72 ток/с (16K)** и **70,26 ток/с (128K)**.

> [!TIP]
> Все показатели скорости, задержек `TTFT` и пиков `VRAM` ниже получены в воспроизводимых прогонах на физическом стенде `3× RTX 3090`, а `62` модульных и интеграционных теста запускаются локально без видеокарт за несколько секунд.

---

## <img src="assets/icons/timeline.svg" width="22" height="22" align="absmiddle" alt="" /> Путь настройки сервера

Как одна машина с Ubuntu 24.04 выросла в многозадачный локальный ИИ-кластер с автоматическим переключением трёх видеокарт:

| Этап | Что сделано | Подтверждённый результат | Подробный отчёт |
| :---: | :--- | :--- | :--- |
| **01** | **База Ubuntu и железо** | Монтирование отдельного 4 ТБ NVMe в `/srv/models`, ключи SSH + UFW, панель температур CPU/GPU/NVMe в `tmux`, `gpu-status` | [`server-setup.md`](docs/infrastructure/server-setup.md) |
| **02** | **Помощники по каталогу и 1С** | Чат менеджера в Open WebUI (остатки 1С `остаток − резерв` + резервный снимок с датой) и виджет витрины (контекст карточки, подбор комплекта, передача в MAX) | [`catalog-assistant.md`](docs/assistants/catalog-assistant.md) · [`manager-link-recovery.md`](docs/infrastructure/manager-link-recovery.md) |
| **03** | **MCP для 1С и гибридный RAG** | MCP-сервер для 1С:Предприятие 8 (12 инструментов, OData + COM-мост + HTTP-сервис BSL, режимы `readonly/write/admin`) + гибридный поиск Qdrant BM25/MiniLM (**22/22 в Топ-3**, **11,61 мс p95**) | [`onec-mcp/README.md`](onec-mcp/README.md) · [`knowledge-retrieval-pilot.md`](docs/benchmarks/knowledge-retrieval-pilot.md) |
| **04** | **AI Hub и медиа-стек** | LAN-шлюз, доска моделей и замеров (`lab-model`), автономный агент, OpenAI `traceproxy` (хвост TTFT и tok/s), Open WebUI для кода (`context-plaque`), фильтр фото/видео/речи (`faster-whisper`), ComfyUI (`FLUX.2`, `Wan 2.2`, `Hunyuan3D 2.1`) | [`ai-hub/README.md`](ai-hub/README.md) · [`local-media.md`](docs/benchmarks/local-media.md) |
| **05** | **Тюнинг 14B и разгон 27B на одной 3090** | Лимит vLLM `0.82` освободил **2 402 МиБ** при 30/30 правильных ответов; встроенная голова **MTP `n=3`** в `Qwen3.8-27B Q5_K` дала **83,9 ток/с** (+119%); **128K + `gpu-unlock`** — **53,0 ток/с** на холодном входе 101K и **63,5 ток/с** с кешем | [`tuning-manager-14b.md`](docs/benchmarks/tuning-manager-14b.md) · [`llm-speed-27b.md`](docs/benchmarks/llm-speed-27b.md) · [`long-context-27b.md`](docs/benchmarks/long-context-27b.md) |
| **06** | **Три RTX 3090: ReBAR, PCIe P2P и NCCL** | Определение ASUS TUF OC в `SLOT7` по EEPROM, прошивка `AS15 → AS41` (32 ГиБ BAR1 на всех трёх картах), подтверждение 6 из 6 направлений P2P в VFIO Q35 VM (**24,71 ГБ/с** NCCL AllReduce), сборка `llama-server` с NCCL (**80,72 / 75,30 / 70,26 ток/с** на 16K–128K) и живой переключатель `gpu-manager` | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) · [`gpu-manager/README.md`](local-llm/gpu-manager/README.md) |

---

## <img src="assets/icons/speed.svg" width="22" height="22" align="absmiddle" alt="" /> Подтверждённые замеры

Графики построены строго по сохранённым замерам стенда. Для интерактивной фильтрации (16K / 64K / 128K, переключение Decode / TTFT / VRAM) откройте **[Интерактивный дашборд](https://sayomiyori.github.io/3x3090-ai-lab/)**.

### 1. Три RTX 3090 — Qwen3.8 Flash Next (93,67 ГБ MoE) · Послойно vs Тензорно + P2P vs NCCL

<p align="center">
  <img src="assets/chart-3gpu-nccl.svg" alt="Замеры Qwen3.8 Flash Next на трёх RTX 3090: послойно, тензорно P2P и NCCL" width="100%" />
</p>

| Окно контекста | Вход, токенов | Послойно (без P2P) | Тензорно + P2P (Butterfly) | Тензорно + P2P + **NCCL 2.27** | Прирост к послойному | TTFT (Послойно → NCCL) | Пик VRAM (макс. карта) |
| :---: | ---: | ---: | ---: | ---: | ---: | :---: | ---: |
| **16K** (`ubatch 2048`) | 16 128 | 66,46 ток/с | 61,61 ток/с | **80,72 ток/с** | **+21,5%** | 5,55 с → **5,02 с** | 23 144 МиБ |
| **64K** (`ubatch 1536`) | 65 280 | 48,29 ток/с | 58,49 ток/с | **75,30 ток/с** | **+55,9%** | 22,32 с → 23,16 с | 24 018 МиБ |
| **128K** (`ubatch 256`) | 130 816 | 35,87 ток/с | 55,29 ток/с | **70,26 ток/с** | **+95,9%** | 53,27 с → 79,99 с | 24 034 МиБ |

> **Дополнительно на 3 GPU:** перенос экспертов MoE из ОЗУ на три карты ускорил короткий запрос с **46,50 → 72,03 ток/с**, а prefill — в **3,25×** (`319,65 → 1 038,64 ток/с`). Спекулятивный декод Unsloth MTP на 16K дал **84,48 ток/с**. Полный разбор и команды сборки CMake: [`docs/benchmarks/three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md).

### 2. Одна RTX 3090 — Qwen3.8-27B Q5_K: встроенная голова MTP и 128K + `gpu-unlock`

<p align="center">
  <img src="assets/chart-27b-mtp.svg" alt="Замеры Qwen3.8-27B Q5_K с MTP и gpu-unlock на одной RTX 3090" width="100%" />
</p>

| Сценарий (1× RTX 3090, 24 ГиБ) | База (без MTP) | MTP `n=1` | MTP `n=2` | **MTP `n=3` (выбран)** | Ускорение | Пик VRAM |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Короткий код** (~220 ток.) | 38,5 ток/с | 55,7 ток/с | 65,1 ток/с | **70,2 ток/с** | **+82%** | 21,8 ГиБ |
| **Tool Call** (JSON-инструмент) | 38,3 ток/с | 60,9 ток/с | 72,6 ток/с | **83,9 ток/с** | **+119%** | 21,8 ГиБ |
| **Контекст 33K** (дамп кода) | 32,3 ток/с | 47,7 ток/с | 56,7 ток/с | **64,8 ток/с** | **+101%** | 21,8 ГиБ |
| **Контекст 62K** (дамп кода) | 28,5 ток/с | 41,1 ток/с | 49,4 ток/с | **52,3 ток/с** | **+84%** | 21,8 ГиБ |
| **Холодный 101K** (128K, K `q8_0`/V `q4_0` + `gpu-unlock`) | 21,6 ток/с | — | — | **53,0 ток/с** | **+145%** | 23,5 ГиБ |
| **Тёплый 101K** (кеш префикса, 144 ток.) | 21,8 ток/с (7,15 с) | — | — | **63,5 ток/с (3,02 с)** | **+191%** | 23,5 ГиБ |

### 3. Прямой PCIe P2P без NVLink (NCCL 2.27.5) и гибридный RAG (Qdrant)

<p align="center">
  <img src="assets/chart-p2p-rag.svg" alt="NCCL AllReduce 24.71 ГБ/с по PCIe P2P и точность гибридного RAG Qdrant" width="100%" />
</p>

<details>
<summary><strong>Показать таблицы медиа, 3D-генерации и настройки vLLM 14B</strong></summary>

#### Медиа и 3D-фабрика (1× RTX 3090, ComfyUI v0.46.0 / PyTorch 2.9.1 CUDA 12.8)

| Задача | Модель | Условия | Замер | Отчёт |
| :--- | :--- | :--- | ---: | :--- |
| Фото из текста | **FLUX.2 Klein 4B** (BF16) | 512×512, 4 шага | **4,1 с** | [`local-media.md`](docs/benchmarks/local-media.md) |
| Правка по референсу | **FLUX.2 Klein 4B** (BF16) | 512×512, 4 шага | **4,1 с** (сохраняет форму товара) | [`local-media.md`](docs/benchmarks/local-media.md) |
| Быстрое фото | **Z-Image Turbo 6B** (BF16) | 512×512, 9 шагов | **6,1 с** | [`local-media.md`](docs/benchmarks/local-media.md) |
| Видео из фото | **Wan 2.2 TI2V-5B** (FP16) | 384×256, 33к / 1280×704, 49к | **10,1 с** / **116,2 с** | [`local-media.md`](docs/benchmarks/local-media.md) |
| 3D-модель по фото | **Hunyuan3D 2.1 Shape** | Фото предмета → GLB | **36,25 с** | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |
| 3D с PBR-текстурой | **TRELLIS.2** | 512 PBR / 1024 PBR | **145 с** (15,1 ГиБ) / **758 с** (22,9 ГиБ) | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |

#### Менеджерская модель — vLLM 0.34.0 `Qwen3-14B-AWQ` (1× RTX 3090, окно 40 960)

| Профиль | Верно | Пик VRAM | Короткий p50 | Смешанная нагрузка p95 | 38K без кеша | 38K с кешем |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: |
| FP16 KV · `0,92` (контроль) | 30/30 | 22 182 МиБ | 0,223 с | 3,875 с | 25,14 с | 0,433 с |
| **FP16 KV · `0,82` (кандидат)** | **30/30** | **19 780 МиБ (−2,35 ГиБ)** | **0,221 с** | **3,870 с** | 25,15 с | 0,434 с |
| FP16 KV · `0,82` + N-gram | 30/30 | 18 950 МиБ | 0,243 с | 4,017 с | 25,73 с | 1,097 с |

</details>

### 4. Одна RTX 3090 — Qwen4-35B-A3B (UD-IQ4_XS): стоковый прогон

MoE 35B с 3B активных параметров и n-gram таблицей (engram) на SSD — 4-битный квант целиком на карте. Сток без MTP, llama.cpp b13004, контекст 32 768, один слот. Методика и план апгрейда: [`docs/benchmarks/qwen4-35b-stock.md`](docs/benchmarks/qwen4-35b-stock.md).

| Проверка (8 декабря 2026) | Результат |
| :--- | ---: |
| Контрольный набор, 7 проверок с валидаторами | **7/7**, суммарно 3,3 с |
| Генерация, короткие ответы | **110–125 ток/с** |
| TTFT, короткий промпт | 185–315 мс |
| TTFT, промпт ~1 200 слов (needle) | 760 мс |
| VRAM под модель | 20,6 из 24 ГиБ |
| Этап 1: MTP `n=2` на весах с обновлённой головой — рабочий средний (json, code, tool, catalog, ctx) | 122 → **185 ток/с (+52 %)**, tool-call до **202 ток/с** |
| Этап 2: контекст 128K (ubatch 1024 + KV `q8_0`) — needle ~79K токенов найден | префилл **~4,5K ток/с**, VRAM 23,9 из 24 ГиБ |
| Этап 3: engram Q8_0 через `--ple` — точность таблицы до уровня BF16 | декод в пределах шума, 7/7 проверок |
| Этап 4: GSQ-RCO IQ3_XXS (14 ГБ на GPU) — окно 256K, needle ~190K токенов найден | декод в шуме, VRAM 21,7 из 24 ГиБ |
| Этап 5: MTP глубина 4 на новой голове (серия из 3) | 185 → **205 ток/с (+11 %)**, всего **+68 % к стоку** |
| Этап 6: ubatch 2048 + V q4_0 — needle 245K токенов найден | короткие **213 ток/с (+75 % к стоку)**, глубина 103 ток/с |
| Этап 7: DFlash 2 (код +35 %) и комбо MTP+ngram | общий режим **213 ток/с**, кодовый режим 304 ток/с |
| Этап 8: движок Strata (форк alesha-pro) на тех же весах | **274,9 ток/с рабочее среднее (+49 % к llama.cpp)**, code 409, глубина 245K — 194 ток/с |
| Этап 9: движок Seppia + SealKV | префилл **~7,1K ток/с** и TTFT 54–95 мс — лучшие на стенде; короткие ответы медленнее Strata; краш глубины до ресета карты |
| Этап 10: длительная генерация (900–1500 токенов) | **seppia DFlash2 — 391–415 ток/с** (llama 181, Strata 272); разгадка «700+» из чатов — короткие ответы vs длинные генерации |
| Этап 11: суффикс-корпус из codex-историй (4,8M токенов) | корпус 36,7 МиБ, авто-подхват сервером; UI через SSH-туннель |
| Этап 12: глубины 256K/512K/1M (seppia seal2 + DFlash2) | **256K: 189–210 ток/с, иголки найдены**; 512K/1M — недетерминированные краши sm_86-ядер (бета) |
| Этап 13: uncensored — alesha vs Unbound v1.1 | **Unbound: 208 ток/с на B-tree, 0/10 отказов, код компилируется**; alesha — 140 ток/с, 1/10 |
| Этап 14: Unbound в Strata-форке — дефолт стенда | **code 404,5 / B-tree 410,3 ток/с, 0/10 отказов**; роли default/agent/chat → Unbound, assistant → сток |
| Этап 15: Unbound на трёх движках | **короткие - Strata (code 404,5), длинный B-tree - seppia 507,6 ток/с**; llama 208; отказы 0/10 у всех |
| Этап 17: ревизия 12 репозиториев | **11 реальны, quant-mind — 404**; Maya 155 tok/s (в 3,6 раза медленнее seppia), батч Strata +6 % — упор в полосу HBM одной карты |
| Этап 18: раскладка по трём картам | **8 стримов — 829,5 tok/s** (было 431,8 на одной карте, ×2,04); одиночный стрим просел до 173,5 (MTP вместо DFlash2) |
| Этап 20: чужой стенд c1json | **их 1 039 не воспроизводится**: на их же промптах 400–554 на copy-heavy, 205–217 на свободном тексте; префилл 3,6–4,4 тыс. tok/s |

---

## <img src="assets/icons/architecture.svg" width="22" height="22" align="absmiddle" alt="" /> Архитектура стенда

Сервер на базе **AMD EPYC 7543 (32 ядра, 128 линий PCIe 4.0) · 512 ГБ DDR4 (`503 ГиБ` доступно ОС) · Supermicro H12SSL-i (rev 1.10, BIOS 3.3) · 3× RTX 3090 (72 ГиБ VRAM)** переключается через менеджер блокировок **GPU Mutex (`local-llm/gpu-manager`)** между **рабочей раскладкой `1+1+1`** (три независимых сервиса на хосте Ubuntu) и **режимом Flash Next в VFIO Q35 VM** (все три карты с проверенным PCIe P2P + NCCL отдаются одной большой модели).

```mermaid
flowchart LR
    subgraph Clients["Клиенты и каналы"]
        OWUI["Open WebUI\n(менеджеры и код)"]
        WIDGET["Виджет витрины\n(покупатели + MAX)"]
        CLI["SSH / CLI / Codex"]
    end

    subgraph Control["Панель управления AI Hub"]
        GW["LAN-шлюз :8775\n(HTTP Basic + Loopback)"]
        TRACE["TraceProxy :9090\n(TTFT + tok/s в ответе)"]
        AGENT["ailab-agent\n(Shell, файлы, MCP)"]
        GPUMGR["Менеджер 3 GPU\n(План -> Проверка -> Откат)"]
    end

    subgraph ModeA["Режим A: Рабочая раскладка (хост Ubuntu)"]
        G0["GPU 0 · RTX 3090\nvLLM Qwen3-14B-AWQ\nМенеджер 1С (85 ток/с)"]
        G1["GPU 1 · RTX 3090\nllama.cpp Qwen3.8-27B\nMTP n=3 (70-84 ток/с)"]
        G2["GPU 2 · RTX 3090\nComfyUI + Hunyuan3D\nФото, видео, 3D"]
    end

    subgraph ModeB["Режим B: Выделенная VFIO Q35 VM (3 GPU)"]
        VM["3× RTX 3090 (32 ГиБ ReBAR)\nPCIe P2P 6/6 · NCCL 24,71 ГБ/с\nQwen3.8 Flash Next 16K/64K/128K (70-81 ток/с)"]
    end

    subgraph Data["Данные магазина и поиск"]
        ONEC[("1С:Предприятие 8\nOData / COM MCP + снимок")]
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
    GPUMGR -.->|"Рабочий профиль"| ModeA
    GPUMGR -.->|"Проброс VFIO"| ModeB

    classDef dark fill:#1E293B,stroke:#334155,color:#F8FAFC
    classDef green fill:#052E16,stroke:#22C55E,color:#DCFCE7
    classDef cyan fill:#082F49,stroke:#38BDF8,color:#E0F2FE
    classDef purple fill:#2E1065,stroke:#A855F7,color:#F3E8FF
    class OWUI,WIDGET,CLI dark
    class GW,TRACE,AGENT,GPUMGR cyan
    class G0,G1,G2,VM green
    class ONEC,QDRANT purple
```

### Платформа, линии PCIe 4.0 и схемы распределения 3× RTX 3090

**Почему для 3× RTX 3090 выбрана серверная база EPYC, а не десктоп:** массовые платформы (`AM4/AM5`, `LGA1700`) дают всего `16–20` процессорных линий PCIe — третья карта неизбежно уходит на чипсетный `PCIe 3.0/4.0 ×4`, что режет коллективы `NCCL` и тензорный параллелизм. На **AMD EPYC 7543 + Supermicro H12SSL-i** у процессора **128 линий PCIe 4.0**, и все три RTX 3090 работают в прямых процессорных слотах на полных **`PCIe Gen4 ×16`**:

| Индекс GPU | Физический слот и ревизия карты | Шина под нагрузкой | Активный `BAR1` (ReBAR) | Корневой комплекс CPU | Срез короткого теста (лимит `350 Вт`) |
| :---: | :--- | :---: | :---: | :--- | :---: |
| **`GPU 0`** | `SLOT7` · ASUS TUF RTX 3090 OC (`10DE:2204` / Subsys `1043:87B3`, прошита `AS15 → AS41`) | `Gen4 ×16` | `32 ГиБ` | Общий со `SLOT1` (`PHB` к `GPU 1`) | `56 °C` · `304 Вт` |
| **`GPU 1`** | `SLOT1` · Palit RTX 3090 (VBIOS `*A7`) | `Gen4 ×16` | `32 ГиБ` | Общий со `SLOT7` (`PHB` к `GPU 0`) | `48 °C` · `287 Вт` |
| **`GPU 2`** | `SLOT3` · ASUS RTX 3090 (VBIOS `*B4`) | `Gen4 ×16` | `32 ГиБ` | Отдельный комплекс (`NODE` к `GPU 0/1`) | `58 °C` · `304 Вт` |

> **Телеметрия и границы замеров:** утилита [`local-llm/gpu-status`](local-llm/gpu-status) читает `libnvidia-ml.so.1` (`NVML`) напрямую через `ctypes` без форков `nvidia-smi`, расшифровывает флаги троттлинга (`power-cap`, `hw-slowdown`, `sw-thermal`, `hw-thermal`, `power-brake`) и хранит 72-часовой кеш шин PCI, чтобы сразу замечать отвал карты (**`Xid 79: GPU has fallen off the bus`**). Температуры и мощность в таблице сняты в конце короткого вычислительного теста при штатном лимите `350 Вт` (`gpu-unlock 2.0.0`, `0` ошибок `Xid`/`AER`); кривые даунвольта `210–250 Вт` и многочасовой прогрев памяти `GDDR6X Tjunction` на бэкплейте в эту серию не входили.

**Особенность нечётных 3× GPU (`72 ГиБ`) и почему в `vLLM` не работает `TP=3`:**
В отличие от 2 или 4 видеокарт, в движках `vLLM` и `SGLang` нельзя просто задать `--tensor-parallel-size 3` (`TP=3`) на большинстве моделей — число голов внимания `num_key_value_heads` (`2, 4, 8, 16`) **не делится на 3 без остатка**. Четыре рабочие схемы для сервера на трёх 3090:

| Схема 3× 3090 | Движок и механизм | Статус в репозитории | Для каких задач оптимальна |
| :--- | :--- | :--- | :--- |
| **`1 + 1 + 1` + GPU Mutex** | `vLLM` (`GPU 0`) + `llama.cpp` (`GPU 1`) + `ComfyUI` (`GPU 2`) под управлением `gpu-manager` и шлюза `ai-hub` | **Основной режим хоста** | Одновременная работа API 1С (`14B`), кодинга/агентов (`27B MTP`) и генерации фото/видео/3D без борьбы за VRAM. |
| **`3× GPU` Tensor Parallel + NCCL** | `llama-server --split-mode tensor --tensor-split 1,1,1` + `GGML_CUDA_ALLREDUCE=nccl` в `VFIO Q35 VM` | **Проверено (`80,72` / `70,26 ток/с`)** | `llama.cpp` не требует кратности голов тройке — максимум скорости на больших MoE (`Qwen3.8 Flash Next` `93,67 ГБ`) до `128K`. |
| **`3× GPU` Послойно / Pipeline (`PP=3`)** | `llama.cpp --split-mode layer` на хосте (или `vLLM --pipeline-parallel-size 3`) | **Проверено (`66,46` / `35,87 ток/с` layer)** | Работает на голом Ubuntu без P2P и VFIO, поддерживает KV-кеш `q8_0` и даёт более быстрый холодный `TTFT` на `128K` (`51,98 с`). |
| **`2 + 1` Асимметричная (`TP=2` + `1`)** | `vLLM --tensor-parallel-size 2` на паре `PHB` (`SLOT7 + SLOT1`, `48 ГиБ`) + `GPU 2` (`24 ГиБ`) под воркеры | **Поддержано пиннингом UUID** | Штатный способ поднять плотную `32B–72B` AWQ/GPTQ в `vLLM`/`SGLang` (`KV heads` делятся на `2`), оставив 3-ю карту под RAG, драфт или медиа. |

### Универсальный пример работы с живой базой / ERP по API

> **Разработчик / Оператор** — Сколько накопителей Kingston KC3000 NVMe сейчас свободно?
> **Помощник** — Какой объём нужен — `1 ТБ` или `2 ТБ`?
> **Разработчик / Оператор** — `2 ТБ`. Проверь склады «Север» и «Центр».
> **Помощник** — На 12:00 МСК: на складе **«Север»** свободно **14 шт.** (`18 остаток − 4 в резерве`), в **«Центре»** — **0**.

Свободный остаток вычисляет детерминированный код приложения (`остаток − резерв`) по конкретному `SKU` и складу — модель никогда не гадает числа из головы. Подтверждённый ноль жёстко отделён от отсутствующей строки («количество неизвестно»), а если база или API временно недоступны, сервис переключается на подписанный резервный снимок и выводит точное время его выгрузки.

---

## <img src="assets/icons/faq.svg" width="22" height="22" align="absmiddle" alt="" /> Новичок? Словарь терминов простыми словами

Если сокращения вроде `VRAM`, `MTP`, `PCIe P2P`, `ReBAR`, `NCCL`, `VFIO`, `MCP` или `RAG` кажутся тёмным лесом — мы разобрали **каждый термин с нуля** на бытовых аналогиях, с реальными цифрами нашего стенда и объяснением *«почему выбрали именно так, а не по-другому»*: **[Открыть полный декодер терминов (`docs/glossary-ru.md`)](docs/glossary-ru.md)** (или на [интерактивном сайте](https://sayomiyori.github.io/3x3090-ai-lab/#win-glossary)).

| Сокращение | Совсем простыми словами | Зачем и какой дало результат |
| :--- | :--- | :--- |
| **`VRAM` vs `RAM`** | Разделочный стол под руками повара (`936 ГБ/с`) против кладовки в конце коридора. | Перенос рабочих экспертов в `72 ГиБ VRAM` трёх карт поднял скорость с **46,5 до 72,0 ток/с**. |
| **`GGUF` / `Q5_K` / `AWQ`** | Умное сжатие весов нейросети без заметной потери ума и точности кода. | Ужимает 54-гигабайтную модель `27B` до `19,5 ГБ`, умещая её и память диалога на одной карте. |
| **`Prefill`, `TTFT`, `Decode`** | Скорость чтения вопроса, ожидание 1-й буквы и скорость печати ответа (`ток/с`). | Позволяет честно разделять холодный старт на больших файлах и живую скорость ответа. |
| **`MTP` (`draft-mtp`)** | Встроенный в модель «умный Т9», проверяющий по 3 слова за один поход в память. | Разгоняет `Qwen3.8-27B` с **38,3 до 83,9 ток/с (+119%)** без скачивания второй модели. |
| **`PCIe P2P` + `32G ReBAR`** | Прямое шоссе из памяти одной видеокарты в память другой в обход процессора. | Мостик NVLink связывает максимум 2 карты, а наш PCIe P2P связал **все 3 на 24,71 ГБ/с (7,9×)**. |
| **`Tensor Parallel + NCCL`** | Все 3 видеокарты считают каждый слой сообща, а не ждут друг друга по очереди. | Почти удваивает скорость на окне `128K` по сравнению с послойным режимом (**70,26 vs 35,87 ток/с**). |
| **`VFIO Q35 VM`** | Изолированная виртуальная машина Linux, которой временно отдают все 3 карты. | Включает прямой P2P на всех 6 направлениях, не ломая штатный стабильный драйвер основной ОС. |
| **`MCP` + `Гибридный RAG`** | Безопасный переходник к БД (`readonly`) + поиск сразу по артикулам и по смыслу (`Qdrant`). | Убирает галлюцинации в цифрах и находит нужную документацию в **22 из 22 случаев за 11,61 мс**. |

---

## <img src="assets/icons/terminal.svg" width="22" height="22" align="absmiddle" alt="" /> Быстрый старт (без GPU)

Логику поиска, защитные проверки витрины, переключатель трёх GPU и MCP-сервер 1С можно проверить локально на любом ПК с **Python 3** и **Node.js 20+** — без видеокарт, весов и подключения к живой 1С:

```bash
# 1. Учебный каталог и уточнения размеров (3 теста)
python -m unittest discover -s manager-demo -p test_archive_catalog.py -v

# 2. Витрина, словарь экипировки и защита виджета (39 тестов, нужны fastapi + httpx)
PYTHONPATH=manager-demo:manager-demo/web python -m unittest discover -s manager-demo/web -p "test_*.py" -v

# 3. Менеджер профилей трёх GPU и безопасный откат (11 тестов)
python -m unittest discover -s local-llm/gpu-manager -v

# 4. Интеграционные тесты MCP для 1С на локальном mock OData (9 проверок)
cd onec-mcp && npm test
```

---

## <img src="assets/icons/folder.svg" width="22" height="22" align="absmiddle" alt="" /> Структура репозитория

| Каталог | Слой | Что внутри | Точка входа |
| :--- | :--- | :--- | :--- |
| <img src="assets/icons/hub.svg" width="18" height="18" align="absmiddle" alt="" /> **`ai-hub/`** | Управление | Доска моделей и замеров, автономный агент (`ailab-agent`), LAN-шлюз (`:8775`), `traceproxy` (`:9090`), реестр `lab-model` | [`ai-hub/README.md`](ai-hub/README.md) |
| <img src="assets/icons/gpu.svg" width="18" height="18" align="absmiddle" alt="" /> **`local-llm/`** | 3 GPU и медиа | Менеджер профилей трёх GPU (VFIO/NCCL `gpu-manager`), профили Flash Next 16K–128K, фильтр фото/видео/речи Open WebUI, утилита `gpu-status` | [`local-llm/README.md`](local-llm/README.md) · [`gpu-manager`](local-llm/gpu-manager/README.md) |
| <img src="assets/icons/database.svg" width="18" height="18" align="absmiddle" alt="" /> **`onec-mcp/`** | Интеграция 1С | MCP-сервер для 1С:Предприятие 8 (12 инструментов, OData + Windows COM-мост, HTTP-сервис BSL для проведения, RBAC, `dryRun`, аудит JSONL) | [`onec-mcp/README.md`](onec-mcp/README.md) |
| <img src="assets/icons/shield.svg" width="18" height="18" align="absmiddle" alt="" /> **`manager-demo/`** | Демо каталога и API | Поиск по каталогу, словарь отраслевых терминов, FastAPI-виджет витрины, расчёт корзины, передача оператору, 42 теста | [`manager-demo/README.md`](manager-demo/README.md) |
| <img src="assets/icons/search.svg" width="18" height="18" align="absmiddle" alt="" /> **`knowledge-pilot/`** | Гибридный RAG | Воспроизводимый бенчмарк Qdrant + FastEmbed: BM25, мультиязычный MiniLM и гибридное ранжирование RRF | [`knowledge-retrieval-pilot.md`](docs/benchmarks/knowledge-retrieval-pilot.md) |
| <img src="assets/icons/media.svg" width="18" height="18" align="absmiddle" alt="" /> **`openwebui-coding/`** | Среда кода | Docker Compose для Open WebUI под разработку, свёртка контекста, `bench_context_guard.py`, индикатор `context-plaque.user.js` | [`openwebui-coding/README.md`](openwebui-coding/README.md) |
| <img src="assets/icons/server.svg" width="18" height="18" align="absmiddle" alt="" /> **`systemd/`** | Эксплуатация | Пользовательские юниты Ubuntu 24.04, привязка GPU по UUID, сторож канала 1С, автозапуск, скрипты замеров 14B и 27B | [`systemd/README.md`](systemd/README.md) |
| <img src="assets/icons/tools.svg" width="18" height="18" align="absmiddle" alt="" /> **`tools/`** | CLI-утилиты | `codex2owui.py` и `codex2owui_context.py` (перенос Codex CLI в Open WebUI), `openwebui_error_explainer.py` | [`tools/README.md`](tools/README.md) |
| <img src="assets/icons/docs.svg" width="18" height="18" align="absmiddle" alt="" /> **`docs/`** | База знаний | Декодер терминов с нуля ([`glossary-ru.md`](docs/glossary-ru.md)) и отчёты: `benchmarks/`, `infrastructure/`, `assistants/`, `diagnostics/`, `i18n/` | [`docs/README.md`](docs/README.md) |
| <img src="assets/icons/speed.svg" width="18" height="18" align="absmiddle" alt="" /> **`site/`** | Веб-дашборд | Интерактивный портал для GitHub Pages с живыми графиками, переключателем режимов GPU, мультиязычностью и JSON-LD SEO | [`site/index.html`](site/index.html) |
| <img src="assets/icons/folder.svg" width="18" height="18" align="absmiddle" alt="" /> **`archive/`** | Архив | Ранняя версия `lan-hub/` на двух RTX 3090 (сохранена с историей Git) | [`archive/README.md`](archive/README.md) |

---

## <img src="assets/icons/tools.svg" width="22" height="22" align="absmiddle" alt="" /> Нишевые рецепты, оптимизация TPS и решения частых ошибок

Сводка по самым популярным узким задачам при настройке локального LLM-сервера на RTX 3090, `llama.cpp`, `vLLM`, `Open WebUI`, `Qdrant RAG` и `1С MCP`:

| Задача / точная ошибка | Проверенная причина и рабочее решение | Подробнее |
| :--- | :--- | :--- |
| **3× RTX 3090 без NVLink** (`nvidia-smi topo -p2p` = `CNS`, `cuDeviceCanAccessPeer` = `0` при `IOMMU`, отличие от `tinygrad` на хосте) | На голом хосте `H12SSL-i` со штатным `580.178.04` P2P закрыт (`CNS`), а патчи ядра на хосте при переходах между комплексами EPYC рискуют нулями в передачах и `Xid 79`. Изоляция всех 3 карт в **QEMU/KVM Q35 + OVMF + VFIO** (`256 ГиБ MMIO64`, **32 ГиБ BAR1**, открытый модуль `aikitoria 610.57.04`, `NCCL_P2P_LEVEL=SYS`, `GGML_CUDA_P2P=1`) дала 6/6 проверок `owner_verify` и **24,71 ГБ/с** (7,9× к SHM) при полностью штатном драйвере хоста. | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |
| **Ошибка `vLLM` / `SGLang` при `TP=3`** (`num_key_value_heads must be divisible by tensor parallel size`) на **3× RTX 3090** | Число KV-голов у большинства моделей (`2, 4, 8, 16`) не делится на `3`. Используйте **`llama.cpp --split-mode tensor` + `NCCL`** (объединяет все 3 карты), схему **`2+1`** (`vLLM --tensor-parallel-size 2` на паре `SLOT7+SLOT1` `PHB` + `GPU 2` под RAG/ComfyUI) или `vLLM --pipeline-parallel-size 3`. | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) · [`systemd/README.md`](systemd/README.md) |
| **`mapping of buffer object failed`** в `cudaDeviceEnablePeerAccess` / **`CUDA error 205`** в NCCL (+ техника безопасности VBIOS) | На `ASUS TUF OC` в `SLOT7` стоял VBIOS `AS15` с потолком BAR1 `256 МиБ`. После двойного дампа полного `1 МиБ` EEPROM (`IS25WP080`) и сверки точных `10DE:2204` / Subsys `1043:87B3`, `Board ID 0x023E` и `PPID TUF-RTX3090-O24G-2I3S` штатный `RTX3090_V4.exe` (`AS15 → AS41`) открыл `32 ГиБ BAR1` (для SHM до прошивки помогал `NCCL_CUMEM_ENABLE=0`; **прошивать чужие ревизии/артикулы без сверки Subsystem ID и дампа нельзя**). | [`three-3090-flash-next.md`](docs/benchmarks/three-3090-flash-next.md) |
| **Лог `llama.cpp`: `model has unused tensor blk.64.nextn.*`** (разгон TPS без драфт-модели) | В GGUF Qwen3.5/3.8 уже вшита голова MTP. Флаги `--spec-type draft-mtp --spec-draft-n-max 3 --flash-attn on` поднимают скорость с **38,5 → 70,2 ток/с** на коде (+82%) и **38,3 → 83,9 ток/с** на JSON (+119%). | [`llm-speed-27b.md`](docs/benchmarks/llm-speed-27b.md) |
| **Анлок RTX 3090 (`Zagitta gpu-unlock`, `initramfs`, `350 W`)** | Стартует из `initramfs` до драйвера NVIDIA (`gpu_unlock.targets=all`); даёт **+6,9%** к тяжёлому prefill (`781,4 → 835,6 ток/с` на 101K токенов) с откатом одной строкой в GRUB. | [`long-context-27b.md`](docs/benchmarks/long-context-27b.md) |
| **vLLM: `FP8 KV` не работает на RTX 3090 (`SM 8.6`)** + экономия VRAM | На Ampere `SM 8.6` Triton не поддерживает FP8 KV-кеш, а FlashInfer требует `nvcc`. Рабочий профиль: FP16 KV + Flash Attention + `--enable-prefix-caching` + `--gpu-memory-utilization 0.82` → **−2 402 МиБ VRAM** при **30/30** точности. | [`tuning-manager-14b.md`](docs/benchmarks/tuning-manager-14b.md) |
| **Open WebUI режет контекст (`num_ctx` = `2048` / `prompt is too long`)** | Не включайте тумблер `num_ctx` в интерфейсе (он сбрасывает окно на `2048`). Задавайте `DEFAULT_NUM_CTX` и `CONTEXT_COMPACTION_TOKEN_THRESHOLD` в `.env` / Docker Compose и следите за полосой `context-plaque.user.js`. | [`openwebui-coding/README.md`](openwebui-coding/README.md) |
| **Доступ к локальной LLM по LAN для одного ПК без открытия портов наружу** | Оставляйте движки на `127.0.0.1`, а доступ прокидывайте через `systemd-socket-proxyd` и правило `UFW` только для конкретного IPv4. | [`local-media.md`](docs/benchmarks/local-media.md) |
| **Безопасное подключение локальной LLM к 1С:Предприятие 8** (OData / COM / BSL) | Сервер [`onec-mcp`](onec-mcp/README.md) с режимом `ONEC_MODE=readonly` по умолчанию (12 инструментов, очередь вызовов, `dryRun: true`, аудит JSONL) + `HTTPService-ailab.bsl` для проведения. | [`onec-mcp/README.md`](onec-mcp/README.md) |

---

## <img src="assets/icons/faq.svg" width="22" height="22" align="absmiddle" alt="" /> Частые вопросы

<details>
<summary><strong>Как удалось запустить PCIe P2P на трёх RTX 3090 без NVLink на плате Supermicro H12SSL-i — и почему в VFIO VM, а не патчем драйвера на хосте?</strong></summary>

Через изолированную Linux VM (**QEMU/KVM Q35 + OVMF + VFIO**, окно MMIO64 256 ГиБ), **32 ГиБ BAR1 (ReBAR)** на каждой из трёх карт, модифицированный открытый модуль ядра NVIDIA `610.57.04` (`aikitoria` форк `open-gpu-kernel-modules`) и `NCCL_P2P_LEVEL=SYS`. На физическом хосте `H12SSL-i` штатный драйвер `580.178.04` при включённом `IOMMU` блокирует P2P (`CNS`), а кастомные патчи драйвера прямо на хосте (`tinygrad` / `aikitoria`) при переходах между корневыми комплексами EPYC (`PHB` + `NODE`) в отчётах владельцев этой платы приводили к нулям в передачах и зависаниям. Вынос P2P в `VFIO VM` подтвердил 6 из 6 направлений в `owner_verify` и разогнал NCCL AllReduce с **3,14 до 24,71 ГБ/с (7,9×)**, сохранив базовую Ubuntu 24.04 на 100% штатном драйвере. **Важно по VBIOS:** обновление `AS15 → AS41` на `ASUS TUF RTX 3090 OC` (`SLOT7`) выполнялось только после полного 1-МиБ дампа EEPROM через `NVFlash`, проверки переключателя Dual-BIOS и точного совпадения `10DE:2204`, Subsystem ID `1043:87B3`, `Board ID 0x023E` и `PPID`.

</details>

<details>
<summary><strong>Почему на трёх RTX 3090 в vLLM не работает <code>TP=3</code> и как лучше делить 72 ГиБ VRAM?</strong></summary>

В `vLLM` и `SGLang` режим `--tensor-parallel-size 3` требует, чтобы число голов внимания `num_key_value_heads` (`2, 4, 8, 16`) делилось на `3` без остатка. Для 3× RTX 3090 рабочими являются три варианта: (1) **три независимых воркера `1+1+1`** с переключением через наш `gpu-manager` (GPU Mutex), (2) **объединённый 3-GPU режим в `llama.cpp` с Tensor Parallel + NCCL** (`80,72 / 75,30 / 70,26 ток/с` на модели 93,67 ГБ MoE без ограничения кратности голов), либо (3) **схема `2+1`** (`vLLM --tensor-parallel-size 2` на паре `SLOT7 + SLOT1` внутри одного корневого комплекса `PHB` на `48 ГиБ`, а `GPU 2` — под эмбеддинги, реранкер или `ComfyUI`) или `vLLM --pipeline-parallel-size 3`.

</details>

<details>
<summary><strong>Что работает в бою, а что остаётся пилотом?</strong></summary>

- **Подтверждено тестами и на стенде:** службы Ubuntu/systemd, vLLM 14B (`0,92` в работе, `0,82` проверен как кандидат), 27B MTP + `gpu-unlock`, три RTX 3090 с VFIO NCCL Flash Next и `gpu-manager`, 42 теста каталога и витрины, 9 интеграционных тестов MCP 1С на mock OData, прогоны ComfyUI и Hunyuan3D.
- **Требует отдельной приёмки на площадке:** подключение гибридного RAG Qdrant к живым чатам, боевое проведение документов 1С и проверка восстановления всей цепочки после отключения питания, потоки Flowise. Актуальный срез: [`STATUS.md`](STATUS.md).

</details>

---

<div align="center">

<sub>Собрал и измерил <a href="https://github.com/sayomiyori">@sayomiyori</a> · <a href="docs/README.md">Вся документация</a> · <a href="docs/glossary-ru.md">Словарь терминов</a> · <a href="STATUS.md">Статус стенда</a> · <a href="llms.txt">llms.txt</a></sub>

</div>
