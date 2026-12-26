import type { CourseSlug } from "@/lib/courses";

/** Hero illustration showing the kind of thing each course teaches you to make. */
const layers = [[60, 120, 180, 240], [40, 95, 150, 205, 260], [70, 125, 180, 235], [115, 190]];
const xs = [40, 150, 260, 370];

function Network() {
  const lines = layers.slice(0, -1).flatMap((l, i) =>
    l.flatMap((y, a) => layers[i + 1].map((y2, b) => ({ y, y2, x: xs[i], x2: xs[i + 1], hot: (a + b * 2 + i) % 5 === 0 })))
  );
  return (
    <>
      <svg viewBox="0 0 410 300" className="cv-net">
        {lines.map((l, i) => (
          <line key={i} x1={l.x} y1={l.y} x2={l.x2} y2={l.y2} className={l.hot ? "hot" : ""} style={{ animationDelay: `${(i % 7) * 0.3}s` }} />
        ))}
        {layers.flatMap((l, i) => l.map((y, j) => <circle key={`${i}-${j}`} cx={xs[i]} cy={y} r="11" className={i === 3 && j === 0 ? "hot" : ""} />))}
      </svg>
      <div className="cv-row"><span>Leaf blight</span><i><b style={{ width: "94%" }} /></i><span>94%</span></div>
      <div className="cv-row dim"><span>Healthy</span><i><b style={{ width: "6%" }} /></i><span>6%</span></div>
    </>
  );
}

function RagChat() {
  return (
    <div className="cv-chat">
      <p className="me">How many days do I have to return an order?</p>
      <div className="cv-src"><span>Searching 214 pages</span><em>returns-policy.pdf, p. 4</em><em>faq.pdf, p. 2</em></div>
      <p className="ai">You have 14 days from delivery, as long as the item is unused. <sup>[p. 4]</sup></p>
      <p className="me">Email that to the customer.</p>
      <p className="ai">Draft ready. Shall I send it?</p>
    </div>
  );
}

function Dashboard() {
  const bars = [52, 66, 60, 78, 71, 92, 104, 98, 124, 138];
  return (
    <>
      <pre className="cv-code">{`SELECT month, SUM(amount) AS sales\nFROM   orders\nGROUP  BY month;`}</pre>
      <svg viewBox="0 0 410 190" className="cv-chart">
        {[40, 90, 140].map((y) => <line key={y} x1="0" x2="410" y1={y} y2={y} />)}
        {bars.map((h, i) => <rect key={i} x={i * 41 + 7} y={180 - h} width="27" height={h} rx="5" className={i === 9 ? "hot" : ""} style={{ animationDelay: `${i * 70}ms` }} />)}
        <polyline points={bars.map((h, i) => `${i * 41 + 20},${166 - h}`).join(" ")} />
      </svg>
      <p className="cv-note">Repeat customers drove most of the rise.</p>
    </>
  );
}

function FirstCode() {
  return (
    <>
      <pre className="cv-code big">
        <span>name</span>{` = input("What's your name? ")\n`}
        <span>mood</span>{` = input("How are you? ")\n\n`}
        <b>if</b>{` "good" in mood:\n    print("Yay! High five,", name)\n`}
        <b>else</b>{`:\n    print("Let's play a game!")`}
      </pre>
      <div className="cv-chat">
        <p className="ai">What&apos;s your name?</p><p className="me">Hritik</p>
        <p className="ai">How are you?</p><p className="me">good!</p>
        <p className="ai">Yay! High five, Hritik</p>
      </div>
    </>
  );
}

const visuals: Record<CourseSlug, { file: string; body: React.ReactNode }> = {
  "ai-machine-learning": { file: "leaf_classifier.py", body: <Network /> },
  "generative-ai": { file: "support_agent", body: <RagChat /> },
  "data-science": { file: "monthly_sales", body: <Dashboard /> },
  "python-ai-basics": { file: "my_first_bot.py", body: <FirstCode /> },
};

export default function CourseVisual({ slug }: { slug: CourseSlug }) {
  const v = visuals[slug];
  return (
    <div className="cv" aria-hidden>
      <div className="cv-bar"><i /><i /><i /><span>{v.file}</span></div>
      <div className="cv-body">{v.body}</div>
    </div>
  );
}
