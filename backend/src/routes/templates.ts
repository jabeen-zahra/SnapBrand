import { Router, Request, Response } from "express";
import {
  PHOTO_GROUPS,
  PLATFORMS,
  buildTemplateMeta,
  type TemplateMeta,
} from "../data/catalogData";

const router = Router();

export type Template = TemplateMeta;

export const SEED_TEMPLATES: Template[] = buildTemplateMeta();

const photoUrl = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const withPreview = (t: Template) => ({
  ...t,
  photoUrl: photoUrl(t.photo),
});

// GET /api/v1/templates/categories - one category per publishing platform
router.get("/categories", (req: Request, res: Response) => {
  const categories = Array.from(new Set(SEED_TEMPLATES.map((t) => t.category)));
  res.json({ success: true, count: categories.length, categories });
});

// GET /api/v1/templates/platforms - canvas specs for every supported platform
router.get("/platforms", (req: Request, res: Response) => {
  res.json({
    success: true,
    count: PLATFORMS.length,
    platforms: PLATFORMS.map((p) => ({
      ...p,
      templates: SEED_TEMPLATES.filter((t) => t.category === p.id).length,
    })),
  });
});

// GET /api/v1/templates/photos - curated photo library grouped by collection
router.get("/photos", (req: Request, res: Response) => {
  const groups = Object.entries(PHOTO_GROUPS).map(([id, g]) => ({
    id,
    label: g.label,
    count: g.ids.length,
    photos: g.ids.map((pid) => ({ id: pid, url: photoUrl(pid, 800) })),
  }));
  res.json({
    success: true,
    count: groups.reduce((n, g) => n + g.count, 0),
    groups,
  });
});

// GET /api/v1/templates?category=&niche=&q=&limit=&offset=
router.get("/", (req: Request, res: Response) => {
  const { category, niche, q, limit, offset } = req.query;
  let list = SEED_TEMPLATES;
  if (typeof category === "string" && category) {
    list = list.filter((t) => t.category === category);
  }
  if (typeof niche === "string" && niche) {
    list = list.filter((t) => t.niche === niche);
  }
  if (typeof q === "string" && q.trim()) {
    const needle = q.trim().toLowerCase();
    list = list.filter(
      (t) =>
        t.title.toLowerCase().includes(needle) ||
        t.tags.join(" ").toLowerCase().includes(needle),
    );
  }
  const start = Math.max(0, Number(offset) || 0);
  const size = Number(limit) > 0 ? Math.min(Number(limit), 200) : list.length;
  res.setHeader("X-Total-Count", String(list.length));
  res.json(list.slice(start, start + size).map(withPreview));
});

// GET /api/v1/templates/:id
router.get("/:id", (req: Request, res: Response) => {
  const found = SEED_TEMPLATES.find((t) => t.id === req.params.id);
  if (!found) {
    return res.status(404).json({ error: "Template not found." });
  }
  res.json(withPreview(found));
});

export default router;
