import type { Mentor } from "@/lib/data";

export function initials(name: string) {
  return name.replace(/^Mrs?\.\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default function MentorCard({ m, delay = 0 }: { m: Mentor; delay?: number }) {
  return (
    <div className="mentor-card" data-reveal data-delay={delay} data-tilt>
      <div className="mentor-avatar" style={{ ["--h" as string]: m.hue }}>
        <span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : initials(m.name)}
        </span>
      </div>
      <h3>{m.name}</h3>
      <p className="mentor-role">{m.role}</p>
      <span className="mentor-exp">{m.exp}</span>
      <p className="mentor-bio">{m.bio}</p>
      <a className="mentor-link" href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn profile ↗</a>
    </div>
  );
}
