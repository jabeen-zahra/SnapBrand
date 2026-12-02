import {
  NICHES,
  PALETTES,
  PHOTO_GROUPS,
  PLATFORMS,
  buildTemplateMeta,
  type TemplateMeta,
} from "./catalogData";
import type { Design } from "../lib/renderer";

export { PHOTO_GROUPS, PLATFORMS, PALETTES };

export interface CatalogTemplate extends TemplateMeta {
  design: Design;
}

export function designFromMeta(t: TemplateMeta): Design {
  const niche = NICHES.find((n) => n.id === t.niche) ?? NICHES[0];
  const platform = PLATFORMS.find((p) => p.id === t.category) ?? PLATFORMS[0];
  const pal = PALETTES[t.theme] ?? PALETTES.midnight;
  return {
    width: t.width,
    height: t.height,
    photo: t.photo,
    from: pal.from,
    to: pal.to,
    overlay: niche.overlay,
    blur: 0,
    accent: pal.accent,
    text: pal.text,
    icon: t.icon,
    headline: t.headline,
    subtitle: t.subtitle,
    badge: t.badge,
    footer: platform.handle,
    layout: niche.layout,
    font: niche.font,
    textScale: 1,
  };
}

export const CATALOG: CatalogTemplate[] = buildTemplateMeta().map((t) => ({
  ...t,
  design: designFromMeta(t),
}));

export const CATEGORY_LIST = PLATFORMS.map((p) => ({
  id: p.id,
  label: p.label,
  icon: p.icon,
  count: CATALOG.filter((t) => t.category === p.id).length,
}));

export const findTemplate = (id: string): CatalogTemplate | undefined =>
  CATALOG.find((t) => t.id === id);

export const templatesFor = (category: string): CatalogTemplate[] =>
  CATALOG.filter((t) => t.category === category);

/** A blank starting point for the studio. */
export const BLANK_DESIGN: Design = {
  width: 1200,
  height: 630,
  photo: PHOTO_GROUPS.abstract.ids[2],
  from: PALETTES.midnight.from,
  to: PALETTES.midnight.to,
  overlay: 0.4,
  blur: 0,
  accent: PALETTES.midnight.accent,
  text: PALETTES.midnight.text,
  icon: "opengraph",
  headline: "Your Brand, Beautifully Packaged",
  subtitle: "Design social banners and cards in seconds",
  badge: "NEW",
  footer: "yourdomain.com",
  layout: "left",
  font: "sans",
  textScale: 1,
};
