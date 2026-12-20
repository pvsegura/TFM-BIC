#!/usr/bin/env bash
# Installs Piper (offline neural TTS, MIT) and Verbysia's voices into ~/piper (WSL Ubuntu).
#   - es_ES "mls_10246" (low): the listening-test narrator (always the same voice).
#   - Lesson videos (2026-12-20): pl_PL gosia / darkman and es_ES sharvard (M + F) / davefx (medium).
# The medium voices were re-exported with five diphthong symbols that this Piper release rejects
# ("Phonemes must be one codepoint"); its phonemizer never produces them, so they are removed from
# a copy of each voice's config (the original is kept as .orig).
# Run once: wsl -d Ubuntu -- bash infrastructure/tts/setup-piper.sh
set -euo pipefail
DIR="$HOME/piper"
HF="https://huggingface.co/rhasspy/piper-voices/resolve/main"
mkdir -p "$DIR"
cd "$DIR"
if [ ! -x piper/piper ]; then
  curl -sSL -o piper.tar.gz https://github.com/rhasspy/piper/releases/download/2023.11.14-2/piper_linux_x86_64.tar.gz
  tar -xzf piper.tar.gz
  rm piper.tar.gz
fi
fetch() { # <lang>/<locale>/<name>/<quality>
  local name
  name="$(echo "$1" | cut -d/ -f2)-$(echo "$1" | cut -d/ -f3)-$(echo "$1" | cut -d/ -f4)"
  for f in "$name.onnx" "$name.onnx.json"; do
    [ -f "$f" ] || curl -sSL -o "$f" "$HF/$1/$f"
  done
  if [ "$(echo "$1" | cut -d/ -f4)" = "medium" ]; then
    [ -f "$name.onnx.json.orig" ] || cp "$name.onnx.json" "$name.onnx.json.orig"
    python3 - "$name.onnx.json" <<'PY'
import json, sys
path = sys.argv[1]
config = json.load(open(path + ".orig"))
config["phoneme_id_map"] = {k: v for k, v in config["phoneme_id_map"].items() if len(k) == 1}
json.dump(config, open(path, "w"), ensure_ascii=False)
PY
  fi
}
fetch es/es_ES/mls_10246/low
fetch pl/pl_PL/gosia/medium
fetch pl/pl_PL/darkman/medium
fetch es/es_ES/sharvard/medium
fetch es/es_ES/davefx/medium
echo "Piper ready in $DIR"
