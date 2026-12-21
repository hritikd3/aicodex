"use client";

import { useEffect, useRef } from "react";

/**
 * Giant footer wordmark. The letters sit almost invisible against the
 * background and a soft light sweeps across them; on hover the light
 * follows the cursor. It rises into view when scrolled to.
 */
export default function BrandWordmark({ text = "AICodex" }: { text?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    };
    const enter = () => el.classList.add("tracking");
    const leave = () => {
      el.classList.remove("tracking");
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="brand-mark" ref={ref} aria-hidden>
      <span className="brand-mark-text">{text}</span>
    </div>
  );
}
