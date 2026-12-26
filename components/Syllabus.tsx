"use client";

import { useEffect } from "react";
import type { Module } from "@/lib/courses";

/** Full module list. Links to #module-N anywhere on the page open that module. */
export default function Syllabus({ modules }: { modules: Module[] }) {
  useEffect(() => {
    const show = (hash: string) => {
      const el = /^#module-\d+$/.test(hash) ? document.querySelector<HTMLDetailsElement>(hash) : null;
      if (el) el.open = true;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#module-"]');
      if (a) show(a.getAttribute("href")!);
    };
    show(window.location.hash);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="syl">
      {modules.map((m, i) => (
        <details key={m.title} id={`module-${i + 1}`} className="syl-item" open={i === 0}>
          <summary>
            <span className="syl-n">{i + 1}</span>
            <span className="syl-title"><strong>{m.title}</strong><small>{m.weeks} weeks</small></span>
            <i className="faq-plus" />
          </summary>
          <div className="syl-body">
            <ul>{m.topics.map((t) => <li key={t}>{t}</li>)}</ul>
            <p><small>You build</small>{m.build}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
