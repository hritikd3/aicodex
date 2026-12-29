import Image from "next/image";
import { companies } from "@/lib/data";

/** Well-known employers that hire for the skills we teach. Edit the list in lib/data.ts. */
export default function Companies() {
  return (
    <section className="companies" aria-labelledby="companies-h">
      <div className="container">
        <h2 id="companies-h" data-reveal>Learn the skills <span className="gradient-text">top companies</span> hire for</h2>
        <ul data-reveal data-delay="100">
          {companies.map((c) => (
            <li key={c.name}><Image src={c.logo} alt={c.name} width={c.width} height={c.height} /></li>
          ))}
        </ul>
        {/* <small>Examples of companies that hire for software, data and AI roles. Logos belong to their owners and do not imply a partnership.</small> */}
      </div>
    </section>
  );
}
