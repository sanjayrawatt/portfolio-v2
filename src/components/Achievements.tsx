import { contests, hackerCup, leetcode } from "../data/achievements";
import { site } from "../data/site";
import { container, external, sectionLede, sectionTitle } from "../lib/ui";
import { IconArrowUpRight, IconShield } from "./Icons";

const big = "text-[clamp(44px,5vw,64px)] font-bold leading-none tracking-[-0.04em]";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="bg-alt py-28 md:py-36">
      <div className={container}>
        <h2 id="achievements-title" className={sectionTitle}>
          Achievements
        </h2>
        <p className={sectionLede}>Competitive programming keeps my problem solving sharp.</p>

        <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-[auto_auto]">
          <a
            href={site.links.leetcode}
            {...external}
            className="group flex min-h-[300px] flex-col justify-between gap-8 rounded-[28px] bg-card p-7 transition-transform hover:-translate-y-0.5 md:col-span-2 md:row-span-2 md:p-9"
          >
            <span className="inline-flex items-center gap-2 text-lg font-semibold text-lc">
              <IconShield className="size-6" /> {leetcode.title}
            </span>
            <div>
              <p className="text-[clamp(72px,9vw,120px)] font-bold leading-none tracking-[-0.05em]">{leetcode.rating}</p>
              <p className="mt-4 text-lg text-muted">{leetcode.detail}</p>
              <p className="mt-6 inline-flex items-center gap-1 font-medium text-accent group-hover:underline">
                View LeetCode profile <IconArrowUpRight className="size-4" />
              </p>
            </div>
          </a>

          {contests.map((contest) => (
            <div key={contest.platform} className="flex min-h-[200px] flex-col justify-between gap-6 rounded-[28px] bg-card p-7">
              <p className="font-medium text-muted">{contest.platform}</p>
              <div>
                <p className={big}>{contest.rank}</p>
                <p className="mt-2 text-muted">Rating {contest.rating}</p>
              </div>
            </div>
          ))}

          <div className="flex min-h-[200px] flex-col justify-between gap-6 rounded-[28px] bg-card p-7 md:col-span-2">
            <p className="font-medium text-muted">{hackerCup.title}</p>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <p className={big}>{hackerCup.rank}</p>
              <p className="max-w-[30ch] text-muted">{hackerCup.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
