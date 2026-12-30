import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Faq from "@/components/Faq";
import Enquiry from "@/components/Enquiry";
import MentorCard from "@/components/MentorCard";
import CourseVisual from "@/components/CourseVisual";
import Syllabus from "@/components/Syllabus";
import { coursePages, getCoursePage, type CourseSlug } from "@/lib/courses";
import { courseTracks, featuredCertificate, mentors, PHONE, PHONE_DISPLAY } from "@/lib/data";

const catalogue = Object.values(courseTracks).flatMap((t) => t.courses);

export function courseMetadata(slug: CourseSlug): Metadata {
  const c = getCoursePage(slug);
  return { title: `${c.name} Course - AICodeX Academy`, description: c.metaDescription };
}

/** Shared layout for every course page. Content lives in lib/courses.ts. */
export default function CoursePage({ slug }: { slug: CourseSlug }) {
  const c = getCoursePage(slug);
  const info = catalogue.find((x) => x.slug === slug)!;
  const team = c.mentors.flatMap((n) => mentors.find((m) => m.name === n) ?? []);
  const weeks = c.modules.reduce((n, m) => n + m.weeks, 0);

  return (
    <>
      <Navbar />
      <main className="cp" id="top">
        <section className="cp-hero">
          <div className="container cp-hero-grid">
            <div>
              <nav className="cp-crumb" aria-label="Breadcrumb"><a href="/#courses">Courses</a> / <span>{c.name}</span></nav>
              <h1>{c.headline[0]} <span className="gradient-text">{c.headline[1]}</span></h1>
              <p className="cp-lead">{c.lead}</p>
              <div className="cp-actions">
                <a href="#enquire" className="btn btn-primary btn-lg">Book a Free Masterclass</a>
                <a href="#syllabus" className="btn btn-ghost btn-lg">See full syllabus</a>
              </div>
            </div>
            <CourseVisual slug={c.slug} />
          </div>
          <div className="container">
            <dl className="cp-facts">
              <div><dt>Course</dt><dd>{info.title}</dd></div>
              <div><dt>Duration</dt><dd>{info.duration}</dd></div>
              <div><dt>Classes</dt><dd>{info.mode}</dd></div>
              <div><dt>Level</dt><dd>{info.level}</dd></div>
            </dl>
          </div>
        </section>

        {/* Small module snapshot */}
        <section className="cp-snap" aria-labelledby="snap-h">
          <div className="container">
            <div className="cp-snap-head">
              <h2 id="snap-h">The course at a glance</h2>
              <p>{c.modules.length} modules over {weeks} weeks. Tap one to see what is inside.</p>
            </div>
            <ol className="cp-path">
              {c.modules.map((m, i) => (
                <li key={m.title}><a href={`#module-${i + 1}`}><span>{i + 1}</span><strong>{m.short}</strong><small>{m.weeks} weeks</small></a></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="container cp-split">
            <div className="cp-side" data-reveal>
              <h2>What you will be able to do</h2>
              <div className="cp-fit">
                <h3>This course is for</h3>
                <ul>{c.audience.map((a) => <li key={a}>{a}</li>)}</ul>
                <p>{c.needs}</p>
              </div>
            </div>
            <div className="cp-outcomes">
              {c.outcomes.map((o, i) => (
                <div key={o.title} data-reveal data-delay={i * 70}><h3>{o.title}</h3><p>{o.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section cp-build">
          <div className="container">
            <h2 data-reveal>Projects you will build</h2>
            <div className="cp-projects">
              {c.projects.map((p, i) => (
                <article key={p.title} data-reveal data-delay={i * 90}><h3>{p.title}</h3><p>{p.text}</p><small>{p.skills}</small></article>
              ))}
            </div>
            <div className="cp-tools" data-reveal>
              <h3>Tools you will use</h3>
              <ul>{c.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        {team.length > 0 && (
          <section className="section">
            <div className="container cp-team">
              <div data-reveal>
                <h2>Learn from people who do this work</h2>
                <p>Ask questions live, get your code reviewed and hear how it is done on real projects.</p>
              </div>
              {team.map((m, i) => <MentorCard key={m.name} m={m} delay={i * 90} />)}
            </div>
          </section>
        )}

        {/* Full modules */}
        <section className="section cp-syllabus" id="syllabus">
          <div className="container cp-split">
            <div className="cp-side" data-reveal>
              <h2>Full syllabus, module by module</h2>
              <p>Every module ends with something you have made yourself.</p>
              <div className="cp-cert">
                <h3>{featuredCertificate.title}</h3>
                <ul>{featuredCertificate.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </div>
            <Syllabus modules={c.modules} />
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="container faq-grid">
            <div className="section-head left" data-reveal>
              <h2>Before you <span className="gradient-text">decide</span></h2>
              <p>Something else on your mind? Call us on <a href={`tel:+91${PHONE}`}>{PHONE_DISPLAY}</a>.</p>
            </div>
            <Faq items={c.faqs} />
          </div>
        </section>

        <section className="cp-more" aria-labelledby="more-h">
          <div className="container">
            <h2 id="more-h">Other courses</h2>
            <div>{coursePages.filter((x) => x.slug !== c.slug).map((x) => <a key={x.slug} href={`/courses/${x.slug}`}>{x.name}<span aria-hidden>→</span></a>)}</div>
          </div>
        </section>

        <section className="cta" id="enquire">
          <div className="cta-orb" data-speed="0.25" aria-hidden />
          <div className="container cta-grid">
            <div className="cta-copy" data-reveal>
              <h2>Try {c.name} <span className="orange">free first.</span></h2>
              <p>Attend a masterclass, meet a mentor and decide after that. No payment, no pressure.</p>
              <ul className="cta-checks">
                <li>Free masterclass & career counselling</li>
                <li>{info.duration}, {info.mode.toLowerCase()}</li>
                <li>No-cost EMI & scholarships</li>
              </ul>
              <div className="cta-call"><a href={`tel:+91${PHONE}`} className="btn btn-light btn-lg">📞 Call {PHONE_DISPLAY}</a></div>
            </div>
            <div data-reveal data-delay="150"><Enquiry course={info.title} /></div>
          </div>
        </section>
      </main>
      <Footer />
      <Motion />
    </>
  );
}
