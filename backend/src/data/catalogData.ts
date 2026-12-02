/**
 * SnapBrand template catalog data (pure data, no imports).
 * The backend keeps a verbatim copy at backend/src/data/catalogData.ts;
 * run scripts/sync_catalog.sh after editing so both stay identical.
 */

// Curated, licence-free Unsplash photographs (each verified to resolve).
const PHOTO_IDS = [
  "1431540015161-0bf868a2d407",
  "1432821596592-e2c18b78144f",
  "1439066615861-d1af74d74000",
  "1441974231531-c6227db76b6e",
  "1449824913935-59a10b8d2000",
  "1451187580459-43490279c0fa",
  "1454496522488-7a8e488e8606",
  "1455390582262-044cdead277a",
  "1456324504439-367cee3b3c32",
  "1460925895917-afdab827c52f",
  "1461749280684-dccba630e2f6",
  "1464822759023-fed622ff2c3b",
  "1465146344425-f00d5f5c8f07",
  "1469474968028-56623f02e42e",
  "1470071459604-3b5ec3a7fe05",
  "1470225620780-dba8ba36b745",
  "1472099645785-5658abf4ff4e",
  "1476514525535-07fb3b4ae5f1",
  "1477959858617-67f85cf4f1df",
  "1478720568477-152d9b164e26",
  "1485827404703-89b55fcc595e",
  "1485846234645-a62644f84728",
  "1486312338219-ce68d2c6f44d",
  "1486406146926-c627a92ad1ab",
  "1488590528505-98d2b5aba04b",
  "1489599849927-2ee91cede3ba",
  "1490750967868-88aa4486c946",
  "1492691527719-9d1e07e534b4",
  "1493225457124-a3eb161ffa5f",
  "1493246507139-91e8fad9978e",
  "1494790108377-be9c29b29330",
  "1497215728101-856f4ea42174",
  "1497366216548-37526070297c",
  "1498049794561-7780e7231661",
  "1498050108023-c5249f4df085",
  "1498758536662-35b82cd15e29",
  "1499750310107-5fef28a66643",
  "1500530855697-b586d89ba3ee",
  "1500648767791-00dcc994a43e",
  "1501785888041-af3ef285b470",
  "1502602898657-3e91760cbb34",
  "1503899036084-c55cdd92da26",
  "1504384308090-c894fdcc538d",
  "1504672281656-e4981d70414b",
  "1506794778202-cad84cf45f1d",
  "1506905925346-21bda4d32df4",
  "1507003211169-0a1dd7228f2d",
  "1507525428034-b723cf961d3e",
  "1508615039623-a25605d2b022",
  "1511216335778-7cb8f49fa7a3",
  "1511671782779-c97d3d27a1d4",
  "1514565131-fce0801e5785",
  "1516280440614-37939bbacd81",
  "1516321318423-f06f85e504b3",
  "1517694712202-14dd9538aa97",
  "1517841905240-472988babdf9",
  "1518531933037-91b2f5f229cc",
  "1518770660439-4636190af475",
  "1518837695005-2083093ee35b",
  "1519125323398-675f0ddb6308",
  "1519337265831-281ec6cc8514",
  "1519389950473-47ba0277781c",
  "1519501025264-65ba15a82390",
  "1519608487953-e999c86e7455",
  "1519681393784-d120267933ba",
  "1520454974749-611b7248ffdb",
  "1521737604893-d14cc237f11d",
  "1522071820081-009f0129c71c",
  "1522199755839-a2bacb67c546",
  "1522202176988-66273c2fd55f",
  "1524758631624-e2822e304c36",
  "1526374965328-7f61d4dc18c5",
  "1529626455594-4ff0802cfb7e",
  "1531297484001-80022131f5a1",
  "1534528741775-53994a69daeb",
  "1534723452862-4c874018d66d",
  "1541701494587-cb58502866ab",
  "1542744173-8e7e53415bb0",
  "1542831371-29b0f74f9713",
  "1544005313-94ddf0286df2",
  "1550684848-fac1c5b4e853",
  "1550751827-4bd374c3f58b",
  "1551288049-bebda4e38f71",
  "1551434678-e076c223a692",
  "1553356084-58ef4a67b2a7",
  "1553877522-43269d4ea984",
  "1555066931-4365d14bab8c",
  "1556761175-5973dc0f32e7",
  "1557682250-33bd709cbe85",
  "1558494949-ef010cbdcc31",
  "1558591710-4b4a1ae0f04d",
  "1563089145-599997674d42",
  "1573496359142-b8d87734a5a2",
  "1579546929518-9e396f3cc809",
  "1587620962725-abab7fe55159",
  "1604871000636-074fa5117945",
  "1605379399642-870262d3d051",
  "1618005182384-a83a8bd57fbe",
  "1620641788421-7a1c342ea42e",
  "1627398242454-45a1465c2479",
];
const pick = (...n: number[]) => n.map((i) => PHOTO_IDS[i]);

