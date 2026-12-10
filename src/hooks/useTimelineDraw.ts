import { useEffect, type RefObject } from "react";

export function useTimelineDraw(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const chapters = [...root.querySelectorAll<HTMLElement>("[data-chapter]")];
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !document.documentElement.classList.contains("motion");

    const paint = (full: boolean) => {
      const trigger = window.innerHeight * 0.62;
      for (const chapter of chapters) {
        if (full) {
          chapter.style.setProperty("--seg", "1");
          chapter.classList.add("is-reached");
          continue;
        }
        const rect = chapter.getBoundingClientRect();
        const raw = rect.height <= 0 ? 1 : (trigger - rect.top) / rect.height;
        const seg = Math.min(1, Math.max(0, raw));
        chapter.style.setProperty("--seg", seg.toFixed(3));
        if (seg > 0.08) chapter.classList.add("is-reached");
      }
    };

    if (reduced) {
      paint(true);
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => paint(false));
    };

    paint(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
}
