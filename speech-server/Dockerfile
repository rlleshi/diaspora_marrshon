FROM python:3.12-slim

RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*
RUN pip install --no-cache-dir --index-url https://download.pytorch.org/whl/cpu torch==2.16.0 torchaudio
RUN pip install --no-cache-dir jehona==1.0.0 "fastapi>=0.115" "uvicorn>=0.32" "google-cloud-storage>=2.18"
# all but the weights, which server.py gets from a bucket when it starts
RUN python -c "from huggingface_hub import snapshot_download; snapshot_download('rleshi/jehona', local_dir='/model', ignore_patterns='model.safetensors')"

COPY server.py .
ENV HF_HUB_OFFLINE=1
CMD exec uvicorn server:app --host 0.0.0.0 --port ${PORT:-8080}
