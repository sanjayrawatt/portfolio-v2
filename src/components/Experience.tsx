import type { CSSProperties } from "react";
import { education, roles } from "../data/work";
import { container, sectionTitle } from "../lib/ui";

export function Experience() {
  return (
    <section id="experience" className="bg-bg py-28 md:py-36">
      <div className={container}>
        <h2 className={sectionTitle}>Experience</h2>
        <div className="mt-14 grid gap-6">
          {roles.map((role, i) => (
            <article
              key={`${role.company}-${role.title}`}
              style={{ "--i": i } as CSSProperties}
              className="stack-card grid gap-8 rounded-[28px] border border-line bg-alt p-7 shadow-[0_-16px_40px_-30px_rgb(0_0_0/0.22)] md:grid-cols-[1fr_1.3fr] md:p-10"
            >
              <div>
                <p className="font-semibold text-accent">{role.period}</p>
                <h3 className="mt-2 text-[clamp(26px,3vw,36px)] font-bold leading-[1.08] tracking-[-0.03em]">{role.title}</h3>
                <p className="mt-1.5 text-muted">
                  {role.company}, {role.place}
                </p>
              </div>
              <ul className="grid list-disc gap-2.5 self-center pl-5 marker:text-muted">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-1 border-t border-line pt-6 md:grid-cols-[1fr_1.3fr] md:gap-8">
          <p className="font-semibold text-muted">Education</p>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p>
              <span className="font-semibold">{education.degree}</span>
              <span className="text-muted">, {education.school}</span>
            </p>
            <p className="text-muted">{education.period}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
