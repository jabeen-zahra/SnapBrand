import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Scroll-driven CSS variables.
 *
 * Elements register with a mode and receive `--p` (0..1) as the user scrolls,
 * written straight to the DOM so React never re-renders per frame. CSS then
 * turns `--p` into 3D transforms with calc().
 *
 *  enter   0 when the top edge enters the viewport, 1 once it is 30% up the screen
 *  through 0 as the element enters, 1 as it leaves
 *  pin     for a tall wrapper holding a sticky child: 0..1 across the pinned range
 *  end     0 when the top edge enters, 1 when the whole element is visible
 */
export type ScrollMode = "enter" | "through" | "pin" | "end";

interface Entry {
  el: HTMLElement;
  mode: ScrollMode;
}

const entries = new Set<Entry>();
let rafId = 0;
let lenis: Lenis | null = null;
let users = 0;

const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function progress(
  el: HTMLElement,
  mode: ScrollMode,
  vh: number,
): number | null {
  const r = el.getBoundingClientRect();
  if (mode !== "pin" && (r.bottom < -vh * 0.5 || r.top > vh * 1.5)) return null;
  switch (mode) {
    case "pin":
      return clamp(-r.top / Math.max(1, r.height - vh));
    case "through":
      return clamp((vh - r.top) / (vh + r.height));
    case "end":
      return clamp((vh - r.top) / Math.max(1, r.height));
    default:
      return clamp((vh - r.top) / (vh * 0.7));
  }
}

function tick(time: number) {
  lenis?.raf(time);
  const vh = window.innerHeight;
  entries.forEach(({ el, mode }) => {
    const p = progress(el, mode, vh);
    if (p !== null) el.style.setProperty("--p", p.toFixed(4));
  });
  rafId = requestAnimationFrame(tick);
}

/** Starts smooth scrolling and the progress loop for as long as the landing page is mounted. */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    users += 1;
    if (users === 1) {
      if (!reduce) lenis = new Lenis({ lerp: 0.085, anchors: true });
      rafId = requestAnimationFrame(tick);
    }
    return () => {
      users -= 1;
      if (users === 0) {
        cancelAnimationFrame(rafId);
        lenis?.destroy();
        lenis = null;
      }
    };
  }, [enabled]);
}

/** Ref that receives the `--p` variable for the given mode. */
export function useScrollProgress<T extends HTMLElement>(mode: ScrollMode) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const entry = { el, mode };
    entries.add(entry);
    return () => {
      entries.delete(entry);
    };
  }, [mode]);
  return ref;
}

/** Pointer position as `--mx` / `--my` in -1..1, eased, on the referenced element. */
export function useMouseVars<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let id = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      id = requestAnimationFrame(loop);
    };
    const move = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", move, { passive: true });
    id = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(id);
    };
  }, []);
  return ref;
}
