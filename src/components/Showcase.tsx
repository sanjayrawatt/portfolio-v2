import { builtPages } from "../data/rxmen";
import { container, external } from "../lib/ui";

const screens = builtPages.flatMap((page) => page.desktop);

export function Showcase() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-stage text-stage-ink">
      <div className={`${container} pt-20 text-center md:pt-28`}>
        <h2 id="work-title" className="text-[clamp(34px,4.6vw,56px)] font-bold leading-[1.05] tracking-[-0.035em]">
          Pages I built at RxMen.
        </h2>
        <p className="mx-auto mt-3 max-w-[44ch] text-[clamp(18px,1.9vw,21px)] leading-snug text-stage-muted">
          Designed by the RxMen design team. Built end to end by me: frontend, lead forms and the APIs behind them.
        </p>
      </div>

      <div className="showcase">
        <div className="show-stage">
          <div className="device-group" aria-hidden="true">
            <div className="laptop">
              <div className="lid">
                <div className="screen">
                  {screens.map((screen, i) => (
                    <img
                      key={screen.small}
                      className={`shot-${i + 1}`}
                      src={screen.small}
                      srcSet={`${screen.small} 960w, ${screen.large} 1800w`}
                      sizes="(min-width: 1080px) 880px, 82vw"
                      width={1800}
                      height={1125}
                      alt=""
                      decoding="async"
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  ))}
                </div>
              </div>
              <div className="laptop-base" />
            </div>
            <div className="phone">
              <div className="phone-screen">
                {builtPages.map((page, i) => (
                  <img
                    key={page.mobile}
                    className={`page-${i + 1}`}
                    src={page.mobile}
                    width={520}
                    height={1125}
                    alt=""
                    decoding="async"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>

          <ul className="captions">
            {builtPages.map((page, i) => (
              <li key={page.name} className={`page-${i + 1} px-5`}>
                <h3 className="text-[clamp(24px,2.8vw,34px)] font-bold tracking-[-0.025em]">{page.name}</h3>
                <p className="mx-auto mt-1 max-w-[52ch] text-stage-muted">{page.summary}</p>
                <p className="mt-2 text-[15px] font-medium text-accent">
                  <a href={page.url} {...external} className="hover:underline">
                    Visit the live page
                  </a>
                </p>
              </li>
            ))}
          </ul>

          <div className="dots" aria-hidden="true">
            {builtPages.map((page, i) => (
              <i key={page.name} className={`dot-${i + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
