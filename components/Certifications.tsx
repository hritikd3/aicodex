import Image from "next/image";
import { featuredCertificate as fc, certPrep } from "@/lib/data";

function CertificatePreview() {
  return (
    <div className="cert-paper">
      <div className="cert-border">
        <div className="cert-top">
          <Image src="/logo-clear.png" alt="AICodex Academy" width={150} height={37} />
          <span className="cert-id">ID: AICX-2026-0001</span>
        </div>
        <p className="cert-heading">Certificate of Completion</p>
        <p className="cert-small">This is to certify that</p>
        <p className="cert-name">Your Name Here</p>
        <p className="cert-small">has successfully completed the</p>
        <p className="cert-course">AI &amp; Machine Learning Career Track</p>
        <div className="cert-foot">
          <div>
            <span className="cert-line" />
            <small>Date of completion</small>
          </div>
          <div className="cert-seal" aria-hidden>
            <span>AICODEX<br />CERTIFIED</span>
          </div>
          <div>
            <span className="cert-line" />
            <small>Director, AICodex Academy</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section className="section certs" id="certification">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="kicker">Certification</span>
          <h2>Learn it. Build it. <span className="gradient-text">Get certified.</span></h2>
          <p>Walk out with a certificate recruiters can trust and the skills to clear industry exams.</p>
        </div>

        <div className="cert-panel" data-reveal>
          <div className="cert-panel-glow" aria-hidden />
          <div className="cert-frame" data-tilt>
            {fc.image ? (
              <Image src={fc.image} alt={fc.imageAlt ?? fc.title} width={1650} height={1170} className="cert-img" />
            ) : (
              <CertificatePreview />
            )}
            <span className="cert-shine" aria-hidden />
          </div>

          <div className="cert-copy">
            <span className="cert-kicker">{fc.kicker}</span>
            <h3>{fc.title}</h3>
            <p>{fc.text}</p>
            <ul>
              {fc.points.map((pt) => (
                <li key={pt}><span aria-hidden>✓</span>{pt}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cert-prep-head" data-reveal>
          <h3>Industry certifications our tracks prepare you for</h3>
        </div>
        <div className="cert-grid">
          {certPrep.map((c, i) => (
            <article
              key={c.name}
              className="cert-card"
              data-reveal
              data-delay={i * 90}
              data-tilt
              style={{ "--brand": c.color } as React.CSSProperties}
            >
              <div className="cert-hex"><span>{c.badge ?? c.provider}</span></div>
              <small className="cert-provider">{c.provider}{c.code ? ` · ${c.code}` : ""}</small>
              <h4>{c.name}</h4>
              <span className="cert-track">{c.track}</span>
              <span className="bento-glow" aria-hidden />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