export const PHOTO_GROUPS: Record<string, { label: string; ids: string[] }> = {
  tech: {
    label: "Code & Tech",
    ids: pick(10, 24, 34, 54, 78, 86, 94, 96, 99, 81, 57, 71, 73, 89),
  },
  work: {
    label: "Workspace",
    ids: pick(
      22,
      36,
      53,
      60,
      61,
      66,
      67,
      68,
      69,
      83,
      85,
      77,
      87,
      31,
      32,
      42,
      0,
      35,
      70,
      33,
    ),
  },
  nature: {
    label: "Nature",
    ids: pick(2, 3, 6, 11, 12, 13, 14, 17, 29, 37, 39, 45, 47, 58, 64, 65, 26),
  },
  city: {
    label: "City",
    ids: pick(4, 18, 23, 40, 41, 51, 62, 63),
  },
  abstract: {
    label: "Abstract",
    ids: pick(76, 80, 84, 88, 90, 91, 93, 95, 97, 98),
  },
  creative: {
    label: "Music & Film",
    ids: pick(15, 28, 50, 52, 19, 21, 25, 7, 8, 1),
  },
  people: {
    label: "Portraits",
    ids: pick(16, 30, 38, 44, 46, 55, 72, 74, 79, 92),
  },
  data: {
    label: "Data & Cloud",
    ids: pick(9, 82, 5, 57, 89, 81),
  },
};

export interface PlatformSpec {
  id: string;
  label: string;
  icon: string;
  width: number;
  height: number;
  handle: string;
  group: "dev" | "social" | "video" | "business" | "creator";
}

export const PLATFORMS: PlatformSpec[] = [
  {
    id: "github",
    label: "GitHub README Banner",
    icon: "github",
    width: 1280,
    height: 640,
    handle: "github.com/yourname",
    group: "dev",
  },
  {
    id: "twitter",
    label: "X Profile Header",
    icon: "x",
    width: 1500,
    height: 500,
    handle: "@yourhandle",
    group: "social",
  },
  {
    id: "linkedin",
    label: "LinkedIn Banner",
    icon: "linkedin",
    width: 1584,
    height: 396,
    handle: "linkedin.com/in/you",
    group: "business",
  },
  {
    id: "youtube",
    label: "YouTube Thumbnail",
    icon: "youtube",
    width: 1280,
    height: 720,
    handle: "youtube.com/@channel",
    group: "video",
  },
  {
    id: "youtube-banner",
    label: "YouTube Channel Art",
    icon: "youtube",
    width: 2560,
    height: 1440,
    handle: "youtube.com/@channel",
    group: "video",
  },
  {
    id: "instagram",
    label: "Instagram Post",
    icon: "instagram",
    width: 1080,
    height: 1080,
    handle: "@yourbrand",
    group: "social",
  },
  {
    id: "instagram-story",
    label: "Instagram Story",
    icon: "instagram",
    width: 1080,
    height: 1920,
    handle: "@yourbrand",
    group: "social",
  },
  {
    id: "opengraph",
    label: "Open Graph Card",
    icon: "opengraph",
    width: 1200,
    height: 630,
    handle: "yourdomain.com",
    group: "dev",
  },
  {
    id: "producthunt",
    label: "Product Hunt Gallery",
    icon: "producthunt",
    width: 1270,
    height: 760,
    handle: "producthunt.com/products",
    group: "business",
  },
  {
    id: "twitch",
    label: "Twitch Banner",
    icon: "twitch",
    width: 1200,
    height: 480,
    handle: "twitch.tv/yourname",
    group: "video",
  },
  {
    id: "discord",
    label: "Discord Server Banner",
    icon: "discord",
    width: 960,
    height: 540,
    handle: "discord.gg/invite",
    group: "social",
  },
  {
    id: "devto",
    label: "DEV Post Cover",
    icon: "devdotto",
    width: 1000,
    height: 420,
    handle: "dev.to/yourname",
    group: "dev",
  },
  {
    id: "medium",
    label: "Medium Story Cover",
    icon: "medium",
    width: 1400,
    height: 788,
    handle: "medium.com/@you",
    group: "creator",
  },
  {
    id: "pinterest",
    label: "Pinterest Pin",
    icon: "pinterest",
    width: 1000,
    height: 1500,
    handle: "pinterest.com/yourbrand",
    group: "creator",
  },
  {
    id: "facebook",
    label: "Facebook Cover",
    icon: "facebook",
    width: 1640,
    height: 624,
    handle: "facebook.com/yourpage",
    group: "social",
  },
  {
    id: "tiktok",
    label: "TikTok Cover",
    icon: "tiktok",
    width: 1080,
    height: 1920,
    handle: "@yourbrand",
    group: "video",
  },
  {
    id: "spotify",
    label: "Spotify Playlist Cover",
    icon: "spotify",
    width: 1000,
    height: 1000,
    handle: "open.spotify.com",
    group: "creator",
  },
  {
    id: "behance",
    label: "Behance Project Cover",
    icon: "behance",
    width: 1400,
    height: 788,
    handle: "behance.net/yourname",
    group: "creator",
  },
  {
    id: "reddit",
    label: "Reddit Community Banner",
    icon: "reddit",
    width: 1920,
    height: 384,
    handle: "r/yourcommunity",
    group: "social",
  },
  {
    id: "hashnode",
    label: "Hashnode Blog Cover",
    icon: "hashnode",
    width: 1600,
    height: 840,
    handle: "yourname.hashnode.dev",
    group: "dev",
  },
];

