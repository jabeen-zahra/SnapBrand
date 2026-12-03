import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DesignCanvas } from "../common/DesignCanvas";
import { BrandIcon } from "../../lib/icons";
import { templatesFor, CATALOG, PLATFORMS } from "../../data/catalog";
import { useMouseVars, useScrollProgress } from "../../lib/scroll";

interface HeroProps {
  onLaunchStudio: (templateId?: string) => void;
  onOpenAuth: (mode?: "signin" | "signup") => void;
}

const t = (cat: string, i = 0) => templatesFor(cat)[i];

// x / y in vw / vh, z in px, ry in degrees, w in vw
const CARDS = [
  { tpl: t("opengraph", 2), x: -31, y: -9, z: -560, ry: 34, w: 19 },
  { tpl: t("devto", 1), x: 31, y: -9, z: -560, ry: -34, w: 19 },
  { tpl: t("github", 0), x: -40, y: 8, z: -260, ry: 30, w: 21 },
  { tpl: t("youtube", 3), x: 40, y: 8, z: -260, ry: -30, w: 21 },
  { tpl: t("producthunt", 2), x: -21, y: 3, z: -90, ry: 16, w: 25 },
  { tpl: t("discord", 1), x: 21, y: 3, z: -90, ry: -16, w: 25 },
  { tpl: t("twitter", 4), x: 0, y: 0, z: 70, ry: 0, w: 31 },
];

const CHIPS: { slug: string; l: string; t: string; z: number; f: number }[] = [
  { slug: "github", l: "7%", t: "24%", z: 120, f: 26 },
  { slug: "x", l: "17%", t: "11%", z: -80, f: 14 },
  { slug: "youtube", l: "5%", t: "44%", z: 200, f: 34 },
  { slug: "spotify", l: "16%", t: "56%", z: 60, f: 18 },
  { slug: "linkedin", l: "80%", t: "11%", z: -60, f: 12 },
  { slug: "producthunt", l: "91%", t: "26%", z: 140, f: 24 },
  { slug: "instagram", l: "85%", t: "43%", z: 160, f: 30 },
  { slug: "twitch", l: "93%", t: "56%", z: 40, f: 16 },
];

export const Hero: React.FC<HeroProps> = ({ onLaunchStudio, onOpenAuth }) => {
  const pin = useScrollProgress<HTMLElement>("pin");
  const mouse = useMouseVars<HTMLDivElement>();

  return (
    <section ref={pin} id="top" className="relative h-[240vh]">
      <div ref={mouse} className="sticky top-0 h-screen overflow-hidden">
        {/* atmosphere */}
        <div className="absolute inset-0 lp-aurora" />
        <div className="lp-floor" />

        {/* floating brand chips */}
        {CHIPS.map((c, i) => (
          <div
            key={c.slug}
            className="absolute hidden sm:block"
            style={{
              left: c.l,
              top: c.t,
              transform: `translate3d(calc(var(--mx,0) * ${c.f}px), calc(var(--my,0) * ${c.f}px - var(--p,0) * ${c.f * 5}px), ${c.z}px)`,
              opacity: "calc(1 - var(--p,0) * 1.4)",
            }}
          >
            <div
              className="lp-float flex h-14 w-14 items-center justify-center rounded-2xl border border-black/5 bg-white/80 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.35)] backdrop-blur dark:border-white/10 dark:bg-white/10"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <BrandIcon
                slug={c.slug}
                size={26}
                colored
                className="text-gray-900 dark:text-white"
              />
            </div>
          </div>
        ))}

        {/* headline */}
        <div
          className="absolute inset-x-0 top-0 z-20 mx-auto max-w-4xl px-5 pt-24 text-center sm:pt-28"
          style={{
            transform:
              "translateY(calc(var(--p,0) * -140px)) scale(calc(1 - var(--p,0) * 0.12))",
            opacity: "calc(1 - var(--p,0) * 1.8)",
          }}
        >
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-gray-300/70 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-gray-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {CATALOG.length} templates across {PLATFORMS.length} platforms
          </div>
          <h1 className="font-display text-[44px] font-bold leading-[1.02] tracking-[-0.04em] text-gray-950 dark:text-white sm:text-7xl lg:text-[88px]">
            Brand visuals for
            <br />
            <span className="bg-gradient-to-r from-sky-500 via-violet-500 to-orange-400 bg-clip-text text-transparent">
              every platform
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
            GitHub banners, X headers, YouTube thumbnails, Open Graph cards and
            more. Start from a real template, drop in a photo, export at retina
            quality.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => onLaunchStudio()}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-950 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.6)] transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-gray-950 sm:w-auto"
            >
              Start designing free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#gallery"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-gray-300 bg-white/60 px-7 py-3.5 text-sm font-semibold text-gray-800 backdrop-blur transition-colors hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10 sm:w-auto"
            >
              Browse templates
            </a>
            <button
              onClick={() => onOpenAuth("signup")}
              className="hidden text-sm font-semibold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white lg:inline"
            >
              Create account
            </button>
          </div>
        </div>

        {/* 3D stage of real templates */}
        <div className="lp-stage pointer-events-none absolute inset-x-0 bottom-0 h-[68vh]">
          <div
            className="lp-3d absolute inset-0"
            style={{
              transform:
                "translateY(calc(var(--p,0) * -22vh)) rotateX(calc(16deg - var(--p,0) * 16deg)) rotateY(calc(var(--mx,0) * 6deg)) rotateX(calc(var(--my,0) * -3deg))",
            }}
          >
            {CARDS.map((c, i) => (
              <div
                key={i}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: `${c.w}vw`,
                  minWidth: i === 6 ? 230 : 120,
                  marginLeft: `${-c.w / 2}vw`,
                  transform: `translate3d(calc(${c.x}vw * (1 + var(--p,0) * 0.55)), ${c.y}vh, calc(${c.z}px + var(--p,0) * 240px)) rotateY(calc(${c.ry}deg * (1 - var(--p,0) * 0.55)))`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="overflow-hidden rounded-xl border border-white/20 shadow-[0_40px_80px_-20px_rgba(2,6,23,0.7)] ring-1 ring-black/10 sm:rounded-2xl">
                  <DesignCanvas
                    design={c.tpl.design}
                    res={i === 6 ? 900 : 560}
                    lazy={false}
                  />
                </div>
                <div
                  className="mt-2 hidden text-center text-[10px] font-semibold tracking-wide text-gray-500 dark:text-gray-400 sm:block"
                  style={{ opacity: "calc(var(--p,0) * 1.2)" }}
                >
                  {c.tpl.platform}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* caption that appears as the cards fan out */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[15vh] px-5 text-center"
          style={{
            opacity: "clamp(0, calc((var(--p,0) - 0.55) * 3), 1)",
            transform: "translateY(calc((1 - var(--p,0)) * 40px))",
          }}
        >
          <p className="font-display text-3xl font-bold tracking-[-0.03em] text-gray-950 dark:text-white sm:text-5xl">
            One studio. Every canvas size.
          </p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Every card here is a live template. Open the studio to edit any of
            them.
          </p>
        </div>

        <a
          href="#platforms"
          aria-label="Scroll down"
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-gray-400 sm:block"
          style={{ opacity: "calc(1 - var(--p,0) * 4)" }}
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
