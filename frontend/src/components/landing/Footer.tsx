import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "../common/BrandLogo";
import { BrandIcon } from "../../lib/icons";
import { useScrollProgress } from "../../lib/scroll";

const REPO = "https://github.com/jabeen-zahra/SnapBrand";

interface FooterProps {
  onLaunchStudio: () => void;
  onOpenAuth: (mode?: "signin" | "signup") => void;
}

const pickCategory = (id: string) => {
  window.dispatchEvent(new CustomEvent("sb:category", { detail: id }));
  document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
};

const WORD = "snapbrand".split("");
const LETTER_COLORS = [
  "#7DD3FC",
  "#60A5FA",
  "#818CF8",
  "#A78BFA",
  "#C084FC",
  "#E879F9",
  "#F472B6",
  "#FB923C",
  "#FDBA74",
];

const SOCIAL = [
  { slug: "github", href: REPO, label: "GitHub" },
  { slug: "x", href: "https://x.com", label: "X" },
  { slug: "instagram", href: "https://instagram.com", label: "Instagram" },
  { slug: "youtube", href: "https://youtube.com", label: "YouTube" },
  { slug: "linkedin", href: "https://linkedin.com", label: "LinkedIn" },
  { slug: "discord", href: "https://discord.com", label: "Discord" },
];

type Health =
  | { state: "loading" }
  | { state: "ok"; version: string }
  | { state: "down" };

export const Footer: React.FC<FooterProps> = ({
  onLaunchStudio,
  onOpenAuth,
}) => {
  const ref = useScrollProgress<HTMLElement>("end");
  const [health, setHealth] = useState<Health>({ state: "loading" });

  useEffect(() => {
    let alive = true;
    fetch("/health")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("down"))))
      .then(
        (j) =>
          alive &&
          setHealth({ state: "ok", version: String(j.version ?? "dev") }),
      )
      .catch(() => alive && setHealth({ state: "down" }));
    return () => {
      alive = false;
    };
  }, []);

  const colTitle =
    "mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40";
  const link =
    "block py-1.5 text-sm text-white/70 transition-colors hover:text-white";

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden rounded-t-[40px] bg-[#05060B] text-white sm:rounded-t-[56px]"
    >
      <div className="lp-aurora absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-6 pt-16 sm:px-10 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <BrandLogo size="lg" onDark />
            <p className="mt-6 max-w-sm font-display text-2xl font-semibold leading-snug tracking-tight text-white/90">
              Brand visuals for every platform you publish on.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={onLaunchStudio}
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-950 transition-transform hover:-translate-y-0.5"
              >
                Open the studio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onOpenAuth("signup")}
                className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              >
                Create account
              </button>
            </div>
            <div className="mt-8 flex gap-2.5">
              {SOCIAL.map((s) => (
                <a
                  key={s.slug}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:-translate-y-1 hover:border-white/40 hover:text-white"
                >
                  <BrandIcon slug={s.slug} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <div>
              <p className={colTitle}>Product</p>
              <button onClick={onLaunchStudio} className={`${link} text-left`}>
                Studio
              </button>
              <a href="#gallery" className={link}>
                Templates
              </a>
              <a href="#photos" className={link}>
                Photo library
              </a>
              <a href="#pricing" className={link}>
                Pricing
              </a>
              <a href="#faq" className={link}>
                FAQ
              </a>
            </div>
            <div>
              <p className={colTitle}>Templates</p>
              {[
                ["github", "GitHub banners"],
                ["twitter", "X headers"],
                ["youtube", "YouTube thumbnails"],
                ["instagram", "Instagram posts"],
                ["opengraph", "Open Graph cards"],
              ].map(([id, l]) => (
                <button
                  key={id}
                  onClick={() => pickCategory(id)}
                  className={`${link} text-left`}
                >
                  {l}
                </button>
              ))}
            </div>
            <div>
              <p className={colTitle}>Developers</p>
              <a href={REPO} target="_blank" rel="noreferrer" className={link}>
                Source code
              </a>
              <a
                href={`${REPO}/blob/main/docs/ARCHITECTURE.md`}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                Architecture
              </a>
              <a href="/health" className={link}>
                API health
              </a>
              <a href="/metrics" className={link}>
                Live metrics
              </a>
              <a
                href={`${REPO}/blob/main/SECURITY.md`}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                Security policy
              </a>
            </div>
            <div>
              <p className={colTitle}>Project</p>
              <a
                href={`${REPO}/actions`}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                CI/CD pipeline
              </a>
              <a
                href={`${REPO}/commits/main`}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                Changelog
              </a>
              <a href="#how" className={link}>
                How it works
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>2026 SnapBrand. Built by Group Knights for DevOps, Semester 7.</p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white/70">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                health.state === "ok"
                  ? "bg-emerald-400"
                  : health.state === "down"
                    ? "bg-rose-400"
                    : "bg-amber-400"
              }`}
            />
            {health.state === "ok" &&
              `All systems operational / build ${health.version}`}
            {health.state === "down" && "API unreachable"}
            {health.state === "loading" && "Checking status"}
          </div>
        </div>
      </div>

      {/* oversized wordmark, rising in 3D and cropped by the page edge */}
      <div
        className="relative mt-10 h-[13vw] select-none overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 35%, transparent 98%)",
          maskImage: "linear-gradient(to bottom, black 35%, transparent 98%)",
          perspective: 1200,
        }}
        aria-hidden="true"
      >
        <div
          className="lp-3d flex justify-center whitespace-nowrap font-display font-bold leading-[0.82] tracking-[-0.055em]"
          style={{ fontSize: "18.6vw", transformOrigin: "50% 100%" }}
        >
          {WORD.map((ch, i) => (
            <span
              key={i}
              className="inline-block"
              style={{
                color: LETTER_COLORS[i],
                transform: `translateY(calc((1 - var(--p,0)) * ${55 + i * 9}%)) rotateX(calc((1 - var(--p,0)) * -55deg))`,
                transformOrigin: "50% 100%",
              }}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};
