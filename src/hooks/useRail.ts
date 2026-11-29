import { useCallback, useEffect, useRef, useState } from "react";

const GAP = 20;

export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const sync = () =>
      setEdges({
        atStart: rail.scrollLeft < 4,
        atEnd: rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4,
      });
    const observer = new ResizeObserver(sync);
    observer.observe(rail);
    rail.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", sync);
    };
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    const rail = ref.current;
    const first = rail?.firstElementChild;
    if (!rail || !first) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * (first.getBoundingClientRect().width + GAP), behavior: smooth ? "smooth" : "auto" });
  }, []);

  return { ref, ...edges, step };
}
