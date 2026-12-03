import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Download,
  Image as ImageIcon,
  LayoutTemplate,
  Palette,
  PanelBottom,
  PanelLeft,
  Save,
  Search,
  Shapes,
  Type,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { BrandLogo } from "../common/BrandLogo";
import { DesignCanvas } from "../common/DesignCanvas";
import { BrandIcon, ICON_LIST } from "../../lib/icons";
import {
  BLANK_DESIGN,
  CATALOG,
  PALETTES,
  PHOTO_GROUPS,
  PLATFORMS,
  findTemplate,
} from "../../data/catalog";
import {
  Design,
  FontKind,
  FONT_STACKS,
  LayoutKind,
  canvasToBlob,
  photoUrl,
  renderToCanvas,
} from "../../lib/renderer";

interface StudioViewProps {
  onBackToDashboard?: () => void;
  initialTemplateId?: string;
  initialProject?: { name: string; design: Design };
}

type Tab = "templates" | "photos" | "text" | "style" | "brand";

const SHORT: Record<string, string> = {
  github: "GitHub",
  twitter: "X",
  linkedin: "LinkedIn",
  youtube: "YT Thumbnail",
  "youtube-banner": "YT Banner",
  instagram: "IG Post",
  "instagram-story": "IG Story",
  opengraph: "Open Graph",
  producthunt: "Product Hunt",
  twitch: "Twitch",
  discord: "Discord",
  devto: "DEV",
  medium: "Medium",
  pinterest: "Pinterest",
  facebook: "Facebook",
  tiktok: "TikTok",
  spotify: "Spotify",
  behance: "Behance",
  reddit: "Reddit",
  hashnode: "Hashnode",
};

const OG_THEME: Record<string, string> = {
  midnight: "cyber",
  ember: "sunset",
  mono: "obsidian",
  forest: "emerald",
  violet: "cyber",
  rose: "sunset",
  sand: "minimal",
};

const LAYOUTS: { id: LayoutKind; label: string; icon: React.ReactNode }[] = [
  { id: "left", label: "Left", icon: <AlignLeft className="h-4 w-4" /> },
  { id: "center", label: "Center", icon: <AlignCenter className="h-4 w-4" /> },
  { id: "bottom", label: "Bottom", icon: <PanelBottom className="h-4 w-4" /> },
  { id: "split", label: "Split", icon: <PanelLeft className="h-4 w-4" /> },
];

const FONTS: { id: FontKind; label: string }[] = [
  { id: "sans", label: "Jakarta" },
  { id: "serif", label: "Playfair" },
  { id: "mono", label: "Mono" },
  { id: "display", label: "Grotesk" },
];

const field =
  "w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-900 focus:border-sky-500 focus:outline-none dark:border-[#252834] dark:bg-[#161820] dark:text-white";
const label =
  "mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-gray-500";

