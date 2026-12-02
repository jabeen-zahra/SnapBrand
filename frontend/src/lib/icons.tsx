import React from "react";
import {
  siBehance,
  siBluesky,
  siDevdotto,
  siDiscord,
  siDocker,
  siDribbble,
  siFacebook,
  siFigma,
  siGithub,
  siGitlab,
  siHashnode,
  siInstagram,
  siKofi,
  siMastodon,
  siMedium,
  siNotion,
  siNpm,
  siPatreon,
  siPinterest,
  siProducthunt,
  siReddit,
  siSnapchat,
  siSpotify,
  siStackoverflow,
  siSubstack,
  siTelegram,
  siThreads,
  siTiktok,
  siTwitch,
  siVercel,
  siWhatsapp,
  siX,
  siYoutube,
} from "simple-icons";

export interface BrandIconDef {
  slug: string;
  title: string;
  hex: string;
  path: string;
}

// LinkedIn is not shipped by simple-icons any more, so its mark is inlined.
const linkedin: BrandIconDef = {
  slug: "linkedin",
  title: "LinkedIn",
  hex: "0A66C2",
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

// Generic "image card" mark used for Open Graph templates (no brand owns it).
const opengraph: BrandIconDef = {
  slug: "opengraph",
  title: "Open Graph",
  hex: "6366F1",
  path: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 18h14l-4.5-5-2.5 3-3-4zM8.5 6.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z",
};

const from = (i: {
  slug: string;
  title: string;
  hex: string;
  path: string;
}): BrandIconDef => ({
  slug: i.slug,
  title: i.title,
  hex: i.hex,
  path: i.path,
});

export const ICONS: Record<string, BrandIconDef> = Object.fromEntries(
  [
    siGithub,
    siX,
    siYoutube,
    siInstagram,
    siProducthunt,
    siTwitch,
    siDiscord,
    siDevdotto,
    siMedium,
    siPinterest,
    siFacebook,
    siTiktok,
    siSpotify,
    siReddit,
    siBehance,
    siDribbble,
    siHashnode,
    siNpm,
    siDocker,
    siVercel,
    siFigma,
    siNotion,
    siStackoverflow,
    siSubstack,
    siWhatsapp,
    siTelegram,
    siThreads,
    siBluesky,
    siMastodon,
    siSnapchat,
    siKofi,
    siPatreon,
    siGitlab,
  ]
    .map(from)
    .concat(linkedin, opengraph)
    .map((i) => [i.slug, i]),
);

export const ICON_LIST: BrandIconDef[] = Object.values(ICONS);

/** Only genuine third-party brand marks (excludes our generic Open Graph mark). */
export const BRAND_LIST: BrandIconDef[] = ICON_LIST.filter(
  (i) => i.slug !== "opengraph",
);

/** Chip colours: the brand colour, switching to white if it is too dark to see on photos. */
export function chipColors(hex: string): { bg: string; fg: string } {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  if (lum < 0.14) return { bg: "#FFFFFF", fg: "#0A0A0A" };
  return { bg: `#${hex}`, fg: lum > 0.7 ? "#0A0A0A" : "#FFFFFF" };
}

interface BrandIconProps {
  slug: string;
  size?: number;
  colored?: boolean;
  className?: string;
  title?: string;
}

/** Inline SVG of a brand mark. `colored` paints it in the brand colour, otherwise currentColor. */
export const BrandIcon: React.FC<BrandIconProps> = ({
  slug,
  size = 20,
  colored = false,
  className,
  title,
}) => {
  const icon = ICONS[slug];
  if (!icon) return null;
  const fill = colored
    ? icon.hex.toLowerCase() === "000000" || icon.hex === "181717"
      ? "currentColor"
      : `#${icon.hex}`
    : "currentColor";
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={fill}
      aria-label={title || icon.title}
    >
      <title>{title || icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
};
