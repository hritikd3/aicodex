"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type ProjectIcon } from "@/lib/data";

const ICONS: Record<ProjectIcon, string[]> = {
  chat: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", "M8 9h8", "M8 13h5"],
  chart: ["M3 3v18h18", "M7 15l4-4 3 3 6-7", "M16 7h4v4"],
  store: ["M3 9l1.5-5h15L21 9", "M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0", "M5 12v8h14v-8", "M10 20v-5h4v5"],
  trophy: ["M8 21h8", "M12 17v4", "M7 4h10v5a5 5 0 0 1-10 0z", "M17 5h3v2a3 3 0 0 1-3 3", "M7 5H4v2a3 3 0 0 0 3 3"],
  leaf: ["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z", "M2 21c0-3 1.85-5.36 5.08-6"],
  users: ["M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0", "M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2", "M16 3.13a4 4 0 0 1 0 7.75", "M21 21v-2a4 4 0 0 0-3-3.85"],
  resume: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M8 13h8", "M8 17h5"],
};

const INTERVAL = 3800;

export default function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useRef(false);
  const n = projects.length;

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reduce.current) return;
    const id = window.setInterval(() => go(1), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, go, active]);

  return (
    <section className="projects" id="projects" aria-roledescription="carousel" aria-label="Student projects">
      <div className="projects-grid" aria-hidden />
      <div className="projects-glow" aria-hidden />
      <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#aeb6d8" />
            <stop offset="0.6" stopColor="#ffffff" />
            <stop offset="1" stopColor="#8f98be" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Projects</span>
          <h2>Build with AI <span className="gradient-text">like never before.</span></h2>
          <p>Real problems, real data. Every learner ships projects like these to a public portfolio.</p>
        </div>
      </div>

      <div
        className="proj-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {projects.map((p, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const pos = Math.max(-2, Math.min(2, off));
          return (
            <article
              key={p.title}
              className="proj"
              data-pos={pos}
              aria-hidden={off !== 0}
              onClick={() => off !== 0 && go(off)}
            >
              <div className="proj-device">
                <div className="proj-screen">
                  <svg viewBox="0 0 24 24" className="proj-icon" fill="none" stroke="url(#chrome)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[p.icon].map((d) => <path key={d} d={d} />)}
                  </svg>
                  <span className="proj-track">{p.track}</span>
                </div>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          );
        })}
      </div>

      <div className="proj-controls">
        <button className="proj-arrow" onClick={() => go(-1)} aria-label="Previous project">←</button>
        <div className="proj-dots">
          {projects.map((p, i) => (
            <button
              key={p.title}
              className={i === active ? "on" : ""}
              onClick={() => setActive(i)}
              aria-label={`Show ${p.title}`}
            />
          ))}
        </div>
        <button className="proj-arrow" onClick={() => go(1)} aria-label="Next project">→</button>
      </div>
    </section>
  );
}
