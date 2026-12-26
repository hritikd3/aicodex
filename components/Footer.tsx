import Image from "next/image";
import BotIcon from "@/components/BotIcon";
import BrandWordmark from "@/components/BrandWordmark";
import { coursePages } from "@/lib/courses";
import { ADDRESS, PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/data";

/** Site footer plus the floating WhatsApp and call buttons. */
export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Image src="/logo-clear.png" alt="AICodex Academy" width={200} height={49} className="footer-logo" />
            <p>An AI-first coding institute for learners worldwide. We turn curious learners into confident builders.</p>
          </div>
          <div>
            <h4>Courses</h4>
            {coursePages.map((c) => <a key={c.slug} href={`/courses/${c.slug}`}>{c.name}</a>)}
            <a href="/#courses">All courses</a>
          </div>
          <div>
            <h4>Academy</h4>
            <a href="/#why">Why AICodex</a>
            <a href="/#mentors">Mentors</a>
            <a href="/#stories">Success Stories</a>
            <a href="/#faq">FAQs</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:+91${PHONE}`}>{PHONE_DISPLAY}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
            <span>{ADDRESS}</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 AICodex Academy. All rights reserved.</span>
          <span>Made with ♥ for learners everywhere</span>
        </div>
        <BrandWordmark />
      </footer>

      <div className="fab">
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="fab-wa" aria-label="Chat on WhatsApp"><BotIcon /></a>
        <a href={`tel:+91${PHONE}`} className="fab-call" aria-label="Call">📞</a>
      </div>
    </>
  );
}
