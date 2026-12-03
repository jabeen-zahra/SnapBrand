import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { DesignCanvas } from "../common/DesignCanvas";
import { TiltCard } from "../common/TiltCard";
import { BrandIcon, BRAND_LIST } from "../../lib/icons";
import {
  CATALOG,
  CATEGORY_LIST,
  PALETTES,
  PHOTO_GROUPS,
  PLATFORMS,
  templatesFor,
} from "../../data/catalog";
import { photoUrl } from "../../lib/renderer";
import { useScrollProgress } from "../../lib/scroll";

/* -------------------------------------------------------------------------- */
/* Gallery                                                                    */
/* -------------------------------------------------------------------------- */

export const Gallery: React.FC<{ onOpen: (id: string) => void }> = ({
  onOpen,
}) => {
  const [cat, setCat] = useState("github");
  useEffect(() => {
    const h = (e: Event) => setCat((e as CustomEvent<string>).detail);
    window.addEventListener("sb:category", h);
    return () => window.removeEventListener("sb:category", h);
  }, []);
  const items = templatesFor(cat);
  const label = CATEGORY_LIST.find((c) => c.id === cat)?.label ?? "";
  return (
    <section id="gallery" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
            Template gallery
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-6xl">
            Start from something real
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Every preview below is rendered live with real photography and the
            exact pixel size of its platform.
          </p>
        </div>

        <div className="mb-10 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
          {CATEGORY_LIST.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                cat === c.id
                  ? "border-gray-950 bg-gray-950 text-white dark:border-white dark:bg-white dark:text-gray-950"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:border-white/30"
              }`}
            >
              <BrandIcon slug={c.icon} size={14} />
              {c.label}
            </button>
          ))}
        </div>

        <div
          key={cat}
          className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((tpl) => (
            <div key={tpl.id}>
              <TiltCard
                onClick={() => onOpen(tpl.id)}
                ariaLabel={`Open ${tpl.title} in the studio`}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-white/[0.03]"
              >
                <DesignCanvas design={tpl.design} res={720} />
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-950 dark:text-white">
                      {tpl.title}
                    </p>
                    <p className="font-mono text-[11px] text-gray-500">
                      {tpl.width} x {tpl.height}
                    </p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    Use
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-gray-500">
          Showing {items.length} of {CATALOG.length} templates in {label}.
        </p>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Stacked steps (cards pile up in 3D as you scroll)                          */
/* -------------------------------------------------------------------------- */

const STEPS = [
  {
    n: "01",
    title: "Choose a template",
    body: "Filter by platform or niche. Every template ships at the platform's exact pixel size.",
    tone: "from-sky-500/20 to-transparent",
  },
  {
    n: "02",
    title: "Make it yours",
    body: "Edit the copy, swap the photograph, pick a palette and type pairing. The canvas updates as you type.",
    tone: "from-violet-500/20 to-transparent",
  },
  {
    n: "03",
    title: "Export and publish",
    body: "Download a retina PNG, JPG or WebP, or copy a live Open Graph URL for your site.",
    tone: "from-orange-500/20 to-transparent",
  },
];

const StepVisual: React.FC<{ i: number }> = ({ i }) => {
  if (i === 0) {
    const t = [
      templatesFor("github")[0],
      templatesFor("youtube")[1],
      templatesFor("twitter")[2],
      templatesFor("linkedin")[3],
    ];
    return (
      <div className="grid grid-cols-2 gap-3">
        {t.map((x) => (
          <div
            key={x.id}
            className="overflow-hidden rounded-lg ring-1 ring-white/10"
          >
            <DesignCanvas design={x.design} res={380} />
          </div>
        ))}
      </div>
    );
  }
  if (i === 1) {
    const t = templatesFor("opengraph")[1];
    return (
      <div className="space-y-3">
        <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
          <DesignCanvas design={t.design} res={640} />
        </div>
        <div className="flex gap-2">
          {Object.values(PALETTES).map((p) => (
            <span
              key={p.accent}
              className="h-6 flex-1 rounded-md"
              style={{ background: p.accent }}
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        {["PNG", "JPG", "WEBP"].map((f) => (
          <div
            key={f}
            className="rounded-lg border border-white/15 bg-white/5 py-4 text-center font-bold text-white"
          >
            {f}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {["github", "x", "youtube", "instagram", "linkedin", "producthunt"].map(
          (s) => (
            <span
              key={s}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white"
            >
              <BrandIcon slug={s} size={18} />
            </span>
          ),
        )}
      </div>
    </div>
  );
};

export const Steps: React.FC = () => {
  const ref = useScrollProgress<HTMLElement>("pin");
  const a1 = "clamp(0, calc((var(--p,0) * 3 - 0.2) / 0.8), 1)";
  const a2 = "clamp(0, calc((var(--p,0) * 3 - 1.2) / 0.8), 1)";
  const style = (i: number): React.CSSProperties => {
    if (i === 0)
      return {
        transform: `translateY(calc(${a1} * -16px + ${a2} * -16px)) scale(calc(1 - ${a1} * 0.05 - ${a2} * 0.05)) rotateX(calc(${a1} * 3deg + ${a2} * 3deg))`,
        filter: `brightness(calc(1 - ${a1} * 0.3 - ${a2} * 0.3))`,
      };
    if (i === 1)
      return {
        transform: `translateY(calc((1 - ${a1}) * 115% - ${a2} * 16px)) scale(calc(1 - ${a2} * 0.05)) rotateX(calc((1 - ${a1}) * -8deg + ${a2} * 3deg))`,
        filter: `brightness(calc(1 - ${a2} * 0.3))`,
      };
    return {
      transform: `translateY(calc((1 - ${a2}) * 115%)) rotateX(calc((1 - ${a2}) * -8deg))`,
    };
  };
  return (
    <section ref={ref} id="how" className="relative h-[360vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-5">
        <div className="mb-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">
            How it works
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-6xl">
            Three steps. Sixty seconds.
          </h2>
        </div>
        <div
          className="lp-stage relative h-[400px] w-full max-w-4xl sm:h-[360px]"
          style={{ perspective: 1400 }}
        >
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0E17] p-6 text-white shadow-[0_40px_90px_-30px_rgba(2,6,23,0.8)] sm:p-8"
              style={{ ...style(i), transformOrigin: "50% 0%" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${s.tone}`} />
              <div className="relative grid h-full items-center gap-6 sm:grid-cols-[1fr_1.1fr]">
                <div>
                  <span className="font-display text-6xl font-bold tracking-tighter text-white/20 sm:text-7xl">
                    {s.n}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-bold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-400">
                    {s.body}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <StepVisual i={i} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Horizontal photo wall driven by vertical scroll                            */
/* -------------------------------------------------------------------------- */

const WALL = [
  ...PHOTO_GROUPS.nature.ids.slice(0, 4).map((id) => ({ id, tag: "Nature" })),
  ...PHOTO_GROUPS.city.ids.slice(0, 3).map((id) => ({ id, tag: "City" })),
  ...PHOTO_GROUPS.tech.ids
    .slice(0, 4)
    .map((id) => ({ id, tag: "Code & Tech" })),
  ...PHOTO_GROUPS.creative.ids
    .slice(0, 3)
    .map((id) => ({ id, tag: "Music & Film" })),
  ...PHOTO_GROUPS.people.ids
    .slice(0, 3)
    .map((id) => ({ id, tag: "Portraits" })),
  ...PHOTO_GROUPS.abstract.ids
    .slice(0, 3)
    .map((id) => ({ id, tag: "Abstract" })),
];

export const PhotoWall: React.FC = () => {
  const ref = useScrollProgress<HTMLElement>("pin");
  const total = Object.values(PHOTO_GROUPS).reduce(
    (n, g) => n + g.ids.length,
    0,
  );
  return (
    <section ref={ref} id="photos" className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden bg-[#06070C] text-white">
        <div className="absolute inset-0 lp-aurora opacity-60" />
        <div className="relative z-10 mb-10 px-6 sm:px-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
            Photo library
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold tracking-[-0.035em] sm:text-6xl">
            {total} photographs, ready to brand
          </h2>
        </div>
        <div className="lp-stage relative" style={{ perspective: 1600 }}>
          <div
            className="lp-3d flex gap-6 px-6 sm:px-14"
            style={{
              width: "max-content",
              transform:
                "translateX(calc(var(--p,0) * -62%)) rotateY(-14deg) rotateX(4deg)",
            }}
          >
            {WALL.map((w, i) => (
              <figure
                key={w.id}
                className="relative h-[300px] w-[230px] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:h-[380px] sm:w-[290px]"
                style={{
                  transform: `translate3d(0, ${i % 2 ? 36 : -12}px, ${i % 3 === 0 ? 70 : 0}px)`,
                }}
              >
                <img
                  src={photoUrl(w.id, 600)}
                  alt={`${w.tag} stock photograph`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold tracking-wide backdrop-blur">
                  {w.tag}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Live stats (derived from the real catalog)                                 */
/* -------------------------------------------------------------------------- */

function useCountUp(target: number, run: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let id = 0;
    const start = performance.now();
    const dur = 1400;
    const loop = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      setV(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [target, run]);
  return v;
}

const Stat: React.FC<{ value: number; label: string; run: boolean }> = ({
  value,
  label,
  run,
}) => {
  const v = useCountUp(value, run);
  return (
    <div className="text-center">
      <p className="font-display text-5xl font-bold tracking-tighter text-gray-950 dark:text-white sm:text-7xl">
        {v}
        <span className="text-sky-500">+</span>
      </p>
      <p className="mt-2 text-sm font-medium text-gray-500">{label}</p>
    </div>
  );
};

export const Stats: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRun(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const photos = Object.values(PHOTO_GROUPS).reduce(
    (n, g) => n + g.ids.length,
    0,
  );
  return (
    <section className="px-5 py-20">
      <div
        ref={ref}
        className="mx-auto grid max-w-5xl grid-cols-2 gap-10 lg:grid-cols-4"
      >
        <Stat value={CATALOG.length} label="Ready-made templates" run={run} />
        <Stat
          value={PLATFORMS.length}
          label="Platform canvas sizes"
          run={run}
        />
        <Stat value={photos} label="Licence-free photographs" run={run} />
        <Stat
          value={BRAND_LIST.length}
          label="Official brand marks"
          run={run}
        />
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Pricing                                                                    */
/* -------------------------------------------------------------------------- */

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    note: "Free forever",
    cta: "Start free",
    featured: false,
    items: [
      "All templates and photographs",
      "PNG export up to 2x",
      "Open Graph render API",
      "3 saved projects",
    ],
  },
  {
    name: "Pro",
    price: "$12",
    note: "per month",
    cta: "Go Pro",
    featured: true,
    items: [
      "Unlimited saved projects",
      "JPG and WebP export",
      "Full platform resolution",
      "Brand kit with team palettes",
      "Priority rendering",
    ],
  },
  {
    name: "Studio",
    price: "$29",
    note: "per month",
    cta: "Talk to us",
    featured: false,
    items: [
      "Everything in Pro",
      "5 team seats",
      "Shared template library",
      "Audit log",
      "Priority support",
    ],
  },
];

export const Pricing: React.FC<{
  onOpenAuth: (m?: "signin" | "signup") => void;
}> = ({ onOpenAuth }) => (
  <section id="pricing" className="px-5 py-24 sm:py-32">
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">
          Pricing
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-6xl">
          Simple, honest plans
        </h2>
      </div>
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((p) => (
          <TiltCard
            key={p.name}
            max={5}
            className={`rounded-3xl border p-8 ${
              p.featured
                ? "border-transparent bg-gray-950 text-white shadow-[0_50px_100px_-30px_rgba(99,102,241,0.55)] dark:bg-white dark:text-gray-950"
                : "border-gray-200 bg-white text-gray-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
            }`}
          >
            <p className="text-sm font-semibold opacity-70">{p.name}</p>
            <p className="mt-3 font-display text-6xl font-bold tracking-tighter">
              {p.price}
            </p>
            <p className="text-sm opacity-60">{p.note}</p>
            <ul className="mt-7 space-y-3 text-sm">
              {p.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {it}
                </li>
              ))}
            </ul>
            <button
              onClick={() => onOpenAuth("signup")}
              className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-opacity hover:opacity-90 ${
                p.featured
                  ? "bg-white text-gray-950 dark:bg-gray-950 dark:text-white"
                  : "bg-gray-950 text-white dark:bg-white dark:text-gray-950"
              }`}
            >
              {p.cta}
            </button>
          </TiltCard>
        ))}
      </div>
    </div>
  </section>
);

/* -------------------------------------------------------------------------- */
/* FAQ                                                                        */
/* -------------------------------------------------------------------------- */

const FAQS = [
  [
    "Do I need an account to try the studio?",
    "No. You can open the studio and edit any template as a guest. Sign in only when you want to save projects to your library.",
  ],
  [
    "Where do the photographs come from?",
    "They are curated Unsplash photographs, free to use under the Unsplash licence, including commercially.",
  ],
  [
    "What resolution can I export?",
    "Every template exports at its true platform size, and you can render at 1x or 2x for retina screens. Exports are produced in your browser.",
  ],
  [
    "Are the platform icons official?",
    "Brand marks come from the Simple Icons set and use each brand's published colour. They are used to indicate where an asset is meant to be published.",
  ],
  [
    "Can I use the Open Graph API in production?",
    "Yes. Each design has a render URL that returns an SVG card. Paste it into your site's meta tags and previews update automatically.",
  ],
];

export const Faq: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-10 text-center font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-5xl">
          Questions, answered
        </h2>
        <div className="divide-y divide-gray-200 rounded-3xl border border-gray-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
          {FAQS.map(([q, a], i) => (
            <div key={q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-sm font-semibold text-gray-950 dark:text-white sm:text-base">
                  {q}
                </span>
                <Plus
                  className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Final CTA with a rotating template cube                                    */
/* -------------------------------------------------------------------------- */

const CUBE_FACES = [
  templatesFor("instagram")[0],
  templatesFor("spotify")[1],
  templatesFor("instagram")[2],
  templatesFor("spotify")[3],
  templatesFor("instagram")[4],
  templatesFor("spotify")[5],
];

export const FinalCta: React.FC<{
  onLaunchStudio: () => void;
  onOpenAuth: (m?: "signin" | "signup") => void;
}> = ({ onLaunchStudio, onOpenAuth }) => {
  const ref = useScrollProgress<HTMLElement>("through");
  const S = 220;
  const faces = [
    `rotateY(0deg) translateZ(${S / 2}px)`,
    `rotateY(90deg) translateZ(${S / 2}px)`,
    `rotateY(180deg) translateZ(${S / 2}px)`,
    `rotateY(-90deg) translateZ(${S / 2}px)`,
    `rotateX(90deg) translateZ(${S / 2}px)`,
    `rotateX(-90deg) translateZ(${S / 2}px)`,
  ];
  return (
    <section ref={ref} className="px-4 pb-24 pt-10 sm:px-6">
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-[#07080F] px-8 py-16 text-white sm:px-16 sm:py-20"
        style={{
          transform:
            "perspective(1800px) rotateX(calc((0.5 - var(--p,0)) * 8deg)) scale(calc(0.96 + var(--p,0) * 0.04))",
        }}
      >
        <div className="absolute inset-0 lp-aurora" />
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
              Your next banner takes sixty seconds
            </h2>
            <p className="mt-5 max-w-md text-gray-400">
              Open the studio as a guest right now, or create an account to keep
              everything you make.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onLaunchStudio}
                className="group inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-semibold text-gray-950 transition-transform hover:-translate-y-0.5"
              >
                Open the studio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onOpenAuth("signup")}
                className="rounded-2xl border border-white/20 px-7 py-3.5 text-sm font-semibold hover:bg-white/10"
              >
                Create free account
              </button>
            </div>
          </div>
          <div
            className="lp-stage flex h-[300px] items-center justify-center"
            style={{ perspective: 1100 }}
          >
            <div className="lp-cube relative" style={{ width: S, height: S }}>
              {CUBE_FACES.map((tpl, i) => (
                <div
                  key={i}
                  className="absolute inset-0 overflow-hidden rounded-xl border border-white/20"
                  style={{ transform: faces[i], backfaceVisibility: "hidden" }}
                >
                  <DesignCanvas design={tpl.design} res={440} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
