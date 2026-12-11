import { EDUCATION } from "@/data/content";
import { Rise, SectionHead } from "./Reveal";

export default function Education() {
  return (
    <section id="education" data-testid="education-track" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
      <SectionHead left="Where I built my foundation" right={`${EDUCATION.length} degrees`} />
      <ul className="grid md:grid-cols-2">
        {EDUCATION.map((d, i) => (
          <li key={d.title} className={`border-b hair py-8 ${i === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}>
            <Rise delay={i * 0.08}>
              <p className="label">{d.when}</p>
              <h3 className="mt-3 font-display text-3xl font-medium uppercase leading-none tracking-tight md:text-[2.6rem]">{d.title}</h3>
              <p className="mt-3 text-lg">{d.org}</p>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}
