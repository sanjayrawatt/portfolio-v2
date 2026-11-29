import { highlights, type HighlightVisual } from "../data/work";
import { useRail } from "../hooks/useRail";
import { container, sectionLede, sectionTitle } from "../lib/ui";
import { IconChevron } from "./Icons";

const agents = [
  { name: "Agent 12", busy: false },
  { name: "Agent 07", busy: true },
  { name: "Agent 31", busy: false },
] as const;

function Visual({ kind }: { kind: HighlightVisual }) {
  switch (kind) {
    case "availability":
      return (
        <ul className="grid gap-2.5">
          {agents.map((agent) => (
            <li key={agent.name} className="flex items-center justify-between rounded-2xl bg-bg px-4 py-3.5 font-medium">
              {agent.name}
              <span
                className={`rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${agent.busy ? "bg-warn-bg text-warn" : "bg-ok-bg text-ok"}`}
              >
                {agent.busy ? "Busy" : "Available"}
              </span>
            </li>
          ))}
        </ul>
      );
    case "calls":
      return (
        <div className="wave flex h-32 items-center justify-center gap-1.5">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      );
    case "columns":
      return (
        <div className="grid grid-cols-4 gap-1.5">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={`h-7 rounded-lg ${i < 4 ? "bg-accent/25" : i === 6 ? "border-2 border-dashed border-accent" : "bg-bg"}`}
            />
          ))}
        </div>
      );
    case "slots":
      return (
        <p className="text-[88px] font-extrabold leading-none tracking-[-0.05em]">
          10<span className="ml-2 text-4xl text-muted">min</span>
        </p>
      );
    case "migration":
      return (
        <p className="text-[88px] font-extrabold leading-none tracking-[-0.05em]">
          81<span className="ml-2 text-4xl text-muted">screens</span>
        </p>
      );
  }
}

export function Highlights() {
  const { ref, atStart, atEnd, step } = useRail<HTMLUListElement>();

  return (
    <section aria-labelledby="highlights-title" className="bg-bg py-28 md:py-36">
      <div className={`${container} flex flex-col items-start justify-between gap-6 md:flex-row md:items-end`}>
        <div>
          <h2 id="highlights-title" className={sectionTitle}>
            Highlights from RxMen.
          </h2>
          <p className={sectionLede}>Production systems I built as an intern and as SDE-1.</p>
        </div>
        <div className="flex gap-2.5">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => step(direction)}
              disabled={direction === -1 ? atStart : atEnd}
              aria-controls="highlights-rail"
              aria-label={direction === -1 ? "Previous highlight" : "Next highlight"}
              className="grid size-10 place-items-center rounded-full bg-ink/10 text-ink transition-opacity hover:bg-ink/15 disabled:cursor-default disabled:opacity-35"
            >
              <IconChevron direction={direction === -1 ? "left" : "right"} className="size-[18px]" />
            </button>
          ))}
        </div>
      </div>

      <ul
        id="highlights-rail"
        ref={ref}
        tabIndex={0}
        aria-label="RxMen highlights"
        className="rail mt-11 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 focus-visible:outline-offset-[-2px]"
      >
        {highlights.map((item) => (
          <li
            key={item.title}
            className="flex h-[470px] w-[min(380px,82vw)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] bg-alt p-8"
          >
            <h3 className="text-[25px] font-bold leading-[1.18] tracking-[-0.02em]">
              {item.title} <span className="text-muted">{item.body}</span>
            </h3>
            <Visual kind={item.visual} />
          </li>
        ))}
      </ul>
    </section>
  );
}
