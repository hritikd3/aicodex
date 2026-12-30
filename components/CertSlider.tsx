"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

const INTERVAL = 6000;

/** Swipeable slider for the certificate panel. Pauses on hover, focus and when reduced motion is on. */
export default function CertSlider({ labels, children }: { labels: string[]; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = labels.length;

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((i + n) % n) * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active, paused, go]);

  return (
    <div
      className="cert-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label="Certificates"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="cert-slides"
        ref={track}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {Children.map(children, (c, i) => (
          <div className="cert-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${labels[i]}`}>{c}</div>
        ))}
      </div>
      <div className="cert-nav">
        <button className="cert-arrow" onClick={() => go(active - 1)} aria-label="Previous certificate">←</button>
        {labels.map((l, i) => (
          <button key={l} className={`cert-tab ${i === active ? "on" : ""}`} aria-current={i === active} onClick={() => go(i)}>{l}</button>
        ))}
        <button className="cert-arrow" onClick={() => go(active + 1)} aria-label="Next certificate">→</button>
      </div>
    </div>
  );
}
