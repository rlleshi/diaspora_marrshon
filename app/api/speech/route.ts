import { NextResponse } from "next/server";
import { getClientIp, isAllowedOrigin } from "@/lib/http";
import { RateLimitError } from "@/lib/rate-limit";
import { countSpeechRequest, speechServer } from "@/lib/speech-server";
import { TurnstileError, verifyTurnstileToken } from "@/lib/turnstile";

export const runtime = "nodejs";
/** A sleeping server needs up to a minute to wake up, and a minute of audio about as long. */
export const maxDuration = 180;

const maxAudioBytes = 4_000_000;

/** Passes a visitor's recording to our own speech server, when Hugging Face has no room. */
export async function POST(request: Request) {
  const server = speechServer();
  if (!server) return failure(503);
  if (!isAllowedOrigin(request)) return failure(403);

  try {
    const clientIp = getClientIp(request);
    await verifyTurnstileToken({
      token: request.headers.get("x-turnstile-token") ?? undefined,
      remoteIp: clientIp,
    });
    const audio = await request.arrayBuffer();
    if (!audio.byteLength || audio.byteLength > maxAudioBytes) return failure(413);
    await countSpeechRequest(clientIp);

    const answer = await fetch(`${server.url}/transcribe`, {
      method: "POST",
      headers: { "x-speech-key": server.key },
      body: audio,
      signal: AbortSignal.timeout((maxDuration - 10) * 1000),
    });
    if (!answer.ok) return failure([413, 503].includes(answer.status) ? answer.status : 502);

    const { text } = (await answer.json()) as { text: string };
    return NextResponse.json({ text });
  } catch (error) {
    if (error instanceof TurnstileError) return failure(403);
    if (error instanceof RateLimitError) return failure(429);
    console.error("Speech server failed", error);
    return failure(502);
  }
}

function failure(status: number) {
  return NextResponse.json({ error: true }, { status });
}
