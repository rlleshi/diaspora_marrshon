"""Jehona on a processor, for recordings that Hugging Face has no room for.

The site's /api/speech route is the only caller: it checks the visitor first.
"""

import hmac
import os
import tempfile
import threading
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.concurrency import run_in_threadpool
from google.cloud import storage
from google.cloud.storage import transfer_manager
from jehona import Jehona
from jehona.audio import SAMPLE_RATE, load_audio

MAX_BYTES = 4_000_000
MAX_SECONDS = 61  # a minute, and the end of the last word
MAX_VISITORS = 4  # with more, the last one would wait longer than the site does

KEY = os.environ['SPEECH_SERVER_KEY']
MODEL = Path(os.environ.get('MODEL', '/model'))
WEIGHTS = MODEL / 'model.safetensors'


def fetch_weights() -> None:
    """Get the 4 GB of the model from a bucket, in many parts at once.

    As a part of the container they would take a waking server over a minute.
    """
    blob = storage.Client().bucket(os.environ['MODEL_BUCKET']).blob(WEIGHTS.name)
    transfer_manager.download_chunks_concurrently(blob,
                                                  str(WEIGHTS),
                                                  chunk_size=64 * 1024 * 1024,
                                                  max_workers=8)


if not WEIGHTS.exists():
    fetch_weights()
    print('model fetched', flush=True)
model = Jehona.from_pretrained(MODEL, device='cpu')
one_at_a_time = threading.Lock()
room = threading.BoundedSemaphore(MAX_VISITORS)
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)


@app.get('/')
def awake() -> dict:
    """The page calls this early, so that the server is up when it is needed."""
    return {'awake': True}


@app.post('/transcribe')
async def transcribe(request: Request) -> dict:
    if not hmac.compare_digest(request.headers.get('x-speech-key', ''), KEY):
        raise HTTPException(403)
    audio = await request.body()
    if len(audio) > MAX_BYTES:
        raise HTTPException(413)
    if not room.acquire(blocking=False):
        raise HTTPException(503)
    try:
        return {'text': await run_in_threadpool(text_of, audio)}
    finally:
        room.release()


def text_of(audio: bytes) -> str:
    with tempfile.NamedTemporaryFile() as file:
        file.write(audio)
        file.flush()
        try:
            samples = load_audio(file.name)
        except ValueError as error:
            raise HTTPException(422) from error
    if len(samples) > MAX_SECONDS * SAMPLE_RATE:
        raise HTTPException(413)
    with one_at_a_time:
        return model.transcribe(samples).text
