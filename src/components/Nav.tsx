import { navLinks, site } from "../data/site";
import { toggleTheme } from "../lib/theme";
import { container, external } from "../lib/ui";
import { IconHalf } from "./Icons";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-12 border-b border-[var(--nav-line)] bg-[var(--nav-bg)] text-[var(--nav-ink)] backdrop-blur-xl backdrop-saturate-150">
      <div className={`${container} flex h-full items-center gap-5 text-[13px] md:gap-7`}>
        <a href="#top" className="mr-auto text-sm font-semibold tracking-[-0.01em]">
          {site.name}
        </a>
        <nav aria-label="Main" className="hidden gap-7 text-[var(--nav-muted)] md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-[var(--nav-ink)]">
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch between light and dark theme"
          className="grid size-8 place-items-center rounded-full text-[var(--nav-muted)] transition-colors hover:bg-ink/10 hover:text-[var(--nav-ink)]"
        >
          <IconHalf className="size-4" />
        </button>
        <a
          href={site.resumeUrl}
          {...external}
          className="rounded-full bg-accent px-3.5 py-1 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          Resume
        </a>
      </div>
    </header>
  );
}
