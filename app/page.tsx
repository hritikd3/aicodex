import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Faq from "@/components/Faq";
import Enquiry from "@/components/Enquiry";
import Motion from "@/components/Motion";
import BrandWordmark from "@/components/BrandWordmark";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import {
  techStack, features, journey, mentors, testimonials,
  PHONE, PHONE_DISPLAY, WHATSAPP, CITY,
} from "@/lib/data";

function initials(name: string) {
  return name.replace(/^Mrs?\.\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default function Home() {
  const half = Math.ceil(testimonials.length / 2);
  const rows = [testimonials.slice(0, half), testimonials.slice(half)];

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Tech marquee */}
        <section className="tech-band" aria-label="Technologies you will learn">
          <p className="tech-label">Master the tools the industry is hiring for</p>
          <div className="marquee">
            <div className="marquee-track">
              {[...techStack, ...techStack].map((t, i) => (
                <span key={i} className="tech-pill">{t}</span>
              ))}
            </div>
          </div>
        </section>

        <Courses />

        <Projects />

        {/* Why AICodex — bento */}
        <section className="section why" id="why">
          <div className="parallax-blob" data-speed="0.18" aria-hidden />
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Why AICodex</span>
              <h2>We don&apos;t make you watch videos. <br /><span className="gradient-text">We make you build.</span></h2>
            </div>
            <div className="bento">
              {features.map((f, i) => (
                <div key={f.title} className={`bento-card ${f.big ? "big" : ""}`} data-reveal data-delay={i * 80} data-tilt>
                  <div className="bento-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <span className="bento-glow" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Big scroll-linked statement */}
        <section className="statement" aria-label="Our promise">
          <div className="statement-row" data-hscroll="-1">
            <span>Not tutorials.</span><span className="outline">Transformations.</span><span>Not tutorials.</span><span className="outline">Transformations.</span>
          </div>
          <div className="statement-row alt" data-hscroll="1">
            <span className="outline">Learn</span><span className="accent">✦ Build ✦</span><span className="outline">Get Hired</span><span className="accent">✦ Repeat ✦</span><span className="outline">Learn</span>
          </div>
        </section>

        {/* Journey timeline */}
        <section className="section journey" id="journey">
          <div className="container journey-grid">
            <div className="journey-sticky" data-reveal>
              <span className="kicker">Your journey</span>
              <h2>From <span className="gradient-text">zero</span> to offer letter in 5 steps.</h2>
              <p>A structured path with a mentor beside you at every turn — no guesswork, no getting lost in random YouTube playlists.</p>
              <a href="#enquire" className="btn btn-primary">Start step 01 today →</a>
            </div>
            <ol className="timeline">
              <span className="timeline-track" aria-hidden><span id="journey-line" /></span>
              {journey.map((j, i) => (
                <li key={j.step} data-reveal data-delay={i * 60}>
                  <span className="t-step">{j.step}</span>
                  <div>
                    <h3>{j.title}</h3>
                    <p>{j.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Outcome band */}
        <section className="outcomes">
          <div className="outcomes-bg" data-speed="-0.2" aria-hidden />
          <div className="container outcomes-inner">
            <div data-reveal>
              <h2>Results that speak <span className="orange">louder</span> than ads.</h2>
              <p>Our learners don&apos;t just finish courses — they change careers.</p>
            </div>
            <div className="outcome-stats">
              <div data-reveal data-delay="0"><b><span data-count="3.5">0</span>x</b><small>average salary jump for career switchers</small></div>
              <div data-reveal data-delay="100"><b><span data-count="40">0</span>+</b><small>live projects across all tracks</small></div>
              <div data-reveal data-delay="200"><b><span data-count="1200">0</span>+</b><small>mock interviews conducted</small></div>
              <div data-reveal data-delay="300"><b><span data-count="24">0</span>h</b><small>doubt resolution promise</small></div>
            </div>
          </div>
        </section>

        <Certifications />

        {/* Mentors */}
        <section className="section mentors" id="mentors">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Learn from the best</span>
              <h2>Mentors who&apos;ve <span className="gradient-text">built it</span>, not just read it.</h2>
            </div>
            <div className="mentor-grid">
              {mentors.map((m, i) => (
                <div key={m.name} className="mentor-card" data-reveal data-delay={i * 90} data-tilt>
                  <div className="mentor-avatar" style={{ ["--h" as string]: m.hue }}>
                    <span>{initials(m.name)}</span>
                  </div>
                  <h3>{m.name}</h3>
                  <p className="mentor-role">{m.role}</p>
                  <span className="mentor-exp">{m.exp}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section stories" id="stories">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="kicker">Success stories</span>
              <h2>Real learners. <span className="gradient-text">Real comebacks.</span></h2>
              <p>Students, professionals and parents from Indore share what changed for them.</p>
            </div>
            <figure className="featured-quote" data-reveal>
              <span className="big-quote" aria-hidden>“</span>
              <blockquote>
                I failed two campus interviews before AICodex. Six months, twelve projects and countless mock
                interviews later, I walked into my third one knowing I&apos;d get it — and I did.
              </blockquote>
              <figcaption>
                <span className="t-avatar">AP</span>
                <div><strong>Aditya Patel</strong><small>AI & ML Career Track • Now ML Engineer</small></div>
              </figcaption>
            </figure>
          </div>
          {rows.map((row, r) => (
            <div key={r} className={`t-marquee ${r === 1 ? "reverse" : ""}`}>
              <div className="t-track">
                {[...row, ...row].map((t, i) => (
                  <article key={i} className="t-card">
                    <div className="stars">★★★★★</div>
                    <p>“{t.text}”</p>
                    <div className="t-person">
                      <span className="t-avatar">{initials(t.name)}</span>
                      <div><strong>{t.name}</strong><small>{t.course} • {t.role}</small></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Campus */}
        <section className="section campus" id="campus">
          <div className="container campus-grid">
            <div data-reveal>
              <span className="kicker">Visit us</span>
              <h2>A real lab in the <span className="gradient-text">heart of Indore.</span></h2>
              <p>Walk in for a free counselling session, meet the mentors, and sit in on a live class. Bring your questions — and your curiosity.</p>
              <ul className="contact-list">
                <li><span>📍</span><div><strong>AICodex Academy</strong><small>{CITY}</small></div></li>
                <li><span>📞</span><div><strong><a href={`tel:+91${PHONE}`}>{PHONE_DISPLAY}</a></strong><small>Mon–Sat, 9 AM – 8 PM</small></div></li>
                <li><span>💬</span><div><strong><a href={WHATSAPP} target="_blank" rel="noreferrer">Chat on WhatsApp</a></strong><small>Quick replies on fees & batches</small></div></li>
              </ul>
            </div>
            <div className="map-card" data-reveal data-delay="120">
              <iframe
                title="AICodex Academy, Indore"
                src="https://www.google.com/maps?q=Indore,+Madhya+Pradesh&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq" id="faq">
          <div className="container faq-grid">
            <div className="section-head left" data-reveal>
              <span className="kicker">FAQs</span>
              <h2>Questions? <span className="gradient-text">Answered.</span></h2>
              <p>Still unsure? Call us on <a href={`tel:+91${PHONE}`}>{PHONE_DISPLAY}</a> — a real human picks up.</p>
            </div>
            <Faq />
          </div>
        </section>

        {/* CTA / enquiry */}
        <section className="cta" id="enquire">
          <div className="cta-orb" data-speed="0.25" aria-hidden />
          <div className="container cta-grid">
            <div className="cta-copy" data-reveal>
              <h2>Your AI career starts with <span className="orange">one free class.</span></h2>
              <p>Limited seats per batch so every learner gets real mentor time. Reserve yours today.</p>
              <ul className="cta-checks">
                <li>Free demo class & career counselling</li>
                <li>Offline in Indore or live online</li>
                <li>No-cost EMI & scholarships</li>
              </ul>
              <div className="cta-call">
                <a href={`tel:+91${PHONE}`} className="btn btn-light btn-lg">📞 Call {PHONE_DISPLAY}</a>
              </div>
            </div>
            <div data-reveal data-delay="150"><Enquiry /></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Image src="/logo-clear.png" alt="AICodex Academy" width={200} height={49} className="footer-logo" />
            <p>Indore&apos;s AI-first coding institute. We turn curious learners into confident builders.</p>
          </div>
          <div>
            <h4>Courses</h4>
            <a href="#courses">AI & Machine Learning</a>
            <a href="#courses">Full-Stack Development</a>
            <a href="#courses">Generative AI & LLMs</a>
            <a href="#courses">Data Science</a>
            <a href="#courses">Young Coders</a>
          </div>
          <div>
            <h4>Academy</h4>
            <a href="#why">Why AICodex</a>
            <a href="#mentors">Mentors</a>
            <a href="#stories">Success Stories</a>
            <a href="#faq">FAQs</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:+91${PHONE}`}>{PHONE_DISPLAY}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
            <span>{CITY}</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 AICodex Academy. All rights reserved.</span>
          <span>Made with ♥ in Indore</span>
        </div>
        <BrandWordmark />
      </footer>

      <div className="fab">
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="fab-wa" aria-label="WhatsApp">💬</a>
        <a href={`tel:+91${PHONE}`} className="fab-call" aria-label="Call">📞</a>
      </div>

      <Motion />
    </>
  );
}
