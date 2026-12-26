/** Friendly AI-assistant face used on the floating WhatsApp button. */
export default function BotIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M16 8V4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="3.5" r="2" fill="currentColor" />
      <rect x="1.5" y="14" width="3" height="7" rx="1.5" fill="currentColor" />
      <rect x="27.5" y="14" width="3" height="7" rx="1.5" fill="currentColor" />
      <path d="M11 8h10a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-4l-5 4v-4h-1a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5Z" fill="currentColor" />
      <g className="bot-eyes" fill="#0b7a3b">
        <circle cx="12" cy="15.5" r="2" />
        <circle cx="20" cy="15.5" r="2" />
      </g>
      <path d="M12.5 20.5c2 1.7 5 1.7 7 0" stroke="#0b7a3b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
