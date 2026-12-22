"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { Slider } from "@/components/slider";

type Labels = {
  title: string;
  play: string;
  close: string;
  previous: string;
  next: string;
  slider: { prev: string; next: string; goTo: string };
};

/** The guide's short videos: a strip of stills, and a tap plays one full size. */
export function SafetyVideos({
  labels,
  videos,
}: {
  labels: Labels;
  videos: Array<{ id: string; title: string; length: string }>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(0);

  // set here and not on render: phones allow sound only straight from the tap
  const show = (index: number) => {
    const video = player.current;
    if (!video) return;
    setCurrent(index);
    video.src = `/safety/${videos[index].id}.mp4`;
    if (!dialog.current?.open) dialog.current?.showModal();
    video.play().catch(() => {}); // refused or replaced by the next one: the controls stay
  };

  // without a source the sound and the download stop
  const stop = () => {
    player.current?.removeAttribute("src");
    player.current?.load();
  };

  return (
    <section className="safety-videos" id="video" aria-labelledby="safety-videos-title">
      <h2 id="safety-videos-title">{labels.title}</h2>
      <Slider
        labels={{
          regionLabel: labels.title,
          prevLabel: labels.slider.prev,
          nextLabel: labels.slider.next,
          goToLabel: labels.slider.goTo,
        }}
        itemLabels={videos.map((video) => video.title)}
      >
        {videos.map((video, index) => (
          <button
            type="button"
            className="safety-video"
            key={video.id}
            aria-label={`${labels.play}: ${video.title} (${video.length})`}
            onClick={() => show(index)}
          >
            <span className="safety-video-still">
              <Image
                src={`/safety/${video.id}.jpg`}
                alt=""
                width={480}
                height={600}
                sizes="(max-width: 760px) 132px, (max-width: 1100px) 24vw, 190px"
              />
              <span className="safety-video-length">
                <Play aria-hidden="true" size={13} fill="currentColor" />
                {video.length}
              </span>
            </span>
            <strong>{video.title}</strong>
          </button>
        ))}
      </Slider>

      <dialog
        className="safety-player"
        ref={dialog}
        aria-labelledby="safety-player-title"
        onClose={stop}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="safety-player-bar">
          <h3 id="safety-player-title">{videos[current].title}</h3>
          <button type="button" aria-label={labels.close} onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" size={24} />
          </button>
        </div>
        <video ref={player} controls playsInline preload="none" />
        <div className="safety-player-bar">
          <button type="button" disabled={current === 0} onClick={() => show(current - 1)}>
            <ChevronLeft aria-hidden="true" size={20} />
            {labels.previous}
          </button>
          <button type="button" disabled={current === videos.length - 1} onClick={() => show(current + 1)}>
            {labels.next}
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </dialog>
    </section>
  );
}