export const StudioView: React.FC<StudioViewProps> = ({
  onBackToDashboard,
  initialTemplateId,
  initialProject,
}) => {
  const { token } = useAuth();
  const initial = initialTemplateId
    ? findTemplate(initialTemplateId)
    : undefined;

  const [design, setDesign] = useState<Design>(
    initialProject
      ? { ...BLANK_DESIGN, ...initialProject.design }
      : initial
        ? initial.design
        : BLANK_DESIGN,
  );
  const [paletteName, setPaletteName] = useState(initial?.theme ?? "midnight");
  const [projectName, setProjectName] = useState(
    initialProject?.name ?? (initial ? initial.title : "Untitled brand asset"),
  );
  const [tab, setTab] = useState<Tab>(
    initial || initialProject ? "text" : "templates",
  );
  const [zoom, setZoom] = useState(100);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [photoGroup, setPhotoGroup] = useState("all");
  const [exportOpen, setExportOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const patch = (p: Partial<Design>) => setDesign((d) => ({ ...d, ...p }));

  // Fit the artboard inside the viewport
  const stageRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 800, h: 500 });
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setBox({ w: el.clientWidth, h: el.clientHeight }),
    );
    ro.observe(el);
    setBox({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  const ratio = design.width / design.height;
  const fitW = Math.min(box.w - 64, (box.h - 64) * ratio);
  const shownW = Math.max(160, fitW * (zoom / 100));

  const templates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter(
      (t) =>
        (cat === "all" || t.category === cat) &&
        (!q ||
          t.title.toLowerCase().includes(q) ||
          t.tags.join(" ").toLowerCase().includes(q)),
    );
  }, [query, cat]);

  const photos = useMemo(
    () =>
      Object.entries(PHOTO_GROUPS)
        .filter(([k]) => photoGroup === "all" || k === photoGroup)
        .flatMap(([, g]) => g.ids),
    [photoGroup],
  );

  const applyTemplate = (id: string) => {
    const t = findTemplate(id);
    if (!t) return;
    setDesign(t.design);
    setPaletteName(t.theme);
    setProjectName(t.title);
    setZoom(100);
  };

  const applyPalette = (name: string) => {
    const p = PALETTES[name];
    setPaletteName(name);
    patch({ from: p.from, to: p.to, accent: p.accent, text: p.text });
  };

  const fileName = `${
    projectName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "snapbrand"
  }`;

  const exportAs = async (
    type: "image/png" | "image/jpeg" | "image/webp",
    scale: 1 | 2,
  ) => {
    setExportOpen(false);
    setBusy(true);
    setNotice("");
    try {
      const c = await renderToCanvas(design, design.width * scale);
      const blob = await canvasToBlob(c, type);
      if (!blob) throw new Error("Export failed");
      const ext =
        type === "image/png" ? "png" : type === "image/jpeg" ? "jpg" : "webp";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}${scale === 2 ? "@2x" : ""}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      setNotice(
        "Export failed. The photo could not be read; try another photo or check your connection.",
      );
    } finally {
      setBusy(false);
    }
  };

  const save = async () => {
    if (!token) {
      setNotice("Sign in to save projects to your library.");
      return;
    }
    try {
      const res = await fetch("/api/v1/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: projectName,
          width: design.width,
          height: design.height,
          theme: OG_THEME[paletteName] ?? "cyber",
          headline: design.headline,
          subtitle: design.subtitle,
          badgeText: design.badge,
          canvasData: design,
        }),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } else setNotice("Could not save the project.");
    } catch {
      setNotice("Could not reach the server.");
    }
  };

  const ogUrl = `${window.location.origin}/api/v1/render/og?title=${encodeURIComponent(design.headline)}&subtitle=${encodeURIComponent(design.subtitle)}&theme=${OG_THEME[paletteName] ?? "cyber"}&badge=${encodeURIComponent(design.badge)}`;
  const copyEmbed = () => {
    navigator.clipboard.writeText(
      `<meta property="og:image" content="${ogUrl}" />`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "templates",
      label: "Templates",
      icon: <LayoutTemplate className="h-4 w-4" />,
    },
    { id: "photos", label: "Photos", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "text", label: "Text", icon: <Type className="h-4 w-4" /> },
    { id: "style", label: "Style", icon: <Palette className="h-4 w-4" /> },
    { id: "brand", label: "Brand", icon: <Shapes className="h-4 w-4" /> },
  ];

  const slider = (
    name: string,
    value: number,
    min: number,
    max: number,
    step: number,
    on: (v: number) => void,
    fmt: (v: number) => string,
  ) => (
    <div>
      <div className="mb-1.5 flex justify-between">
        <span className={label.replace("mb-1.5 ", "")}>{name}</span>
        <span className="font-mono text-[10px] text-gray-500">
          {fmt(value)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => on(Number(e.target.value))}
        className="w-full accent-sky-500"
      />
    </div>
  );

  return (
    <div className="flex h-screen select-none flex-col overflow-hidden bg-[#F2F1ED] text-gray-900 dark:bg-[#0B0D12] dark:text-gray-100">
      {/* Top bar */}
      <header className="z-20 flex h-14 items-center justify-between gap-3 border-b border-gray-200 bg-white px-3 dark:border-[#1E212A] dark:bg-[#12141A]">
        <div className="flex min-w-0 items-center gap-3">
          {onBackToDashboard && (
            <button
              onClick={onBackToDashboard}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-[#1B1E26] dark:hover:text-white"
              aria-label="Back"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div className="hidden sm:block">
            <BrandLogo size="sm" />
          </div>
          <span className="hidden text-gray-300 dark:text-gray-700 sm:inline">
            /
          </span>
          <input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-40 min-w-0 rounded bg-transparent px-2 py-1 text-sm font-semibold hover:bg-gray-100 focus:bg-gray-100 focus:outline-none dark:hover:bg-[#1B1E26] dark:focus:bg-[#1B1E26] sm:w-56"
          />
          <select
            value={
              PLATFORMS.find(
                (p) => p.width === design.width && p.height === design.height,
              )?.id ?? "custom"
            }
            onChange={(e) => {
              const p = PLATFORMS.find((x) => x.id === e.target.value);
              if (p) patch({ width: p.width, height: p.height });
            }}
            className="hidden rounded-lg border border-gray-200 bg-gray-100 px-2.5 py-1.5 text-xs dark:border-[#262A35] dark:bg-[#181B22] md:block"
          >
            <option value="custom" disabled>
              {design.width} x {design.height}
            </option>
            {PLATFORMS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} ({p.width} x {p.height})
              </option>
            ))}
          </select>
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          <button
            onClick={() => setZoom(Math.max(50, zoom - 10))}
            className="rounded p-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            aria-label="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            onClick={() => setZoom(100)}
            className="w-12 text-center font-mono text-xs text-gray-500"
          >
            {zoom}%
          </button>
          <button
            onClick={() => setZoom(Math.min(160, zoom + 10))}
            className="rounded p-1.5 text-gray-400 hover:text-gray-900 dark:hover:text-white"
            aria-label="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={save}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-[#262A35] dark:text-gray-300 dark:hover:bg-[#1B1E26]"
          >
            {saved ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{saved ? "Saved" : "Save"}</span>
          </button>
          <button
            onClick={copyEmbed}
            className="hidden items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-[#262A35] dark:text-gray-300 dark:hover:bg-[#1B1E26] sm:flex"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Embed tag"}
          </button>
          <div className="relative">
            <button
              onClick={() => setExportOpen(!exportOpen)}
              disabled={busy}
              className="flex items-center gap-1.5 rounded-lg bg-gray-950 px-3.5 py-1.5 text-xs font-bold text-white disabled:opacity-60 dark:bg-white dark:text-gray-950"
            >
              <Download className="h-3.5 w-3.5" />
              {busy ? "Rendering" : "Export"}
              <ChevronDown className="h-3 w-3" />
            </button>
            {exportOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white text-xs shadow-2xl dark:border-[#262A35] dark:bg-[#161820]">
                {(
                  [
                    [
                      "PNG",
                      "image/png",
                      1,
                      `${design.width} x ${design.height}`,
                    ],
                    [
                      "PNG @2x",
                      "image/png",
                      2,
                      `${design.width * 2} x ${design.height * 2}`,
                    ],
                    ["JPG", "image/jpeg", 1, "smaller file"],
                    ["WebP", "image/webp", 1, "web optimised"],
                  ] as const
                ).map(([n, t, s, note]) => (
                  <button
                    key={n}
                    onClick={() => exportAs(t, s)}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-gray-100 dark:hover:bg-white/5"
                  >
                    <span className="font-semibold">{n}</span>
                    <span className="font-mono text-[10px] text-gray-500">
                      {note}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Tool rail */}
        <nav className="flex w-16 flex-col items-center gap-1 border-r border-gray-200 bg-white py-3 dark:border-[#1E212A] dark:bg-[#0E1015]">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex w-14 flex-col items-center gap-1 rounded-xl py-2.5 text-[10px] font-semibold transition-colors ${
                tab === t.id
                  ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-white/5 dark:hover:text-white"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </nav>

        {/* Panel */}
        <aside className="flex w-[300px] flex-col border-r border-gray-200 bg-white dark:border-[#1E212A] dark:bg-[#12141A]">
          <div className="flex-1 space-y-5 overflow-y-auto p-4">
            {tab === "templates" && (
              <>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`Search ${CATALOG.length} templates`}
                    className={`${field} pl-8 select-text`}
                  />
                </div>
                <div className="-mx-1 flex flex-wrap gap-1.5">
                  {[{ id: "all", label: "All", icon: "" }, ...PLATFORMS].map(
                    (p) => (
                      <button
                        key={p.id}
                        onClick={() => setCat(p.id)}
                        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                          cat === p.id
                            ? "border-gray-950 bg-gray-950 text-white dark:border-white dark:bg-white dark:text-gray-950"
                            : "border-gray-200 text-gray-600 hover:border-gray-400 dark:border-[#262A35] dark:text-gray-400"
                        }`}
                      >
                        {p.icon && <BrandIcon slug={p.icon} size={11} />}
                        {p.id === "all" ? "All" : (SHORT[p.id] ?? p.label)}
                      </button>
                    ),
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {templates.slice(0, 60).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => applyTemplate(t.id)}
                      className="group overflow-hidden rounded-lg border border-gray-200 text-left transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:shadow-lg dark:border-[#262A35]"
                      title={t.title}
                    >
                      <DesignCanvas design={t.design} res={360} />
                      <div className="truncate bg-gray-50 px-2 py-1.5 text-[10px] font-medium text-gray-600 dark:bg-[#0E1015] dark:text-gray-400">
                        {t.title}
                      </div>
                    </button>
                  ))}
                </div>
                {templates.length === 0 && (
                  <p className="text-center text-xs text-gray-500">
                    No templates match.
                  </p>
                )}
              </>
            )}

            {tab === "photos" && (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    ["all", "All"],
                    ...Object.entries(PHOTO_GROUPS).map(([k, g]) => [
                      k,
                      g.label,
                    ]),
                  ].map(([k, l]) => (
                    <button
                      key={k}
                      onClick={() => setPhotoGroup(k)}
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                        photoGroup === k
                          ? "border-gray-950 bg-gray-950 text-white dark:border-white dark:bg-white dark:text-gray-950"
                          : "border-gray-200 text-gray-600 dark:border-[#262A35] dark:text-gray-400"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => patch({ photo: null })}
                  className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold ${
                    design.photo === null
                      ? "border-sky-500 text-sky-600"
                      : "border-gray-200 text-gray-600 dark:border-[#262A35] dark:text-gray-300"
                  }`}
                >
                  Gradient only (no photo)
                </button>
                <div className="grid grid-cols-3 gap-1.5">
                  {photos.map((id) => (
                    <button
                      key={id}
                      onClick={() => patch({ photo: id })}
                      className={`aspect-square overflow-hidden rounded-md ring-2 transition-all ${
                        design.photo === id
                          ? "ring-sky-500"
                          : "ring-transparent hover:ring-gray-400"
                      }`}
                    >
                      <img
                        src={photoUrl(id, 240)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                {slider(
                  "Colour wash",
                  design.overlay,
                  0,
                  0.9,
                  0.01,
                  (v) => patch({ overlay: v }),
                  (v) => `${Math.round(v * 100)}%`,
                )}
                {slider(
                  "Blur",
                  design.blur,
                  0,
                  30,
                  1,
                  (v) => patch({ blur: v }),
                  (v) => `${v}px`,
                )}
              </>
            )}

            {tab === "text" && (
              <>
                <div>
                  <span className={label}>Headline</span>
                  <textarea
                    rows={2}
                    value={design.headline}
                    onChange={(e) => patch({ headline: e.target.value })}
                    className={`${field} select-text`}
                  />
                </div>
                <div>
                  <span className={label}>Subtitle</span>
                  <textarea
                    rows={3}
                    value={design.subtitle}
                    onChange={(e) => patch({ subtitle: e.target.value })}
                    className={`${field} select-text`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className={label}>Badge</span>
                    <input
                      value={design.badge}
                      onChange={(e) => patch({ badge: e.target.value })}
                      className={`${field} select-text`}
                    />
                  </div>
                  <div>
                    <span className={label}>Handle / URL</span>
                    <input
                      value={design.footer}
                      onChange={(e) => patch({ footer: e.target.value })}
                      className={`${field} select-text`}
                    />
                  </div>
                </div>
                {slider(
                  "Text size",
                  design.textScale,
                  0.6,
                  1.6,
                  0.05,
                  (v) => patch({ textScale: v }),
                  (v) => `${Math.round(v * 100)}%`,
                )}
                <div>
                  <span className={label}>Layout</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {LAYOUTS.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => patch({ layout: l.id })}
                        className={`flex flex-col items-center gap-1 rounded-lg border py-2 text-[10px] font-semibold ${
                          design.layout === l.id
                            ? "border-sky-500 bg-sky-500/10 text-sky-600 dark:text-sky-400"
                            : "border-gray-200 text-gray-600 dark:border-[#262A35] dark:text-gray-400"
                        }`}
                      >
                        {l.icon}
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className={label}>Typeface</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {FONTS.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => patch({ font: f.id })}
                        className={`rounded-lg border px-3 py-2.5 text-left ${
                          design.font === f.id
                            ? "border-sky-500 bg-sky-500/10"
                            : "border-gray-200 dark:border-[#262A35]"
                        }`}
                      >
                        <span
                          className="block text-xl font-bold leading-none"
                          style={{ fontFamily: FONT_STACKS[f.id] }}
                        >
                          Aa
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {f.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === "style" && (
              <>
                <div>
                  <span className={label}>Palettes</span>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(PALETTES).map(([name, p]) => (
                      <button
                        key={name}
                        onClick={() => applyPalette(name)}
                        className={`overflow-hidden rounded-xl border text-left ${
                          paletteName === name
                            ? "border-sky-500 ring-1 ring-sky-500"
                            : "border-gray-200 dark:border-[#262A35]"
                        }`}
                      >
                        <div
                          className="h-10"
                          style={{
                            background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                            boxShadow: `inset 0 -4px 0 ${p.accent}`,
                          }}
                        />
                        <div className="px-2.5 py-1.5 text-[11px] font-semibold capitalize">
                          {name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      ["Background from", "from"],
                      ["Background to", "to"],
                      ["Accent", "accent"],
                      ["Text", "text"],
                    ] as const
                  ).map(([l, k]) => (
                    <label key={k} className="block">
                      <span className={label}>{l}</span>
                      <div className="flex items-center gap-2 rounded-lg border border-gray-200 p-1.5 dark:border-[#262A35]">
                        <input
                          type="color"
                          value={design[k]}
                          onChange={(e) =>
                            patch({ [k]: e.target.value } as Partial<Design>)
                          }
                          className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                        />
                        <span className="font-mono text-[10px] text-gray-500">
                          {design[k]}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
                {slider(
                  "Colour wash",
                  design.overlay,
                  0,
                  0.9,
                  0.01,
                  (v) => patch({ overlay: v }),
                  (v) => `${Math.round(v * 100)}%`,
                )}
              </>
            )}

            {tab === "brand" && (
              <>
                <p className="text-xs leading-relaxed text-gray-500">
                  Pick the platform mark shown in the corner of your design.
                </p>
                <button
                  onClick={() => patch({ icon: null })}
                  className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold ${
                    design.icon === null
                      ? "border-sky-500 text-sky-600"
                      : "border-gray-200 text-gray-600 dark:border-[#262A35] dark:text-gray-300"
                  }`}
                >
                  No icon
                </button>
                <div className="grid grid-cols-4 gap-2">
                  {ICON_LIST.map((i) => (
                    <button
                      key={i.slug}
                      onClick={() => patch({ icon: i.slug })}
                      title={i.title}
                      className={`flex aspect-square items-center justify-center rounded-xl border transition-all hover:-translate-y-0.5 ${
                        design.icon === i.slug
                          ? "border-sky-500 bg-sky-500/10"
                          : "border-gray-200 dark:border-[#262A35]"
                      }`}
                    >
                      <BrandIcon
                        slug={i.slug}
                        size={20}
                        colored
                        className="text-gray-900 dark:text-white"
                      />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          {notice && (
            <div className="border-t border-amber-300/40 bg-amber-50 px-4 py-2.5 text-[11px] text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
              {notice}
            </div>
          )}
        </aside>

        {/* Artboard */}
        <main
          ref={stageRef}
          className="canvas-grid-pattern relative flex flex-1 items-center justify-center overflow-auto bg-gray-100 dark:bg-[#0B0D12]"
        >
          <div
            style={{ width: shownW }}
            className="shrink-0 overflow-hidden rounded-md shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/20"
          >
            <DesignCanvas
              design={design}
              res={Math.min(design.width, 1600)}
              lazy={false}
            />
          </div>
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] text-white backdrop-blur">
            {design.width} x {design.height} px
          </div>
        </main>
      </div>
    </div>
  );
};
