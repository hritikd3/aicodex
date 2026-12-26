"use client";

import { useState } from "react";
import { courseTracks } from "@/lib/data";

export default function Courses() {
  const keys = Object.keys(courseTracks);
  const [active, setActive] = useState(keys[0]);
  const track = courseTracks[active];

  return (
    <section className="section courses" id="courses">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Choose your path</span>
          <h2>
            One institute. <span className="gradient-text">Every stage</span> of your coding life.
          </h2>
          <p>From your first line of Python to shipping production AI — pick the track built for where you are today.</p>
        </div>

        <div className="tabs" role="tablist" data-reveal data-delay="100">
          {keys.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={active === k}
              className={`tab ${active === k ? "active" : ""}`}
              onClick={() => setActive(k)}
            >
              {courseTracks[k].label}
            </button>
          ))}
        </div>
        <p className="tab-blurb" key={`b-${active}`}>{track.blurb}</p>

        <div className="course-grid" key={active}>
          {track.courses.map((c, i) => (
            <article
              key={c.title}
              className={`course-card ${c.hot ? "hot" : ""}`}
              style={{ animationDelay: `${i * 110}ms` }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <div className="course-top">
                <span className="badge">{c.tag}</span>
                {c.hot && <span className="badge badge-hot">🔥 Most popular</span>}
              </div>
              <h3>{c.title}</h3>
              <div className="course-meta">
                <span>⏱ {c.duration}</span>
                <span>📍 {c.mode}</span>
                <span>📈 {c.level}</span>
              </div>
              <ul>
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="course-foot">
                <a href="#enquire" className="btn btn-primary btn-sm">Enquire now</a>
                {c.slug ? (
                  <a href={`/courses/${c.slug}`} className="link-arrow" aria-label={`View ${c.title} course`}>View course →</a>
                ) : (
                  <a href="#enquire" className="link-arrow">Ask for syllabus →</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
