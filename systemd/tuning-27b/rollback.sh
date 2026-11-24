#!/bin/bash
# Откат 27B к сохранённому профилю каталога моделей.
# Использование: rollback.sh [файл-профиля]   (по умолчанию последний .bak.*)
set -e
HP="${HP_PYTHON:-$HOME/.local/share/ailab/vllm/bin/python}"
export HP_MODELS_FILE="${HP_MODELS_FILE:-$HOME/ailab/models/profiles.json}"
MODEL_ID="ailab-abliterated-27b"
PORT="8084"
SRC="${1:-$(ls -t "$HP_MODELS_FILE".bak.* 2>/dev/null | head -1)}"
if [ -z "$SRC" ]; then echo "нет бэкапов $HP_MODELS_FILE.bak.*"; exit 1; fi
cp "$HP_MODELS_FILE" "$HP_MODELS_FILE.before-rollback.$(date +%s)"
cp "$SRC" "$HP_MODELS_FILE"
"$HP" "$HOME/ailab/bin/lab-model.py" stop "$MODEL_ID"
"$HP" "$HOME/ailab/bin/lab-model.py" launch "$MODEL_ID"
curl -s -m 5 "http://127.0.0.1:$PORT/health"; echo
curl -s -m 5 "http://127.0.0.1:$PORT/slots"; echo
echo "rollback done from: $SRC"
