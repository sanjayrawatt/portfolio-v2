import { site } from "../data/site";
import { container, external, pill } from "../lib/ui";

export function Hero() {
  return (
    <section className="bg-stage pb-14 pt-40 text-center text-stage-ink md:pt-48">
      <div className={`${container} hero-rise`}>
        <h1 className="hero-title mx-auto max-w-[11ch] text-[clamp(52px,9.6vw,124px)] font-extrabold leading-[0.95] tracking-[-0.045em]">
          {site.name}
        </h1>
        <p className="mx-auto mt-7 max-w-[34ch] text-[clamp(19px,2.2vw,26px)] leading-snug text-stage-muted">
          Software engineer at RxMen in Delhi. I build real-time systems and make slow database queries fast.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#work" className={`${pill} bg-accent text-accent-ink hover:opacity-90`}>
            See my work
          </a>
          <a href={site.resumeUrl} {...external} className={`${pill} border border-stage-ink/40 hover:border-stage-ink`}>
            View resume
          </a>
        </div>
      </div>
    </section>
  );
}
