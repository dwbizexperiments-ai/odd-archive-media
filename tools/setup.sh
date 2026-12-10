#!/bin/bash
# Odd Archive video engine setup for a fresh session. Usage: bash setup.sh  (installs into ~/channel)
set -e
mkdir -p ~/channel/voices
D=$(cd "$(dirname "$0")" && pwd)
cp "$D/engine.py" "$D/commons_search.py" "$D/commons_download.py" "$D/fastdl.py" "$D/fastclip.py" "$D/frames.py" "$D/check.py" "$D/sheet.py" "$D/STYLE_V3.md" ~/channel/
cp "$D/voices/narrator.wav" ~/channel/voices/
pip install --break-system-packages -q faster-whisper soundfile scipy opencv-python-headless transformers 2>&1 | tail -1
pip install --break-system-packages -q --extra-index-url https://download.pytorch.org/whl/cpu chatterbox-tts 2>&1 | tail -1
# chatterbox float64 fixes (librosa returns float64 with newer numpy)
P=$(python3 -c "import chatterbox,os;print(os.path.dirname(chatterbox.__file__))")
sed -i 's/mel_spec = self._mel_filters.to(self.device) @ magnitudes/mel_spec = self._mel_filters.to(self.device).float() @ magnitudes.float()/' "$P/models/s3tokenizer/s3tokenizer.py"
sed -i 's/^        ref_16k_wav = librosa.resample(s3gen_ref_wav, orig_sr=S3GEN_SR, target_sr=S3_SR)$/        s3gen_ref_wav = s3gen_ref_wav.astype("float32"); ref_16k_wav = librosa.resample(s3gen_ref_wav, orig_sr=S3GEN_SR, target_sr=S3_SR).astype("float32")/' "$P/tts_turbo.py"
python3 -c "import chatterbox.tts_turbo, faster_whisper; print('setup ok')"
