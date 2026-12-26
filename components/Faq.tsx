"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";

export default function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <div key={f.q} className={`faq-item ${open === i ? "open" : ""}`} data-reveal data-delay={i * 60}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span>{f.q}</span>
            <i className="faq-plus" />
          </button>
          <div className="faq-a">
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