export interface PaletteSpec {
  accent: string;
  text: string;
  from: string;
  to: string;
}

export const PALETTES: Record<string, PaletteSpec> = {
  midnight: {
    accent: "#38BDF8",
    text: "#FFFFFF",
    from: "#0B1220",
    to: "#1E293B",
  },
  ember: { accent: "#FB923C", text: "#FFF7ED", from: "#2A1208", to: "#7C2D12" },
  forest: {
    accent: "#34D399",
    text: "#ECFDF5",
    from: "#06251B",
    to: "#064E3B",
  },
  violet: {
    accent: "#A78BFA",
    text: "#FFFFFF",
    from: "#1E1B4B",
    to: "#4C1D95",
  },
  rose: { accent: "#FB7185", text: "#FFF1F2", from: "#3B0A1B", to: "#9F1239" },
  sand: { accent: "#FDBA74", text: "#FFFBF5", from: "#44403C", to: "#1C1917" },
  mono: { accent: "#E5E7EB", text: "#FFFFFF", from: "#0A0A0A", to: "#262626" },
};

export type LayoutKind = "left" | "center" | "bottom" | "split";
export type FontKind = "sans" | "serif" | "mono" | "display";

export interface NicheSpec {
  id: string;
  label: string;
  photoGroup: string;
  headline: string;
  subtitle: string;
  badge: string;
  palette: string;
  font: FontKind;
  layout: LayoutKind;
  overlay: number;
}

