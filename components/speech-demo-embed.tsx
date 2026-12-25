"use client";

import { useId, useState } from "react";
import { AudioLines } from "lucide-react";
import { track } from "@vercel/analytics";
import type { Locale } from "@/lib/content";

/** The button disappears with the click, so the keyboard focus moves on to the demo. */
const focusFrame = (frame: HTMLIFrameElement | null) => frame?.focus({ preventScroll: true });

/** The Jehona demo from Hugging Face. Like the map, it makes no request there until the visitor asks for it. */
export function SpeechDemoEmbed({
  src,
  title,
  loadLabel,
  loadNote,
  locale,
}: {
  src: string;
  title: string;
  loadLabel: string;
  loadNote: string;
  locale: Locale;
}) {
  const [loaded, setLoaded] = useState(false);
  const noteId = useId();

  if (loaded) {
    return (
      <div className="speech-demo">
        <iframe
          ref={focusFrame}
          className="speech-demo-frame"
          src={src}
          title={title}
          allow="microphone; clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    );
  }

  return (
    <div className="speech-demo speech-demo-start">
      <button
        type="button"
        className="button button-primary"
        aria-describedby={noteId}
        onClick={() => {
          setLoaded(true);
          track("Speech Demo Loaded", { locale });
        }}
      >
        <AudioLines aria-hidden="true" size={20} />
        {loadLabel}
      </button>
      <p id={noteId}>{loadNote}</p>
    </div>
  );
}
