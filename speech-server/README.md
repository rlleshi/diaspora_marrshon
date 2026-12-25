# Speech server

Runs [Jehona](https://github.com/rlleshi/jehona) on a processor for the recorder on `/te-folurit`,
when the free demo on Hugging Face can't take a recording. Only the site calls it, through
`app/api/speech`, which checks the visitor and counts the day's recordings.

It is the Cloud Run service `jehona-server` in the chatbot's Google Cloud project: 8 processor
cores, at most one machine, asleep when nobody uses it. The model's weights lie in a private bucket.

After a change to `server.py` or the `Dockerfile`, build a new version and start it:

```bash
PROJECT=...  # the chatbot's Google Cloud project
IMAGE=europe-west1-docker.pkg.dev/$PROJECT/jehona/server:VERSION
docker build -t $IMAGE speech-server
docker push $IMAGE
gcloud run deploy jehona-server --project=$PROJECT --region=europe-west1 --image=$IMAGE
```

For a new version of Jehona, change its number in the `Dockerfile` and replace
`model.safetensors` in the bucket.

The site needs two settings on Vercel: `SPEECH_SERVER_URL`, and `SPEECH_SERVER_KEY` with the value
of the secret `jehona-speech-key`. Without them the page only asks Hugging Face.