export const NICHES: NicheSpec[] = [
  {
    id: "devops",
    label: "DevOps",
    photoGroup: "tech",
    headline: "Ship Faster. Break Nothing.",
    subtitle: "Zero-downtime delivery for modern engineering teams",
    badge: "CI/CD",
    palette: "midnight",
    font: "mono",
    layout: "left",
    overlay: 0.62,
  },
  {
    id: "saas",
    label: "SaaS Launch",
    photoGroup: "abstract",
    headline: "Version 2.0 Is Live",
    subtitle: "Everything you asked for, shipped today",
    badge: "NEW RELEASE",
    palette: "violet",
    font: "sans",
    layout: "left",
    overlay: 0.35,
  },
  {
    id: "opensource",
    label: "Open Source",
    photoGroup: "tech",
    headline: "Built in the Open",
    subtitle: "Star the repo, send a pull request, join the community",
    badge: "OPEN SOURCE",
    palette: "forest",
    font: "mono",
    layout: "bottom",
    overlay: 0.6,
  },
  {
    id: "photographer",
    label: "Photographer",
    photoGroup: "nature",
    headline: "Chasing the Light",
    subtitle: "Landscape and travel photography portfolio",
    badge: "PORTFOLIO",
    palette: "sand",
    font: "serif",
    layout: "bottom",
    overlay: 0.3,
  },
  {
    id: "podcast",
    label: "Podcast",
    photoGroup: "creative",
    headline: "Conversations That Matter",
    subtitle: "New episodes every Thursday, wherever you listen",
    badge: "NEW EPISODE",
    palette: "ember",
    font: "display",
    layout: "left",
    overlay: 0.55,
  },
  {
    id: "indie",
    label: "Indie Maker",
    photoGroup: "work",
    headline: "Building in Public",
    subtitle: "Weekly notes from a one-person product studio",
    badge: "MAKER LOG",
    palette: "midnight",
    font: "sans",
    layout: "left",
    overlay: 0.55,
  },
  {
    id: "travel",
    label: "Travel",
    photoGroup: "nature",
    headline: "Wander More",
    subtitle: "Field notes from 40 countries and counting",
    badge: "TRAVEL JOURNAL",
    palette: "forest",
    font: "serif",
    layout: "center",
    overlay: 0.4,
  },
  {
    id: "music",
    label: "Music Release",
    photoGroup: "creative",
    headline: "New Single Out Now",
    subtitle: "Stream everywhere. Turn it up.",
    badge: "OUT NOW",
    palette: "rose",
    font: "display",
    layout: "center",
    overlay: 0.5,
  },
  {
    id: "fashion",
    label: "Fashion",
    photoGroup: "people",
    headline: "Spring Collection",
    subtitle: "Considered pieces, made to last",
    badge: "LOOKBOOK",
    palette: "sand",
    font: "serif",
    layout: "split",
    overlay: 0.25,
  },
  {
    id: "hiring",
    label: "Hiring",
    photoGroup: "work",
    headline: "We Are Hiring",
    subtitle: "Join a remote-first team building tools designers love",
    badge: "OPEN ROLES",
    palette: "violet",
    font: "sans",
    layout: "left",
    overlay: 0.58,
  },
  {
    id: "course",
    label: "Online Course",
    photoGroup: "work",
    headline: "Master Design in 30 Days",
    subtitle: "A hands-on cohort course with live feedback",
    badge: "ENROLLING NOW",
    palette: "ember",
    font: "display",
    layout: "left",
    overlay: 0.5,
  },
  {
    id: "agency",
    label: "Creative Agency",
    photoGroup: "abstract",
    headline: "Brands That Move",
    subtitle: "Identity, motion and digital product design",
    badge: "STUDIO",
    palette: "mono",
    font: "display",
    layout: "center",
    overlay: 0.3,
  },
  {
    id: "film",
    label: "Film and Video",
    photoGroup: "creative",
    headline: "Now Screening",
    subtitle: "Behind the scenes of our latest short film",
    badge: "PREMIERE",
    palette: "mono",
    font: "serif",
    layout: "bottom",
    overlay: 0.5,
  },
  {
    id: "data",
    label: "Data and Analytics",
    photoGroup: "data",
    headline: "Data That Decides",
    subtitle: "Dashboards your whole team will actually read",
    badge: "ANALYTICS",
    palette: "midnight",
    font: "sans",
    layout: "left",
    overlay: 0.55,
  },
  {
    id: "security",
    label: "Cyber Security",
    photoGroup: "tech",
    headline: "Zero Trust by Default",
    subtitle: "Security-first engineering from commit to cloud",
    badge: "DEVSECOPS",
    palette: "forest",
    font: "mono",
    layout: "left",
    overlay: 0.65,
  },
  {
    id: "ai",
    label: "AI Product",
    photoGroup: "data",
    headline: "Intelligence, Applied",
    subtitle: "Practical machine learning for real products",
    badge: "AI LABS",
    palette: "violet",
    font: "display",
    layout: "center",
    overlay: 0.5,
  },
  {
    id: "newsletter",
    label: "Newsletter",
    photoGroup: "creative",
    headline: "The Weekly Brief",
    subtitle: "One email. Five minutes. Everything that matters.",
    badge: "SUBSCRIBE",
    palette: "sand",
    font: "serif",
    layout: "left",
    overlay: 0.35,
  },
];

export interface TemplateMeta {
  id: string;
  title: string;
  category: string;
  platform: string;
  niche: string;
  width: number;
  height: number;
  theme: string;
  headline: string;
  subtitle: string;
  badge: string;
  photo: string;
  icon: string;
  tags: string[];
}

export const VARIANTS_PER_PLATFORM = 7;

export function buildTemplateMeta(): TemplateMeta[] {
  const out: TemplateMeta[] = [];
  PLATFORMS.forEach((p, pi) => {
    for (let k = 0; k < VARIANTS_PER_PLATFORM; k++) {
      const n = NICHES[(pi * 3 + k * 3) % NICHES.length];
      const pool = PHOTO_GROUPS[n.photoGroup].ids;
      const photo = pool[(pi + k * 3) % pool.length];
      out.push({
        id: `${p.id}-${n.id}-${k + 1}`,
        title: `${n.label} ${p.label}`,
        category: p.id,
        platform: p.label,
        niche: n.id,
        width: p.width,
        height: p.height,
        theme: n.palette,
        headline: n.headline,
        subtitle: n.subtitle,
        badge: n.badge,
        photo,
        icon: p.icon,
        tags: [n.label, p.label, PHOTO_GROUPS[n.photoGroup].label],
      });
    }
  });
  return out;
}
