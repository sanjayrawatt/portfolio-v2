import { projects, type Project } from "../data/projects";
import { site } from "../data/site";
import { container, external, sectionLede, sectionTitle } from "../lib/ui";
import { IconArrowUpRight, IconGithub } from "./Icons";

function Links({ project }: { project: Project }) {
  return (
    <p className="flex gap-4 text-[15px] font-medium text-accent">
      {project.live && (
        <a href={project.live} {...external} className="inline-flex items-center gap-1 hover:underline">
          Live <IconArrowUpRight className="size-3.5" />
          <span className="sr-only">site for {project.name}</span>
        </a>
      )}
      <a href={project.code} {...external} className="inline-flex items-center gap-1 hover:underline">
        Code <IconArrowUpRight className="size-3.5" />
        <span className="sr-only">for {project.name}</span>
      </a>
    </p>
  );
}

export function Projects() {
  const withShot = projects.filter((p) => p.shot);
  const others = projects.filter((p) => !p.shot);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-alt py-28 md:py-36">
      <div className={container}>
        <h2 id="projects-title" className={sectionTitle}>
          Side projects
        </h2>
        <p className={sectionLede}>Things I designed, built and shipped on my own, outside work.</p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {withShot.map((project) => (
            <li key={project.name} className="flex flex-col overflow-hidden rounded-[24px] bg-card">
              {project.shot && (
                <div className="relative mx-4 mt-4 aspect-video overflow-hidden rounded-xl border border-line">
                  <img
                    src={project.shot.small}
                    srcSet={`${project.shot.small} 960w, ${project.shot.large} 1800w`}
                    sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw"
                    width={1800}
                    height={1125}
                    alt={`${project.name} home page`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-5 pt-4">
                <h3 className="text-lg font-bold tracking-[-0.015em]">{project.name}</h3>
                <p className="text-[15px] leading-snug text-muted">{project.tagline}</p>
                <p className="text-[13px] text-muted">{project.stack.slice(0, 4).join(", ")}</p>
                <div className="mt-auto pt-2">
                  <Links project={project} />
                </div>
              </div>
            </li>
          ))}

          <li className="flex flex-col justify-between gap-6 rounded-[24px] bg-card p-6">
            <div>
              <IconGithub className="size-8" />
              <h3 className="mt-4 text-lg font-bold tracking-[-0.015em]">More on GitHub</h3>
            </div>
            <ul className="grid gap-3">
              {others.map((project) => (
                <li key={project.name}>
                  <a href={project.code} {...external} className="group block">
                    <span className="inline-flex items-center gap-1 font-semibold group-hover:underline">
                      {project.name} <IconArrowUpRight className="size-3.5 text-muted" />
                    </span>
                    <span className="block text-[14px] leading-snug text-muted">{project.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={site.links.github} {...external} className="inline-flex items-center gap-1 text-[15px] font-medium text-accent hover:underline">
              All repositories <IconArrowUpRight className="size-3.5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
