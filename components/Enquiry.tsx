"use client";

import { useState } from "react";
import { courseTracks, PHONE } from "@/lib/data";

const allCourses = Object.values(courseTracks).flatMap((t) => t.courses.map((c) => c.title));

export default function Enquiry({ course = allCourses[0] }: { course?: string }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="enquiry-form"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const msg =
          `Hi AICodeX Academy! I'd like to book a free masterclass.\n` +
          `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nI am a: ${d.get("who")}\nInterested in: ${d.get("course")}`;
        window.open(`https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
        setSent(true);
      }}
    >
      <h3>Book your free masterclass</h3>
      <p className="muted">Our counsellor will call you back within 24 hours.</p>
      <label>
        Full name
        <input name="name" required placeholder="Your name" />
      </label>
      <label>
        Mobile number
        <input name="phone" required type="tel" pattern="[0-9+ ]{10,14}" placeholder="10-digit mobile" />
      </label>
      <div className="row2">
        <label>
          I am a
          <select name="who" defaultValue="College Student">
            <option>College Student</option>
            <option>Working Professional</option>
            <option>School Student</option>
            <option>Parent</option>
          </select>
        </label>
        <label>
          Course
          <select name="course" defaultValue={course}>
            {allCourses.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <button type="submit" className="btn btn-primary btn-lg btn-block">
        {sent ? "✅ Opening WhatsApp…" : "Book Free Masterclass →"}
      </button>
      <small className="muted center">By submitting you agree to be contacted by AICodeX Academy.</small>
    </form>
  );
}
