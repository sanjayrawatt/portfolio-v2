import { site } from "../data/site";
import { container } from "../lib/ui";

export function Footer() {
  return (
    <footer className="border-t border-line bg-alt py-7 text-[13px] text-muted">
      <div className={`${container} flex flex-wrap justify-between gap-3`}>
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{site.location}</p>
        <p>Built with React, TypeScript and Tailwind CSS</p>
      </div>
    </footer>
  );
}
