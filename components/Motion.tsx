"use client";

import { useEffect } from "react";

/**
 * Global motion engine: scroll reveals, parallax layers, number counters,
 * scroll-linked marquees, progress bar and the cursor spotlight.
 */
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveal on scroll
    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.transitionDelay = `${el.dataset.delay ?? 0}ms`;
            el.classList.add("is-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    // Counters
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = parseFloat(el.dataset.count || "0");
          const decimals = (el.dataset.count || "").includes(".") ? 1 : 0;
          const start = performance.now();
          const dur = 1800;
          const tick = (t: number) => {
            const p = Math.min((t - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = (target * eased).toLocaleString("en-IN", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            });
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));

    // Parallax + scroll-linked effects
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    const hscroll = Array.from(document.querySelectorAll<HTMLElement>("[data-hscroll]"));
    const progress = document.getElementById("scroll-progress");
    const timeline = document.getElementById("journey-line");
    const nav = document.getElementById("site-nav");
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        const docH = document.documentElement.scrollHeight - vh;
        if (progress) progress.style.transform = `scaleX(${docH > 0 ? y / docH : 0})`;
        if (nav) nav.classList.toggle("scrolled", y > 30);

        if (!reduce) {
          layers.forEach((el) => {
            const speed = parseFloat(el.dataset.speed || "0");
            const rect = el.parentElement!.getBoundingClientRect();
            const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
            el.style.setProperty("--py", `${offset.toFixed(1)}px`);
          });
          hscroll.forEach((el) => {
            const dir = parseFloat(el.dataset.hscroll || "1");
            const rect = el.getBoundingClientRect();
            const shift = (rect.top - vh) * 0.35 * dir;
            el.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`;
          });
        }

        if (timeline) {
          const r = timeline.parentElement!.getBoundingClientRect();
          const p = Math.min(Math.max((vh * 0.6 - r.top) / r.height, 0), 1);
          timeline.style.transform = `scaleY(${p})`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // Cursor spotlight + magnetic tilt cards
    const spot = document.getElementById("cursor-spot");
    const onMove = (e: PointerEvent) => {
      if (spot) spot.style.transform = `translate3d(${e.clientX - 250}px, ${e.clientY - 250}px, 0)`;
    };
    window.addEventListener("pointermove", onMove);

    const tilts = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const tiltHandlers = tilts.map((card) => {
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        card.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
      };
      const leave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      return { card, move, leave };
    });

    return () => {
      io.disconnect();
      cio.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      tiltHandlers.forEach(({ card, move, leave }) => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  return (
    <>
      <div id="scroll-progress" aria-hidden />
      <div id="cursor-spot" aria-hidden />
    </>
  );
}
