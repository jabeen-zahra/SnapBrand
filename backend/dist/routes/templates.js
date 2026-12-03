"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SEED_TEMPLATES = void 0;
const express_1 = require("express");
const catalogData_1 = require("../data/catalogData");
const router = (0, express_1.Router)();
exports.SEED_TEMPLATES = (0, catalogData_1.buildTemplateMeta)();
const photoUrl = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const withPreview = (t) => ({
    ...t,
    photoUrl: photoUrl(t.photo),
});
// GET /api/v1/templates/categories - one category per publishing platform
router.get("/categories", (req, res) => {
    const categories = Array.from(new Set(exports.SEED_TEMPLATES.map((t) => t.category)));
    res.json({ success: true, count: categories.length, categories });
});
// GET /api/v1/templates/platforms - canvas specs for every supported platform
router.get("/platforms", (req, res) => {
    res.json({
        success: true,
        count: catalogData_1.PLATFORMS.length,
        platforms: catalogData_1.PLATFORMS.map((p) => ({
            ...p,
            templates: exports.SEED_TEMPLATES.filter((t) => t.category === p.id).length,
        })),
    });
});
// GET /api/v1/templates/photos - curated photo library grouped by collection
router.get("/photos", (req, res) => {
    const groups = Object.entries(catalogData_1.PHOTO_GROUPS).map(([id, g]) => ({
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
router.get("/", (req, res) => {
    const { category, niche, q, limit, offset } = req.query;
    let list = exports.SEED_TEMPLATES;
    if (typeof category === "string" && category) {
        list = list.filter((t) => t.category === category);
    }
    if (typeof niche === "string" && niche) {
        list = list.filter((t) => t.niche === niche);
    }
    if (typeof q === "string" && q.trim()) {
        const needle = q.trim().toLowerCase();
        list = list.filter((t) => t.title.toLowerCase().includes(needle) ||
            t.tags.join(" ").toLowerCase().includes(needle));
    }
    const start = Math.max(0, Number(offset) || 0);
    const size = Number(limit) > 0 ? Math.min(Number(limit), 200) : list.length;
    res.setHeader("X-Total-Count", String(list.length));
    res.json(list.slice(start, start + size).map(withPreview));
});
// GET /api/v1/templates/:id
router.get("/:id", (req, res) => {
    const found = exports.SEED_TEMPLATES.find((t) => t.id === req.params.id);
    if (!found) {
        return res.status(404).json({ error: "Template not found." });
    }
    res.json(withPreview(found));
});
exports.default = router;
