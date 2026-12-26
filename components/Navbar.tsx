"use client";

import Image from "next/image";
import { useState } from "react";
import { PHONE, PHONE_DISPLAY } from "@/lib/data";

const links = [
  { href: "/#courses", label: "Courses" },
  { href: "/#why", label: "Why AICodex" },
  { href: "/#journey", label: "Journey" },
  { href: "/#mentors", label: "Mentors" },
  { href: "/#stories", label: "Success Stories" },
  { href: "/#campus", label: "Campus" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topstrip">
        <div className="marquee-inner">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              🚀 New AI batches starting January 2027 &nbsp;•&nbsp; 🎓 Free demo class, online or at our centre &nbsp;•&nbsp;
              📞 Call {PHONE_DISPLAY} &nbsp;•&nbsp; 💸 No-cost EMI & merit scholarships available &nbsp;•&nbsp;
            </span>
          ))}
        </div>
      </div>
      <header id="site-nav" className={`nav ${open ? "open" : ""}`}>
        <div className="container nav-inner">
          <a href="/#top" className="brand" aria-label="AICodex Academy home">
            <Image src="/logo-clear.png" alt="AICodex Academy" width={196} height={48} priority />
          </a>
          <nav className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href={`tel:+91${PHONE}`}>
              <span className="pulse-dot" /> {PHONE_DISPLAY}
            </a>
            <a className="btn btn-primary btn-sm" href="#enquire">
              Book Free Demo
            </a>
            <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
