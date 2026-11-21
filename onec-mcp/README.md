# onec-mcp

MCP-сервер для 1С:Предприятие 8. Даёт агентам и моделям в ailab-llm чтение и запись базы
через стандартный интерфейс OData плюс проведение документов через HTTP-сервис 1С.

Node 20+, ноль зависимостей: `node src/server.mjs` — и всё. Ни `npm install`, ни сборки.

## Что доступно агенту

| Инструмент | Что делает | Нужен режим |
|---|---|---|
| `onec_status` | связь, режим, число объектов, сервис | любой |
| `onec_metadata` | опубликованные объекты, поля, фильтр по имени | любой |
| `onec_describe` | поля объекта + пример строки | любой |
| `onec_query` | чтение с `$filter/$select/$orderby/$top/$skip/$expand` | любой |
| `onec_get` | одна запись по `Ref_Key` | любой |
| `onec_create` | создание (POST) | write |
| `onec_update` | правка полей (PATCH) | write |
| `onec_bulk_create` | пакет до 50 записей | write |
| `onec_post_document` | провести документ | write |
| `onec_unpost_document` | отменить проведение | write |
| `onec_service_call` | любой метод HTTP-сервиса | write |
| `onec_delete` | удаление (DELETE) | admin |

Все мутации понимают `dryRun: true` — возвращают готовый HTTP-запрос, ничего не меняя.

## Подготовка 1С

- Включить **стандартный интерфейс OData** у объектов: в конфигураторе у справочника/документа/регистра
  в свойствах — «Использование в стандартном интерфейсе OData» (галочка публикации).
- Опубликовать базу на веб-сервере (IIS/Apache) с включённым OData и HTTP-сервисами.
- Завести отдельного пользователя `ailab_mcp` с ролью только на нужные объекты; полные права не давать.
- Проверить руками: `http://host/base/odata/standard.odata/$metadata` открывается в браузере под этим пользователем.
- Добавить HTTP-сервис `ailab` (Общие → HTTP-сервисы), корневой URL `ailab`,
  шаблоны `/post`, `/unpost`, `/version`, и вставить код из
  [`onec/HTTPService-ailab.bsl`](onec/HTTPService-ailab.bsl).
- Если сервис торчит наружу — заполнить `ОжидаемыйТокен()` в BSL и тот же секрет в `ONEC_SERVICE_TOKEN`.

## Установка

```bash
scp -r onec-mcp ailab-llm:~/ailab/util/
ssh ailab-llm 'node --version && node ~/ailab/util/onec-mcp/smoke.mjs'
```

Самопроверка без живой 1С — `node test-integration.mjs`: поднимает mock-OData на localhost,
прогоняет метаданные, чтение, создание, правку, удаление, проведение и отказы по режимам.

`smoke.mjs` проверяет сеть, авторизацию и публикацию OData до всякого MCP:

```bash
export ONEC_URL=http://1c.local/erp/odata/standard.odata
export ONEC_USER=ailab_mcp ONEC_PASSWORD='***'
node smoke.mjs Catalog_Номенклатура
```

## Подключение к ailab

Файл `~/ailab/workspace/mcp/servers.json` — блок из
[`mcp-servers.snippet.json`](mcp-servers.snippet.json), затем:

```bash
~/ailab/bin/sync-mcp.sh
```

Скрипт собирает `~/ailab/agent/mcp.json`, проверяет наличие `node` в PATH и перезапускает
`ailab-agent.service`. Дальше инструменты видны агенту как `mcp__onec__onec_query` и т.д.
Пути `args` и `cwd` — по факту установки, `FILL_*` — свои значения.

## Переменные окружения

| Переменная | По умолчанию | Смысл |
|---|---|---|
| `ONEC_URL` | — (обязательна) | `.../odata/standard.odata` |
| `ONEC_USER` / `ONEC_PASSWORD` | — | пользователь 1С, Basic-авторизация |
| `ONEC_SERVICE_URL` | — | `.../hs/ailab`, без неё нет проведения |
| `ONEC_SERVICE_TOKEN` | — | уходит в `X-AiLab-Token` |
| `ONEC_MODE` | `readonly` | `readonly` / `write` / `admin` |
| `ONEC_ALLOW` | все | глобы имён объектов через запятую |
| `ONEC_DENY` | — | глобы-исключения, приоритет выше allow |
| `ONEC_TIMEOUT_MS` | `30000` | таймаут одного запроса |
| `ONEC_SERVICE_TIMEOUT_MS` | `120000` | таймаут проведения (1С думает долго) |
| `ONEC_MAX_ROWS` | `200` | потолок `$top` за один вызов |
| `ONEC_BULK_MAX` | `50` | потолок пакетного создания |
| `ONEC_MAX_FILTER` | `4000` | длина `$filter` |
| `ONEC_META_TTL_MS` | `300000` | кэш `$metadata` |
| `ONEC_AUDIT` | — | путь JSONL-журнала вызовов |

`ONEC_READONLY=1` жёстко режет запись, что бы ни лежало в `ONEC_MODE`.

## Правила, которые сервер держит сам

- Режим `readonly` блокирует POST/PATCH/DELETE на уровне обработчика, до сети.
- `delete` недоступен без `ONEC_MODE=admin`.
- Имя объекта проверяется по синтаксису, `ONEC_DENY`, `ONEC_ALLOW` и наличию в `$metadata`;
  при опечатке возвращаются похожие имена — модель не гадает.
- Вызовы идут строго последовательно: 1С плохо переносит параллельные записи в один объект.
- Каждый вызов пишется в аудит-журнал: инструмент, аргументы, результат, миллисекунды.

## Чего OData не умеет

- Проведение документов и движения — только через HTTP-сервис (`onec_post_document`).
- Транзакций нет: пакетная запись — это N независимых запросов, откат делать руками.
- Не все объекты публикуемы: если объекта нет в `$metadata` — включать публикацию в конфигураторе.
- Регистры накопления по OData пишутся только при определённых настройках; для движений документов
  правильный путь — проведение, а не прямая запись регистра.
