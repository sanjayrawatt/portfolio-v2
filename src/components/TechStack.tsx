import { skillGroups, tools } from "../data/stack";
import { container, sectionLede, sectionTitle } from "../lib/ui";

export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="bg-bg py-28 md:py-36">
      <div className={container}>
        <h2 id="stack-title" className={sectionTitle}>
          Tech stack
        </h2>
        <p className={sectionLede}>What I use every day at work, plus everything else I’ve worked with.</p>

        <ul className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {tools.map((tool) => (
            <li key={tool.name} className="flex flex-col items-center gap-3 rounded-[22px] bg-alt px-3 py-6">
              <img
                src={tool.logo}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                className={`size-10 object-contain ${tool.mono ? "logo-mono" : ""} ${tool.darkLogo ? "only-light" : ""}`}
              />
              {tool.darkLogo && (
                <img src={tool.darkLogo} alt="" width={40} height={40} loading="lazy" className="only-dark size-10 object-contain" />
              )}
              <span className="text-sm font-medium">{tool.name}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-14 divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-3 py-5 md:grid-cols-[200px_1fr] md:gap-8">
              <dt className="font-semibold">{group.title}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-line px-3 py-1 text-[15px] text-muted">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
