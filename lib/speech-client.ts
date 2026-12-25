/** Two places that can turn a recording into text: the free demo on Hugging Face, then our own server. */

const SPACE = "https://rleshi-jehona.hf.space/gradio_api";

export class SpeechError extends Error {
  constructor(public reason: "full" | "large" | "busy" | "failed") {
    super(reason);
  }
}

/** Called from the visitor's browser, because Hugging Face counts its free runs per address. */
export async function askHuggingFace(audio: Blob, signal: AbortSignal): Promise<string> {
  const form = new FormData();
  form.append("files", audio, "audio");
  const [path] = (await json(fetch(`${SPACE}/upload`, { method: "POST", body: form, signal }))) as string[];
  const call = (await json(
    fetch(`${SPACE}/call/transcribe`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ data: [{ path, meta: { _type: "gradio.FileData" } }] }),
      signal,
    }),
  )) as { event_id: string };

  const events = await (await fetch(`${SPACE}/call/transcribe/${call.event_id}`, { signal })).text();
  const answer = /event: complete\s+data: (.*)/.exec(events);
  if (!answer) throw new SpeechError("failed");
  const [text, subtitles] = JSON.parse(answer[1]) as [string, unknown];
  // without subtitles the text is only the message that today's free runs are used up
  if (!subtitles) throw new SpeechError("full");
  return withoutTimes(text);
}

export async function askOurServer(audio: Blob, turnstileToken: string, signal: AbortSignal): Promise<string> {
  // the size that the site's host lets through
  if (audio.size > 4_000_000) throw new SpeechError("large");
  const response = await fetch("/api/speech", {
    method: "POST",
    headers: { "x-turnstile-token": turnstileToken },
    body: audio,
    signal,
  });
  if (response.status === 413) throw new SpeechError("large");
  if (response.status === 429 || response.status === 503) throw new SpeechError("busy");
  const { text } = (await json(Promise.resolve(response))) as { text: string };
  return text;
}

async function json(request: Promise<Response>): Promise<unknown> {
  const response = await request;
  if (!response.ok) throw new SpeechError("failed");
  return response.json();
}

/** The demo starts every line with its time, "[00:24] ". */
const withoutTimes = (text: string) => text.replace(/^\[[\d:]+\] /gm, "").replace(/\n+/g, " ").trim();
