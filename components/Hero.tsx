"use client";

import { useEffect, useRef, useState } from "react";
import { roles, PHONE, PHONE_DISPLAY } from "@/lib/data";

const codeLines = [
  { t: "from aicodeX import Mentor, You", c: "kw" },
  { t: "", c: "" },
  { t: "you = You(city=\"Anywhere\", skills=[])", c: "" },
  { t: "mentor = Mentor.assign(you)", c: "" },
  { t: "", c: "" },
  { t: "for week in range(24):", c: "kw" },
  { t: "    you.learn(mentor.teach(week))", c: "" },
  { t: "    you.build(project=\"real\")", c: "" },
  { t: "", c: "" },
  { t: "you.get_hired()  # ✅ offer letter", c: "ok" },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const total = codeLines.reduce((n, l) => n + l.t.length + 1, 0);
    if (typed >= total) {
      const r = setTimeout(() => setTyped(0), 3500);
      return () => clearTimeout(r);
    }
    const id = setTimeout(() => setTyped((n) => n + 1), 28);
    return () => clearTimeout(id);
  }, [typed]);

  // Mouse-driven depth parallax for the hero stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      stage.style.setProperty("--hx", x.toFixed(3));
      stage.style.setProperty("--hy", y.toFixed(3));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  let remaining = typed;
  return (
    <section className="hero" id="top" ref={stageRef}>
      <div className="hero-bg" aria-hidden>
        <div className="grid-floor" />
        <div className="orb orb-a" data-speed="-0.25" />
        <div className="orb orb-b" data-speed="0.2" />
        <div className="orb orb-c" data-speed="-0.12" />
        <div className="giant-x" data-speed="0.35">X</div>
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-in" style={{ animationDelay: "0ms" }}>
            <span className="eyebrow-dot" /> AI-first coding institute for learners worldwide
          </div>

          <h1 className="hero-title">
            <span className="line hero-in" style={{ animationDelay: "120ms" }}>Code the future</span>
            <span className="line hero-in" style={{ animationDelay: "260ms" }}>
              <span className="gradient-text">before it codes</span>
            </span>
            <span className="line hero-in" style={{ animationDelay: "400ms" }}>
              <span className="scribble">you.</span>
            </span>
          </h1>

          <p className="hero-sub hero-in" style={{ animationDelay: "560ms" }}>
            Become a{" "}
            <span className="role-swap" aria-live="polite">
              <span key={roleIdx} className="role-word">
                {roles[roleIdx]}
              </span>
            </span>
            <br />
            with live mentors, real AI projects and placement support - from anywhere in the world.
          </p>

          <div className="hero-actions hero-in" style={{ animationDelay: "700ms" }}>
            <a href="#enquire" className="btn btn-primary btn-lg">
              Book a Free Masterclass <span className="arrow">→</span>
            </a>
            <a href={`tel:+91${PHONE}`} className="btn btn-ghost btn-lg">
              📞 {PHONE_DISPLAY}
            </a>
          </div>

          <div className="hero-proof hero-in" style={{ animationDelay: "840ms" }}>
            <div className="avatars">
              {["AP", "SR", "VC", "RA", "MS"].map((a, i) => (
                <span key={a} style={{ ["--i" as string]: i }}>{a}</span>
              ))}
            </div>
            <div>
              <strong>★★★★★ 4.9/5</strong>
              <small>loved by our learners</small>
            </div>
          </div>
        </div>

        <div className="hero-stage">
          <div className="editor depth-2">
            <div className="editor-bar">
              <i /> <i /> <i />
              <span>career.py - AICodeX</span>
            </div>
            <pre className="editor-body">
              {codeLines.map((l, i) => {
                const before = remaining;
                const show = Math.max(0, Math.min(l.t.length, before));
                remaining -= l.t.length + 1;
                const active = before >= 0 && before <= l.t.length;
                return (
                  <div key={i} className={`code-line ${l.c}`}>
                    <span className="ln">{i + 1}</span>
                    {l.t.slice(0, show)}
                    {active && <span className="caret" />}
                  </div>
                );
              })}
            </pre>
          </div>

          <div className="float-card fc-offer depth-3">
            <div className="fc-icon">🎉</div>
            <div>
              <strong>Offer letter received!</strong>
              <small>ML Engineer • AICodeX alumnus</small>
            </div>
          </div>

          <div className="float-card fc-live depth-1">
            <span className="live-dot" /> Live class: <strong>Building AI Agents</strong>
          </div>

          <div className="float-card fc-ai depth-3">
            <div className="ai-ring">
              <span>AI</span>
            </div>
            <div>
              <strong>12+ projects</strong>
              <small>in every career track</small>
            </div>
          </div>

          <div className="float-chip chip-1 depth-1">🐍 Python</div>
          <div className="float-chip chip-2 depth-2">⚛️ React</div>
          <div className="float-chip chip-3 depth-3">🤖 GenAI</div>
        </div>
      </div>

      <div className="container">
        <div className="hero-stats" data-reveal>
          <div><b><span data-count="2500">0</span>+</b><small>Learners trained</small></div>
          <div><b><span data-count="94">0</span>%</b><small>Placement assistance success</small></div>
          <div><b><span data-count="150">0</span>+</b><small>Hiring connections</small></div>
          <div><b><span data-count="4.9">0</span>★</b><small>Average learner rating</small></div>
        </div>
      </div>

      <a href="#courses" className="scroll-cue" aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}
