import Image from "next/image";
import CertSlider from "@/components/CertSlider";
import { featuredCertificate as fc, externalCertificates, certPrep } from "@/lib/data";

function CertificatePreview() {
  return (
    <div className="cert-paper">
      <div className="cert-border">
        <div className="cert-top">
          <Image src="/logo-clear.png" alt="AICodeX Academy" width={150} height={37} />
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
        </div>
      </div>
    </div>
  );
}

function CertCopy({ kicker, title, text, points }: { kicker: string; title: string; text: string; points: string[] }) {
  return (
    <div className="cert-copy">
      <span className="cert-kicker">{kicker}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <ul>
        {points.map((pt) => (
          <li key={pt}><span aria-hidden>✓</span>{pt}</li>
        ))}
      </ul>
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
          <CertSlider labels={["AICodeX", ...externalCertificates.map((x) => x.issuer)]}>
            <div style={{ display: "contents" }}>
              <div className="cert-frame" data-tilt>
                {fc.image ? (
                  <Image src={fc.image} alt={fc.imageAlt ?? fc.title} width={1650} height={1170} className="cert-img" />
                ) : (
                  <CertificatePreview />
                )}
                <span className="cert-shine" aria-hidden />
              </div>
              <CertCopy {...fc} />
            </div>
            {externalCertificates.map((x) => (
              <div key={x.issuer} style={{ display: "contents" }}>
                <div className="cert-frame" data-tilt>
                  <Image src={x.image} alt={`Sample ${x.issuer} certificate: ${x.title}`} width={x.width} height={x.height} className="cert-img" />
                </div>
                <CertCopy kicker={`Sample from ${x.issuer}`} title={x.title} text={x.text} points={x.points} />
              </div>
            ))}
          </CertSlider>
        </div>
        <p className="cert-note">IBM, Microsoft and Google certificates are samples. Those organisations issue them to people who complete their own course or exam.</p>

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
