import { useLayoutEffect, type RefObject } from "react";

type Pose = "idle" | "slide" | "climb";

const IDLE_MS = 200;
const DIR_THRESHOLD = 1.5;
/** Same reached-line as useTimelineDraw (`window.innerHeight * 0.62`). */
const FOCUS_LINE = 0.62;
const PAW_EASE = 0.18;
const PAW_EPSILON = 0.5;

/**
 * Parks the squirrel on the timeline focus line, interpolated between the
 * chapter dots on either side and clamped to the first and last dots. The
 * drawn paw eases toward that target. Scroll direction sets the pose; 200ms
 * without scroll returns it to a hanging idle. Reduced motion snaps to the
 * first dot with no easing.
 *
 * The timeline element is the spine's parent. Reading a parent ref from this
 * layout effect is too early: React attaches that ref after child layout effects.
 */
export function useTimelineSquirrel(spineRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const spine = spineRef.current;
    const timeline = spine?.parentElement;
    const squirrel = spine?.querySelector<HTMLElement>("[data-squirrel]");
    if (!spine || !(timeline instanceof HTMLElement) || !squirrel) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let scrollRaf = 0;
    let resizeRaf = 0;
    let idleTimer = 0;
    let lastScroll = window.scrollY;
    let accum = 0;
    let visible = true;
    let cancelled = false;
    let pawY = Number.NaN;
    let pawTarget = 0;
    let easeRaf = 0;

    const setPose = (next: Pose) => {
      if (reduced && next !== "idle") return;
      if (squirrel.dataset.pose === next) return;
      squirrel.dataset.pose = next;
    };

    const dotLocalY = (rail: HTMLElement, spineTop: number) => {
      const rect = rail.getBoundingClientRect();
      const mark = getComputedStyle(rail, "::after");
      const top = Number.parseFloat(mark.top) || 0;
      const height = Number.parseFloat(mark.height) || 0;
      return rect.top + top + height / 2 - spineTop;
    };

    const pawOnFocus = (rails: NodeListOf<HTMLElement>, spineTop: number) => {
      const focus = window.innerHeight * FOCUS_LINE;
      const dots = Array.from(rails, (rail) => {
        const local = dotLocalY(rail, spineTop);
        return { local, viewport: local + spineTop };
      });
      const firstDot = dots[0];
      const lastDot = dots[dots.length - 1];
      if (focus <= firstDot.viewport) return firstDot.local;
      if (focus >= lastDot.viewport) return lastDot.local;

      for (let i = 0; i < dots.length - 1; i++) {
        const above = dots[i];
        const below = dots[i + 1];
        if (focus > below.viewport) continue;
        const span = below.viewport - above.viewport;
        const t = span > 0 ? (focus - above.viewport) / span : 0;
        return above.local + t * (below.local - above.local);
      }
      return lastDot.local;
    };

    const writePaw = (value: number) => {
      spine.style.setProperty("--paw-y", `${value}px`);
    };

    const stepEase = () => {
      easeRaf = 0;
      if (cancelled) return;
      const delta = pawTarget - pawY;
      if (Math.abs(delta) < PAW_EPSILON) {
        pawY = pawTarget;
        writePaw(pawY);
        return;
      }
      pawY += delta * PAW_EASE;
      writePaw(pawY);
      if (cancelled) return;
      easeRaf = requestAnimationFrame(stepEase);
    };

    const seekPaw = (next: number, immediate: boolean) => {
      pawTarget = next;
      if (immediate || Number.isNaN(pawY)) {
        if (easeRaf) cancelAnimationFrame(easeRaf);
        easeRaf = 0;
        pawY = next;
        writePaw(pawY);
        return;
      }
      if (!easeRaf) easeRaf = requestAnimationFrame(stepEase);
    };

    const place = (followScroll: boolean) => {
      if (cancelled || !spine.isConnected) return;
      const rails = timeline.querySelectorAll<HTMLElement>("[data-rail]");
      if (!rails.length) return;

      const timelineRect = timeline.getBoundingClientRect();
      const spineRect = spine.getBoundingClientRect();
      if (spineRect.height < 1) return;

      const first = dotLocalY(rails[0], spineRect.top);
      const last = dotLocalY(rails[rails.length - 1], spineRect.top);
      const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const extend = root * 0.4;
      const lo = Math.min(first, last);
      const hi = Math.max(first, last);

      let paw = lo;
      if (followScroll) {
        paw = Math.min(Math.max(pawOnFocus(rails, spineRect.top), lo), hi);
      }

      const railRect = rails[0].getBoundingClientRect();
      spine.style.setProperty("--track-x", `${railRect.left + railRect.width / 2 - timelineRect.left}px`);
      spine.style.setProperty("--track-top", `${Math.max(0, lo - extend)}px`);
      spine.style.setProperty("--track-bottom", `${Math.max(0, spineRect.height - (hi + extend))}px`);
      seekPaw(paw, !followScroll);
    };

    const armIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        accum = 0;
        setPose("idle");
      }, IDLE_MS);
    };

    const updatePose = (delta: number) => {
      accum += delta;
      if (accum > DIR_THRESHOLD) {
        accum = 0;
        setPose("slide");
      } else if (accum < -DIR_THRESHOLD) {
        accum = 0;
        setPose("climb");
      }
      armIdle();
    };

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const y = window.scrollY;
        const delta = y - lastScroll;
        lastScroll = y;
        if (reduced || !visible) return;
        if (delta !== 0) updatePose(delta);
        place(true);
      });
    };

    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        place(!reduced);
      });
    };

    const onMotion = () => {
      reduced = motionQuery.matches;
      window.clearTimeout(idleTimer);
      accum = 0;
      lastScroll = window.scrollY;
      if (reduced) setPose("idle");
      place(!reduced);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) return;
        lastScroll = window.scrollY;
        place(!reduced);
      },
      { rootMargin: "15% 0px" },
    );
    observer.observe(timeline);

    const resize = new ResizeObserver(onResize);
    resize.observe(timeline);
    resize.observe(squirrel);
    const header = document.querySelector("header");
    if (header) resize.observe(header);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.visualViewport?.addEventListener("scroll", onScroll, { passive: true });
    window.visualViewport?.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotion);

    place(!reduced);
    void document.fonts?.ready.then(() => {
      if (!cancelled) place(!reduced);
    });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.visualViewport?.removeEventListener("scroll", onScroll);
      window.visualViewport?.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotion);
      observer.disconnect();
      resize.disconnect();
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (easeRaf) cancelAnimationFrame(easeRaf);
      window.clearTimeout(idleTimer);
    };
  }, [spineRef]);
}
