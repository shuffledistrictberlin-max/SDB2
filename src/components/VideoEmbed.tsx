"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  videoId: string;
  title: string;
  poster?: string;
  label?: string;
  autoplay?: boolean;
  /** Hochformat (YouTube Shorts): 9:16 statt 16:9. */
  vertical?: boolean;
};

export default function VideoEmbed({
  videoId,
  title,
  poster = "/images/hero-stage.jpg",
  label,
  autoplay = false,
  vertical = false,
}: Props) {
  const [playing, setPlaying] = useState(autoplay);

  if (playing) {
    return (
      <div className="video-shell" data-vertical={vertical || undefined}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video-shell" data-vertical={vertical || undefined}>
      <button type="button" className="video-poster" onClick={() => setPlaying(true)}>
        <Image src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: "cover" }} />
        <span className="video-poster__play">
          <span aria-hidden="true">▶</span>
        </span>
        <span className="video-poster__label">{label ?? `Video ansehen · ${title}`}</span>
        <span className="sr-only">{title} abspielen</span>
      </button>
    </div>
  );
}
