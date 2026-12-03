import React, { useId } from "react";

interface LogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * The SnapBrand mark: an isometric cube (a brand asset with depth) held inside
 * four selection brackets (the "snap" of a design tool framing an object).
 * Three faces map to the product: sky = canvas, violet = brand kit, ember = export.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({ size = 36, className }) => {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={id("tile")}
          x1="6"
          y1="2"
          x2="58"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1B1F3B" />
          <stop offset="1" stopColor="#0A0B18" />
        </linearGradient>
        <linearGradient
          id={id("top")}
          x1="16"
          y1="12"
          x2="48"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A5F3FC" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient
          id={id("left")}
          x1="14"
          y1="24"
          x2="32"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient
          id={id("right")}
          x1="50"
          y1="24"
          x2="32"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FB923C" />
          <stop offset="1" stopColor="#E11D74" />
        </linearGradient>
        <radialGradient
          id={id("glow")}
          cx="32"
          cy="30"
          r="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7C3AED" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="64" height="64" rx="17" fill={`url(#${id("tile")})`} />
      <rect width="64" height="64" rx="17" fill={`url(#${id("glow")})`} />
      <rect
        x="0.5"
        y="0.5"
        width="63"
        height="63"
        rx="16.5"
        stroke="white"
        strokeOpacity="0.1"
      />

      {/* selection brackets */}
      <g
        stroke="white"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 17V12a1 1 0 0 1 1-1h5" />
        <path d="M47 11h5a1 1 0 0 1 1 1v5" />
        <path d="M53 47v5a1 1 0 0 1-1 1h-5" />
        <path d="M17 53h-5a1 1 0 0 1-1-1v-5" />
      </g>

      {/* cube */}
      <g strokeLinejoin="round">
        <path d="M14 24 32 34v19L14 43V24Z" fill={`url(#${id("left")})`} />
        <path d="M50 24 32 34v19l18-10V24Z" fill={`url(#${id("right")})`} />
        <path d="M32 14 50 24 32 34 14 24 32 14Z" fill={`url(#${id("top")})`} />
      </g>
      {/* snapped inner facet and highlights */}
      <path
        d="M32 20.5 40.5 25.2 32 29.9 23.5 25.2 32 20.5Z"
        fill="white"
        fillOpacity="0.55"
      />
      <path
        d="M14 24 32 14 50 24"
        stroke="white"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 34v19" stroke="white" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
};

interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  showDomain?: boolean;
  /** force white wordmark (for use over dark imagery) */
  onDark?: boolean;
  className?: string;
}

const SIZES = {
  sm: { icon: 28, text: "text-[17px]", gap: "gap-2" },
  md: { icon: 36, text: "text-[21px]", gap: "gap-2.5" },
  lg: { icon: 44, text: "text-[26px]", gap: "gap-3" },
  xl: { icon: 58, text: "text-[34px]", gap: "gap-3.5" },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = "md",
  showTagline = false,
  showDomain = false,
  onDark = false,
  className = "",
}) => {
  const cur = SIZES[size];
  const base = onDark ? "text-white" : "text-gray-900 dark:text-white";
  return (
    <div
      className={`inline-flex items-center ${cur.gap} select-none cursor-pointer group ${className}`}
    >
      <LogoMark
        size={cur.icon}
        className="shrink-0 transition-transform duration-500 ease-out group-hover:rotate-[-8deg] group-hover:scale-105"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[-0.045em] ${cur.text} ${base}`}
          style={{
            fontFamily: '"Space Grotesk","Plus Jakarta Sans",sans-serif',
          }}
        >
          snap
          <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-orange-400 bg-clip-text text-transparent">
            brand
          </span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-medium text-gray-400 tracking-[0.18em] uppercase mt-1">
            Brand asset studio
          </span>
        )}
        {showDomain && (
          <span className="text-[10px] font-mono text-gray-400 mt-1">
            snapbrand.app
          </span>
        )}
      </div>
    </div>
  );
};
