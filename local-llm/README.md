# Утилиты LocalLLM

## Аппаратная сводка для SSH

На Linux команда `python3 gpu-status` показывает процессор, память, накопители и отдельную карточку каждой NVIDIA GPU. Для определения датчиков используются hwmon, NVML и доступные системные утилиты. Если NVML недоступна, программа пробует nvidia-smi. Кеш в `$XDG_CACHE_HOME/gpu-status` (по умолчанию `~/.cache/gpu-status`) помогает заметить исчезнувшую карту.

~~~sh
python3 gpu-status
python3 gpu-status --full
python3 gpu-status --temperatures
watch -n 2 ./gpu-status --gpus
~~~
