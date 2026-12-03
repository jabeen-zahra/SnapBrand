import React from "react";
import {
  Cloud,
  Code2,
  Download,
  Image as ImageIcon,
  Layers,
  MousePointer2,
  Palette,
} from "lucide-react";
import { DesignCanvas } from "../common/DesignCanvas";
import { BrandIcon, BRAND_LIST } from "../../lib/icons";
import {
  CATALOG,
  PALETTES,
  PHOTO_GROUPS,
  PLATFORMS,
  templatesFor,
} from "../../data/catalog";
import { photoUrl } from "../../lib/renderer";
import { useScrollProgress } from "../../lib/scroll";

/* -------------------------------------------------------------------------- */
/* Platform marquee in tilted 3D                                              */
/* -------------------------------------------------------------------------- */

const ROW_A = BRAND_LIST.slice(0, 17);
const ROW_B = BRAND_LIST.slice(17);

const Chip: React.FC<{ slug: string; title: string }> = ({ slug, title }) => (
  <div className="mx-2.5 flex shrink-0 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
    <BrandIcon
      slug={slug}
      size={22}
      colored
      className="text-gray-900 dark:text-white"
    />
    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
      {title}
    </span>
  </div>
);

export const PlatformMarquee: React.FC = () => {
  const ref = useScrollProgress<HTMLElement>("through");
  return (
    <section
      ref={ref}
      id="platforms"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto mb-14 max-w-3xl px-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">
          Made for where you publish
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-6xl">
          Every network. Every format.
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Canvas sizes, safe areas and brand colours for {BRAND_LIST.length}{" "}
          platforms are built in, so you never look up a pixel size again.
        </p>
      </div>
      <div
        style={{
          transform:
            "perspective(1400px) rotateX(calc(26deg - var(--p,0) * 34deg)) rotateZ(calc(-2deg + var(--p,0) * 3deg)) scale(1.06)",
        }}
        className="space-y-5"
      >
        <div className="lp-marquee">
          {[...ROW_A, ...ROW_A].map((i, k) => (
            <Chip key={`a${k}`} slug={i.slug} title={i.title} />
          ))}
        </div>
        <div className="lp-marquee reverse">
          {[...ROW_B, ...ROW_B, ...ROW_B].map((i, k) => (
            <Chip key={`b${k}`} slug={i.slug} title={i.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Pinned cylinder carousel                                                   */
/* -------------------------------------------------------------------------- */

const RING_CATS = [
  "github",
  "twitter",
  "youtube",
  "opengraph",
  "linkedin",
  "twitch",
  "devto",
  "producthunt",
  "discord",
  "medium",
  "behance",
  "hashnode",
  "facebook",
  "reddit",
];
const RING = RING_CATS.map((c, i) => templatesFor(c)[(i * 2) % 7]);

export const TemplateRing: React.FC<{
  onOpen: (id: string) => void;
}> = ({ onOpen }) => {
  const ref = useScrollProgress<HTMLElement>("pin");
  const step = 360 / RING.length;
  return (
    <section ref={ref} id="ring" className="relative h-[360vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#05060b] text-white">
        <div className="absolute inset-0 lp-aurora opacity-80" />
        <div className="relative z-10 mx-auto max-w-3xl px-5 pt-20 text-center sm:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            The library
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-6xl">
            {CATALOG.length} templates.
            <br className="sm:hidden" /> Spin through them.
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            Scroll to rotate the library. Click any card to open it in the
            studio.
          </p>
        </div>

        <div className="lp-stage absolute inset-x-0 bottom-0 top-[13%] bottom-[5%] flex items-center justify-center">
          <div className="lp-3d scale-[0.5] sm:scale-[0.68] lg:scale-[0.82]">
            <div
              className="lp-3d relative h-0 w-0"
              style={{
                transform:
                  "translateY(-20px) rotateX(-3deg) rotateY(calc(var(--p,0) * -300deg))",
              }}
            >
              {RING.map((tpl, i) => (
                <div
                  key={tpl.id}
                  className="absolute left-0 top-0"
                  style={{
                    width: 340,
                    marginLeft: -170,
                    transform: `rotateY(${i * step}deg) translateZ(640px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <button
                    onClick={() => onOpen(tpl.id)}
                    className="block w-full -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 text-left shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] transition-transform hover:scale-[1.04]"
                  >
                    <DesignCanvas design={tpl.design} res={620} />
                    <div className="flex items-center gap-2 bg-black/60 px-3 py-2 backdrop-blur">
                      <BrandIcon slug={tpl.icon} size={14} />
                      <span className="truncate text-[11px] font-semibold text-gray-200">
                        {tpl.platform}
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Feature cards that rise out of a tilted plane                              */
/* -------------------------------------------------------------------------- */

const FeatureCard: React.FC<{
  idx: number;
  icon: React.ReactNode;
  title: string;
  body: string;
  children: React.ReactNode;
}> = ({ idx, icon, title, body, children }) => {
  const ref = useScrollProgress<HTMLDivElement>("enter");
  const dir = idx % 3 === 0 ? 1 : idx % 3 === 2 ? -1 : 0;
  return (
    <div
      ref={ref}
      style={{
        transform: `perspective(1400px) translateY(calc((1 - var(--p,0)) * 120px)) rotateX(calc((1 - var(--p,0)) * 40deg)) rotateY(calc((1 - var(--p,0)) * ${dir * 24}deg))`,
        transformOrigin: "50% 100%",
        opacity: "calc(0.1 + var(--p,0) * 0.9)",
      }}
    >
      <div className="group h-full overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.25)] transition-transform duration-500 hover:-translate-y-1.5 dark:border-white/10 dark:bg-white/[0.035]">
        <div className="relative h-52 overflow-hidden border-b border-gray-100 bg-gray-50 dark:border-white/5 dark:bg-white/[0.02]">
          {children}
        </div>
        <div className="p-6">
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-950 text-white dark:bg-white dark:text-gray-950">
            {icon}
          </div>
          <h3 className="font-display text-xl font-bold tracking-tight text-gray-950 dark:text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
};

const photoSample = [
  ...PHOTO_GROUPS.nature.ids.slice(0, 2),
  ...PHOTO_GROUPS.tech.ids.slice(0, 2),
  ...PHOTO_GROUPS.city.ids.slice(0, 1),
  ...PHOTO_GROUPS.people.ids.slice(0, 1),
];

export const Features: React.FC = () => {
  const stack = [
    templatesFor("github")[1],
    templatesFor("opengraph")[3],
    templatesFor("twitter")[5],
  ];
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <section id="features" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">
            What you get
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-6xl">
            A full design desk, in a tab
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            idx={0}
            icon={<Layers className="h-4 w-4" />}
            title="Platform-true templates"
            body={`${CATALOG.length} layouts sized exactly for GitHub, X, LinkedIn, YouTube, Instagram, Open Graph and ${PLATFORMS.length - 6} more.`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {stack.map((tpl, i) => (
                <div
                  key={tpl.id}
                  className="absolute w-48 overflow-hidden rounded-lg border border-white/30 shadow-xl transition-transform duration-500 group-hover:translate-x-[var(--gx)]"
                  style={
                    {
                      transform: `translate(${(i - 1) * 34}px, ${(1 - i) * 10}px) rotate(${(i - 1) * 7}deg)`,
                      zIndex: i,
                      "--gx": `${(i - 1) * 14}px`,
                    } as React.CSSProperties
                  }
                >
                  <DesignCanvas design={tpl.design} res={420} />
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            idx={1}
            icon={<ImageIcon className="h-4 w-4" />}
            title="Real photography built in"
            body={`${Object.values(PHOTO_GROUPS).reduce((n, g) => n + g.ids.length, 0)} curated, licence-free photographs in 8 collections. Swap, blur and tint with one click.`}
          >
            <div className="grid h-full grid-cols-3 gap-1.5 p-3">
              {photoSample.map((id) => (
                <img
                  key={id}
                  src={photoUrl(id, 320)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            idx={2}
            icon={<Palette className="h-4 w-4" />}
            title="Brand-consistent palettes"
            body="Seven curated palettes and four type pairings keep every asset recognisably yours."
          >
            <div className="flex h-full flex-col justify-center gap-4 p-6">
              <div className="flex gap-2">
                {Object.values(PALETTES).map((p) => (
                  <div
                    key={p.accent + p.from}
                    className="h-12 flex-1 rounded-xl border border-black/10"
                    style={{
                      background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                      boxShadow: `inset 0 -6px 0 ${p.accent}`,
                    }}
                  />
                ))}
              </div>
              <div className="flex items-end gap-5 text-gray-900 dark:text-white">
                <span className="text-4xl font-extrabold">Aa</span>
                <span className="font-serif text-4xl font-bold">Aa</span>
                <span className="font-mono text-3xl font-bold">Aa</span>
                <span className="font-display text-4xl font-bold">Aa</span>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            idx={3}
            icon={<Download className="h-4 w-4" />}
            title="Retina-grade export"
            body="Export PNG, JPG or WebP at 1x, 2x or full platform resolution, rendered locally in your browser."
          >
            <div className="flex h-full flex-col justify-center gap-2.5 p-6 font-mono text-xs">
              {[
                ["PNG", "2400 x 1260", "lossless"],
                ["JPG", "1200 x 630", "92% quality"],
                ["WEBP", "1200 x 630", "lightweight"],
              ].map(([fmt, dim, note]) => (
                <div
                  key={fmt}
                  className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="font-bold text-gray-900 dark:text-white">
                    {fmt}
                  </span>
                  <span className="text-gray-500">{dim}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {note}
                  </span>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            idx={4}
            icon={<Code2 className="h-4 w-4" />}
            title="Open Graph API"
            body="Every card has a live URL. Paste one meta tag and your links preview perfectly everywhere."
          >
            <pre className="h-full overflow-hidden whitespace-pre-wrap break-all bg-[#0B1020] p-5 font-mono text-[11px] leading-relaxed text-sky-200">
              {`<meta property="og:image"\n  content="${origin}/api/v1/render/og\n  ?title=Ship+Faster\n  &theme=midnight" />`}
            </pre>
          </FeatureCard>

          <FeatureCard
            idx={5}
            icon={<Cloud className="h-4 w-4" />}
            title="Saved to your account"
            body="Sign in to keep projects in the cloud, reopen them anywhere and continue exactly where you stopped."
          >
            <div className="flex h-full flex-col justify-center gap-2 p-6">
              {["Launch banner v3", "Podcast cover", "Hiring card"].map(
                (n, i) => (
                  <div
                    key={n}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/5"
                  >
                    <div
                      className="h-8 w-12 rounded-md"
                      style={{
                        background: `linear-gradient(135deg, ${["#38BDF8", "#FB923C", "#A78BFA"][i]}, #0B1220)`,
                      }}
                    />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-900 dark:text-white">
                        {n}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        Edited {i + 1}h ago
                      </p>
                    </div>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </div>
                ),
              )}
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Studio window that unfolds from a flat plane                               */
/* -------------------------------------------------------------------------- */

export const StudioShowcase: React.FC<{
  onOpen: (id?: string) => void;
}> = ({ onOpen }) => {
  const ref = useScrollProgress<HTMLElement>("pin");
  const main = templatesFor("opengraph")[0];
  const rail = [
    templatesFor("github")[2],
    templatesFor("twitter")[1],
    templatesFor("youtube")[2],
    templatesFor("linkedin")[4],
  ];
  const callouts = [
    { t: "Pick a template", x: "-4%", y: "18%", d: 0.55 },
    { t: "Swap the photo", x: "86%", y: "30%", d: 0.65 },
    { t: "Style the type", x: "84%", y: "62%", d: 0.75 },
    { t: "Export in one click", x: "42%", y: "92%", d: 0.85 },
  ];
  return (
    <section ref={ref} id="studio" className="relative h-[280vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4">
        <div
          className="mb-8 text-center"
          style={{
            transform: "translateY(calc(var(--p,0) * -30px))",
            opacity: "calc(1 - var(--p,0) * 0.6)",
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
            The studio
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.035em] text-gray-950 dark:text-white sm:text-6xl">
            Open it up and start
          </h2>
        </div>

        <div className="lp-stage relative w-full max-w-5xl">
          <div
            className="lp-3d relative"
            style={{
              transform:
                "rotateX(calc(62deg - var(--p,0) * 62deg)) rotateZ(calc(-8deg + var(--p,0) * 8deg)) translateY(calc((1 - var(--p,0)) * 12vh)) scale(calc(0.78 + var(--p,0) * 0.22))",
              transformOrigin: "50% 100%",
            }}
          >
            <div className="overflow-hidden rounded-2xl border border-gray-300 bg-white shadow-[0_60px_120px_-30px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-[#0E1016]">
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-2.5 dark:border-white/5 dark:bg-[#12141B]">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 rounded-md bg-white px-3 py-0.5 font-mono text-[10px] text-gray-500 dark:bg-white/5">
                  snapbrand / studio
                </span>
              </div>
              <div className="grid grid-cols-[88px_1fr] sm:grid-cols-[120px_1fr_170px]">
                <div className="space-y-2 border-r border-gray-200 p-2.5 dark:border-white/5">
                  {rail.map((r) => (
                    <div
                      key={r.id}
                      className="overflow-hidden rounded-md ring-1 ring-black/10"
                    >
                      <DesignCanvas design={r.design} res={260} />
                    </div>
                  ))}
                </div>
                <div className="canvas-grid-pattern flex items-center justify-center bg-gray-100 p-4 dark:bg-[#0A0B10] sm:p-8">
                  <div className="w-full overflow-hidden rounded-lg shadow-2xl ring-1 ring-black/20">
                    <DesignCanvas
                      design={main.design}
                      res={1100}
                      lazy={false}
                    />
                  </div>
                </div>
                <div className="hidden space-y-4 border-l border-gray-200 p-3 dark:border-white/5 sm:block">
                  <div>
                    <p className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Palette
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {Object.values(PALETTES)
                        .slice(0, 8)
                        .map((p) => (
                          <div
                            key={p.accent}
                            className="aspect-square rounded-md"
                            style={{ background: p.accent }}
                          />
                        ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Headline
                    </p>
                    <div className="rounded-md border border-gray-200 px-2 py-1.5 text-[10px] text-gray-600 dark:border-white/10 dark:text-gray-300">
                      {main.headline}
                    </div>
                  </div>
                  <div>
                    <p className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Overlay
                    </p>
                    <div className="h-1.5 rounded-full bg-gray-200 dark:bg-white/10">
                      <div className="h-full w-2/3 rounded-full bg-sky-500" />
                    </div>
                  </div>
                  <button
                    onClick={() => onOpen(main.id)}
                    className="w-full rounded-lg bg-gray-950 py-2 text-[11px] font-semibold text-white dark:bg-white dark:text-gray-950"
                  >
                    Export PNG
                  </button>
                </div>
              </div>
            </div>

            {callouts.map((c) => (
              <div
                key={c.t}
                className="pointer-events-none absolute hidden items-center gap-1.5 rounded-full bg-gray-950 px-3 py-1.5 text-[11px] font-semibold text-white shadow-xl dark:bg-white dark:text-gray-950 lg:flex"
                style={{
                  left: c.x,
                  top: c.y,
                  opacity: `clamp(0, calc((var(--p,0) - ${c.d - 0.08}) * 10), 1)`,
                  transform: "translateZ(60px)",
                }}
              >
                <MousePointer2 className="h-3 w-3" />
                {c.t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
