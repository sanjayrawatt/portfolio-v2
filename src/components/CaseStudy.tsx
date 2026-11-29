import type { CSSProperties } from "react";
import { caseSteps } from "../data/work";
import { container, sectionLede, sectionTitle } from "../lib/ui";

const bars = [
  { label: "Before", value: "3.5–8 s", width: "100%", tone: "bg-[#d9442f] text-white" },
  { label: "After", value: "<300 ms", width: "4%", tone: "bg-accent text-accent-ink" },
] as const;

export function CaseStudy() {
  return (
    <section id="impact" className="bg-alt py-28 md:py-36">
      <div className={container}>
        <h2 className={sectionTitle}>8 seconds to under 300 ms.</h2>
        <p className={sectionLede}>
          The booking dashboard at RxMen pushed production MySQL above 90% CPU. I rewrote the query behind it.
        </p>

        <div className="cmp mt-14 grid gap-6" role="img" aria-label="Listing time: 3.5 to 8 seconds before, under 300 milliseconds after">
          {bars.map((bar) => (
            <div key={bar.label} className="grid items-center gap-2 md:grid-cols-[120px_1fr] md:gap-5">
              <span className="font-medium text-muted">{bar.label}</span>
              <div
                className={`cmp-bar flex h-14 min-w-[150px] items-center whitespace-nowrap rounded-2xl px-5 text-xl font-bold ${bar.tone}`}
                style={{ "--w": bar.width } as CSSProperties}
              >
                {bar.value}
              </div>
            </div>
          ))}
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {caseSteps.map((step) => (
            <li key={step.title} className="border-t border-line pt-4">
              <h3 className="text-lg font-semibold tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-1 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-muted">Database CPU went from 90%+ back to normal.</p>
      </div>
    </section>
  );
}
