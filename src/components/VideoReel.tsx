"use client";

import { useState } from "react";
import VideoEmbed from "./VideoEmbed";

type Clip = {
  videoId: string;
  title: string;
  note: string;
  poster: string;
};

/** Ohne autoplay bei YouTube laden: sonst zeigt YouTube in Vorschauen und auf
 *  manchen Geräten „Sign in to confirm you're not a bot". Der Besucher startet
 *  das Video im Player mit einem Klick. */

export default function VideoReel({ clips }: { clips: Clip[] }) {
  const [active, setActive] = useState(0);
  const clip = clips[active];

  return (
    <div className="video-grid">
      <VideoEmbed
        key={clip.videoId + active}
        videoId={clip.videoId}
        title={clip.title}
        poster={clip.poster}
      />
      <div className="video-side">
        {clips.map((c, i) => (
          <button
            key={c.videoId + i}
            type="button"
            className="video-side__item"
            data-active={i === active}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
          >
            <span className="video-side__num">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <b>{c.title}</b>
              <small>{c.note}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
