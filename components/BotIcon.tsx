import Image from "next/image";

/** AI assistant face for the floating WhatsApp button, with a small green chat badge. */
export default function BotIcon() {
  return (
    <>
      <Image src="/ai-assistant.jpg" alt="" width={72} height={72} className="bot-face" />
      <span className="bot-badge" aria-hidden>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4c-5 0-9 3.3-9 7.4 0 2.3 1.300 4.400 3.300 5.700L5.500 20.500l4-1.900c.8.2 1.600.2 2.500.2 5 0 9-3.300 9-7.400S17 4 12 4Z" /></svg>
      </span>
    </>
  );
}
