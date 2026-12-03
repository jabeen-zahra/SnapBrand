import { ICONS, chipColors } from "./icons";

export type LayoutKind = "left" | "center" | "bottom" | "split";
export type FontKind = "sans" | "serif" | "mono" | "display";

export interface Design {
  width: number;
  height: number;
  /** Unsplash photo id, or null for a pure gradient background */
  photo: string | null;
  from: string;
  to: string;
  /** 0..1 darkness of the colour wash laid over the photo */
  overlay: number;
  /** blur radius in design pixels */
  blur: number;
  accent: string;
  text: string;
  icon: string | null;
  headline: string;
  subtitle: string;
  badge: string;
  footer: string;
  layout: LayoutKind;
  font: FontKind;
  textScale: number;
}

export const FONT_STACKS: Record<FontKind, string> = {
  sans: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
  serif: '"Playfair Display", Georgia, serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
  display: '"Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif',
};

const FONT_WEIGHT: Record<FontKind, number> = {
  sans: 800,
  serif: 700,
  mono: 700,
  display: 700,
};

export const photoUrl = (id: string, width: number): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${width > 1400 ? 80 : 65}`;

/** Snap to a few widths so thumbnails across the page share cached downloads. */
export const photoBucket = (px: number): number =>
  [480, 800, 1280, 1920, 2560].find((b) => b >= px) ?? 2560;

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

export function loadImage(url: string): Promise<HTMLImageElement | null> {
  let p = imageCache.get(url);
  if (!p) {
    p = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
    imageCache.set(url, p);
  }
  return p;
}

let fontsPromise: Promise<void> | null = null;
export function ensureFonts(): Promise<void> {
  if (!fontsPromise) {
    fontsPromise = (async () => {
      if (typeof document === "undefined" || !document.fonts) return;
      const specs = [
        '800 32px "Plus Jakarta Sans"',
        '500 32px "Plus Jakarta Sans"',
        '700 32px "Playfair Display"',
        '400 32px "Playfair Display"',
        '700 32px "JetBrains Mono"',
        '500 32px "JetBrains Mono"',
        '700 32px "Space Grotesk"',
        '500 32px "Space Grotesk"',
      ];
      await Promise.all(
        specs.map((s) => document.fonts.load(s).catch(() => [])),
      );
    })();
  }
  return fontsPromise;
}

const hexToRgba = (hex: string, a: number): string => {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
};

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const ir = img.width / img.height;
  const br = w / h;
  let sw = img.width;
  let sh = img.height;
  let sx = 0;
  let sy = 0;
  if (ir > br) {
    sw = img.height * br;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / br;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawChip(
  ctx: CanvasRenderingContext2D,
  slug: string,
  x: number,
  y: number,
  size: number,
) {
  const icon = ICONS[slug];
  if (!icon) return;
  const { bg, fg } = chipColors(icon.hex);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = size * 0.3;
  ctx.shadowOffsetY = size * 0.1;
  roundRect(ctx, x, y, size, size, size * 0.28);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(x + size * 0.2, y + size * 0.2);
  const s = (size * 0.6) / 24;
  ctx.scale(s, s);
  ctx.fillStyle = fg;
  ctx.fill(new Path2D(icon.path));
  ctx.restore();
}

/**
 * Paints a design onto a 2D context in design units (the caller applies the pixel scale).
 * `img` is the already loaded background photo, or null.
 */
export function paintDesign(
  ctx: CanvasRenderingContext2D,
  d: Design,
  img: HTMLImageElement | null,
  pxScale = 1,
) {
  const w = d.width;
  const h = d.height;
  const S = Math.sqrt(w * h);
  const m = Math.min(S * 0.075, h * 0.14, w * 0.08);

  // 1. Background gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, d.from);
  bg.addColorStop(1, d.to);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // 2. Photograph
  if (img) {
    ctx.save();
    if (d.blur > 0 && "filter" in ctx) {
      ctx.filter = `blur(${d.blur * pxScale}px)`;
      // overscan so blurred edges do not fade to transparent
      drawCover(
        ctx,
        img,
        -d.blur * 2,
        -d.blur * 2,
        w + d.blur * 4,
        h + d.blur * 4,
      );
    } else {
      drawCover(ctx, img, 0, 0, w, h);
    }
    ctx.restore();
  }

  // 3. Colour wash for legibility, shaped by layout
  const o = d.overlay;
  let wash: CanvasGradient;
  if (d.layout === "center") {
    wash = ctx.createRadialGradient(
      w / 2,
      h / 2,
      0,
      w / 2,
      h / 2,
      Math.max(w, h) * 0.75,
    );
    wash.addColorStop(0, hexToRgba(d.from, o * 0.9));
    wash.addColorStop(1, hexToRgba(d.from, Math.min(1, o * 1.25)));
  } else if (d.layout === "bottom") {
    wash = ctx.createLinearGradient(0, 0, 0, h);
    wash.addColorStop(0, hexToRgba(d.from, o * 0.25));
    wash.addColorStop(0.45, hexToRgba(d.from, o * 0.5));
    wash.addColorStop(1, hexToRgba(d.from, Math.min(1, o * 1.4)));
  } else {
    wash = ctx.createLinearGradient(0, 0, w, 0);
    wash.addColorStop(0, hexToRgba(d.from, Math.min(1, o * 1.35)));
    wash.addColorStop(0.55, hexToRgba(d.from, o * 0.8));
    wash.addColorStop(1, hexToRgba(d.to, o * 0.3));
  }
  if (!img) wash = ctx.createLinearGradient(0, 0, 0, 0);
  if (img) {
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h);
  }

  if (d.layout === "split") {
    const pw = w * 0.5;
    const panel = ctx.createLinearGradient(0, 0, pw, h);
    panel.addColorStop(0, hexToRgba(d.from, 0.96));
    panel.addColorStop(1, hexToRgba(d.to, 0.96));
    ctx.fillStyle = panel;
    ctx.fillRect(0, 0, pw, h);
    ctx.fillStyle = d.accent;
    ctx.fillRect(pw, 0, Math.max(2, S * 0.004), h);
  }

  // 4. Accent glow
  const glow = ctx.createRadialGradient(
    w * 0.92,
    h * 0.1,
    0,
    w * 0.92,
    h * 0.1,
    S * 0.7,
  );
  glow.addColorStop(0, hexToRgba(d.accent, 0.22));
  glow.addColorStop(1, hexToRgba(d.accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // 5. Typography
  const align: CanvasTextAlign = d.layout === "center" ? "center" : "left";
  const x0 = d.layout === "center" ? w / 2 : m;
  const maxW =
    d.layout === "center"
      ? w * 0.76
      : d.layout === "split"
        ? w * 0.5 - m * 1.6
        : d.layout === "bottom"
          ? w * 0.72
          : w * 0.6;

  const chip = Math.min(S * 0.085, h * 0.2);
  const badgeFs = Math.max(10, chip * 0.3);
  const footFs = Math.max(10, chip * 0.28);

  const stack = FONT_STACKS[d.font];
  const weight = FONT_WEIGHT[d.font];
  let hs = S * 0.078 * d.textScale;
  let lines: string[] = [];
  let subLines: string[] = [];
  let subFs = 0;
  let lh = 0;
  let blockH = 0;
  const topReserve = m + chip + m * 0.5;
  const bottomReserve = m + footFs * 2;
  const avail = h - topReserve - bottomReserve;

  for (let i = 0; i < 8; i++) {
    ctx.font = `${weight} ${hs}px ${stack}`;
    lines = wrap(ctx, d.headline, maxW);
    lh = hs * 1.08;
    subFs = Math.max(11, hs * 0.36);
    ctx.font = `500 ${subFs}px ${FONT_STACKS.sans}`;
    subLines = d.subtitle ? wrap(ctx, d.subtitle, maxW * 0.92) : [];
    blockH =
      lines.length * lh +
      (subLines.length ? hs * 0.35 + subLines.length * subFs * 1.45 : 0);
    if (blockH <= avail || hs < 14) break;
    hs *= 0.88;
  }

  let ty: number;
  if (d.layout === "bottom") ty = h - bottomReserve - blockH;
  else ty = topReserve + (avail - blockH) / 2;

  // brand chip + badge
  const chipX = d.layout === "center" ? w / 2 - chip / 2 : m;
  if (d.icon) drawChip(ctx, d.icon, chipX, m, chip);
  if (d.badge) {
    ctx.font = `700 ${badgeFs}px ${FONT_STACKS.sans}`;
    if ("letterSpacing" in ctx)
      (ctx as unknown as { letterSpacing: string }).letterSpacing =
        `${badgeFs * 0.12}px`;
    const label = d.badge.toUpperCase();
    const tw = ctx.measureText(label).width;
    const padX = badgeFs * 0.95;
    const bh = badgeFs * 2.1;
    const bw = tw + padX * 2;
    let bx = d.icon ? chipX + chip + chip * 0.3 : chipX;
    if (d.layout === "center") {
      bx = w / 2 - bw / 2;
    }
    const by =
      d.layout === "center" && d.icon
        ? m + chip + chip * 0.25
        : m + (chip - bh) / 2;
    roundRect(ctx, bx, by, bw, bh, bh / 2);
    ctx.fillStyle = hexToRgba(d.accent, 0.16);
    ctx.fill();
    ctx.lineWidth = Math.max(1, badgeFs * 0.08);
    ctx.strokeStyle = hexToRgba(d.accent, 0.7);
    ctx.stroke();
    ctx.fillStyle = d.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, bx + padX, by + bh / 2 + badgeFs * 0.04);
    if ("letterSpacing" in ctx)
      (ctx as unknown as { letterSpacing: string }).letterSpacing = "0px";
    if (d.layout === "center" && d.icon) ty = Math.max(ty, by + bh + m * 0.6);
  }

  ctx.textAlign = align;
  ctx.textBaseline = "top";
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = hs * 0.25;
  ctx.shadowOffsetY = hs * 0.06;
  ctx.fillStyle = d.text;
  ctx.font = `${weight} ${hs}px ${stack}`;
  lines.forEach((ln, i) => ctx.fillText(ln, x0, ty + i * lh));
  ctx.restore();

  if (subLines.length) {
    ctx.fillStyle = hexToRgba(d.text, 0.82);
    ctx.font = `500 ${subFs}px ${FONT_STACKS.sans}`;
    const sy = ty + lines.length * lh + hs * 0.35;
    subLines.forEach((ln, i) => ctx.fillText(ln, x0, sy + i * subFs * 1.45));
  }

  // footer handle
  if (d.footer) {
    ctx.textBaseline = "middle";
    ctx.font = `500 ${footFs}px ${FONT_STACKS.mono}`;
    const fy = h - m - footFs * 0.5;
    const dot = footFs * 0.5;
    const tw = ctx.measureText(d.footer).width;
    const startX = d.layout === "center" ? w / 2 - (tw + dot * 2.2) / 2 : x0;
    ctx.fillStyle = d.accent;
    ctx.beginPath();
    ctx.arc(startX + dot / 2, fy, dot / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(d.text, 0.75);
    ctx.textAlign = "left";
    ctx.fillText(d.footer, startX + dot * 1.7, fy);
  }
}

/** Renders a design to a fresh canvas at `pixelWidth` (aspect ratio preserved). */
export async function renderToCanvas(
  d: Design,
  pixelWidth: number,
  canvas?: HTMLCanvasElement,
): Promise<HTMLCanvasElement> {
  await ensureFonts();
  const img = d.photo
    ? await loadImage(photoUrl(d.photo, photoBucket(pixelWidth * 1.1)))
    : null;
  const c = canvas ?? document.createElement("canvas");
  const scale = pixelWidth / d.width;
  c.width = Math.round(d.width * scale);
  c.height = Math.round(d.height * scale);
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  paintDesign(ctx, d, img, scale);
  return c;
}

export function canvasToBlob(
  c: HTMLCanvasElement,
  type: "image/png" | "image/jpeg" | "image/webp",
  quality = 0.92,
): Promise<Blob | null> {
  return new Promise((resolve) => c.toBlob((b) => resolve(b), type, quality));
}
