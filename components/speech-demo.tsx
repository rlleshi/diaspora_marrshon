"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AudioLines, LoaderCircle, Mic, Upload } from "lucide-react";
import { track } from "@vercel/analytics";
import { CopyButton } from "@/components/copy-button";
import { TurnstileWidget } from "@/components/turnstile-widget";
import type { Locale } from "@/lib/content";
import { askHuggingFace, askOurServer, SpeechError } from "@/lib/speech-client";
import type { SpeechDemoContent } from "@/lib/speech-content";

const MAX_SECONDS = 60;
/** After this long our own server starts on the recording too, and the first answer counts. */
const PATIENCE_MS = 20_000;
/** Our server may have to wake up and to finish other recordings first. */
const GIVE_UP_MS = 180_000;

type Step = "start" | "asking" | "ready" | "recording" | "working" | "done";

/** Records or takes a file, and shows the text. Nothing is contacted before the first click. */
export function SpeechDemo({
  content: t,
  locale,
  serverUrl,
  turnstileSiteKey,
}: {
  content: SpeechDemoContent;
  locale: Locale;
  /** Our own server, null where it isn't set up. */
  serverUrl: string | null;
  turnstileSiteKey: string;
}) {
  const [step, setStep] = useState<Step>("start");
  const [message, setMessage] = useState("");
  const [text, setText] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const token = useRef("");
  const awake = useRef(false);
  const recorder = useRef<MediaRecorder | null>(null);
  /** Ends everything that still runs when the visitor leaves the page. */
  const page = useRef<AbortController | null>(null);

  const setToken = useCallback((value: string) => {
    token.current = value;
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    page.current = controller;
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (step !== "recording") return;
    const started = Date.now();
    const timer = setInterval(() => {
      const passed = Math.floor((Date.now() - started) / 1000);
      setSeconds(passed);
      if (passed >= MAX_SECONDS) stop();
    }, 250);
    return () => clearInterval(timer);
  }, [step]);

  /** Wakes our server while the visitor is still speaking or choosing a file. */
  function wake() {
    if (awake.current) return;
    awake.current = true;
    track("Speech Demo Opened", { locale });
    if (serverUrl) fetch(serverUrl, { mode: "no-cors" }).catch(() => {});
  }

  function stop() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  async function record() {
    const left = page.current?.signal;
    wake();
    setStep("asking");
    setMessage("");
    setText("");
    let stream: MediaStream | null = null;
    const release = () => stream?.getTracks().forEach((source) => source.stop());
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (left?.aborted) return release();
      const parts: Blob[] = [];
      const current = new MediaRecorder(stream);
      current.ondataavailable = (event) => parts.push(event.data);
      current.onstop = () => {
        release();
        if (!left?.aborted) void transcribe(new Blob(parts, { type: current.mimeType }));
      };
      left?.addEventListener("abort", release);
      current.start();
      recorder.current = current;
      setSeconds(0);
      setStep("recording");
    } catch {
      release();
      setStep("ready");
      setMessage(t.noMicrophone);
    }
  }

  async function transcribe(audio: Blob) {
    const work = new AbortController();
    const timer = setTimeout(() => work.abort(), GIVE_UP_MS);
    const end = () => work.abort();
    page.current?.signal.addEventListener("abort", end);
    setStep("working");
    setText("");
    setMessage(t.sending);
    try {
      const answer = await firstAnswer(audio, work.signal);
      setText(answer);
      setMessage(answer ? "" : t.nothingHeard);
      setStep("done");
    } catch (error) {
      const reason = error instanceof SpeechError ? error.reason : "failed";
      setMessage(reason === "large" ? t.tooLarge : reason === "busy" ? t.busy : t.failed);
      setStep("ready");
    } finally {
      clearTimeout(timer);
      // the slower of the two servers can stop
      work.abort();
    }
  }

  async function firstAnswer(audio: Blob, signal: AbortSignal): Promise<string> {
    const free = askHuggingFace(audio, signal).then((answer) => {
      // our server's log counts its own recordings; this counts the ones Hugging Face answered
      if (answer && serverUrl) fetch(`${serverUrl}/?done=huggingface`, { mode: "no-cors" }).catch(() => {});
      return answer;
    });
    const problem = await Promise.race([
      free.then(() => null, (error) => (error instanceof SpeechError ? error.reason : "failed")),
      new Promise<"slow">((resolve) => setTimeout(() => resolve("slow"), PATIENCE_MS)),
    ]);
    if (!problem || !serverUrl || signal.aborted) return free;

    track("Speech Demo Own Server", { locale, problem });
    setMessage(problem === "full" ? t.full : t.noAnswer);
    const own = turnstileToken(signal).then((value) => askOurServer(audio, value, signal));
    return Promise.any([own, free]).catch(() => own);
  }

  /** The check usually passes while the visitor speaks; wait for it a little if it hasn't. */
  async function turnstileToken(signal: AbortSignal): Promise<string> {
    for (let waited = 0; turnstileSiteKey && !token.current && waited < 20_000; waited += 250) {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    signal.throwIfAborted();
    const value = token.current;
    // a token works only once
    token.current = "";
    setTurnstileKey((key) => key + 1);
    return value;
  }

  const busy = step === "asking" || step === "working";

  const upload = (
    <label className="button button-secondary" aria-disabled={busy}>
      <Upload aria-hidden="true" size={18} />
      {t.upload}
      <input
        type="file"
        accept="audio/*"
        disabled={busy}
        onClick={wake}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) void transcribe(file);
        }}
      />
    </label>
  );

  if (step === "start") {
    return (
      <div className="speech-demo">
        <div className="speech-demo-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => void record()}
          >
            <Mic aria-hidden="true" size={20} />
            {t.open}
          </button>
          {upload}
        </div>
        <p className="speech-demo-note">{t.note}</p>
      </div>
    );
  }

  return (
    <div className="speech-demo">
      {step === "recording" ? (
        <>
          <p className="speech-demo-time" role="timer">
            <span className="speech-demo-dot" aria-hidden="true" />
            {t.listening} 0:{String(Math.min(seconds, 59)).padStart(2, "0")}
          </p>
          <button type="button" className="button button-primary" onClick={stop}>
            <AudioLines aria-hidden="true" size={20} />
            {t.transcribe}
          </button>
        </>
      ) : (
        <div className="speech-demo-actions">
          <button type="button" className="button button-primary" disabled={busy} onClick={() => void record()}>
            <Mic aria-hidden="true" size={20} />
            {step === "done" ? t.again : t.record}
          </button>
          {upload}
        </div>
      )}

      <p className="speech-demo-message" aria-live="polite">
        {step === "working" ? <LoaderCircle className="speech-demo-spinner" aria-hidden="true" size={18} /> : null}
        {message}
      </p>

      {text ? (
        <div className="speech-demo-text">
          <p>{text}</p>
          <CopyButton text={text} label={t.copy} doneLabel={t.copied} />
        </div>
      ) : null}

      {serverUrl ? (
        <TurnstileWidget
          key={turnstileKey}
          siteKey={turnstileSiteKey}
          onVerify={setToken}
          onExpire={() => setToken("")}
        />
      ) : null}
      <p className="speech-demo-note">{t.note}</p>
    </div>
  );
}
