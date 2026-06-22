/**
 * Generates on-brand SVG placeholder images for the Nesting Tree prototype.
 *
 * Direction: a premium residential developer — warm neutrals, espresso ink,
 * bark brown. Placeholders evoke ARCHITECTURE (building massing + window grids),
 * never nature. They are intentionally obvious placeholders (gradient + label +
 * "PLACEHOLDER") so the site renders while real photography is sourced. Every
 * path written here is listed in IMAGES_TODO.md. Re-run with:
 *   node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(__dirname, "..", "public");

// Warm premium palette (mirrors src/styles/global.css tokens).
const C = {
  cream: "#faf6ee",
  sand: "#f0e8d8",
  stone: "#e4dac6",
  sandDeep: "#d8c9ad",
  ink: "#211d17",
  bark: "#3a2c1e",
  bark900: "#2c2117",
  brass: "#a98742",
};

const escapeXml = (s) =>
  s.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]),
  );

// A faint architectural skyline (building massing + window grids) anchored to
// the lower-right, drawn in low-opacity ink so it reads as structure, not nature.
function skyline(w, h, stroke) {
  const towers = [
    { x: 0.56, wd: 0.13, top: 0.34 },
    { x: 0.7, wd: 0.16, top: 0.2 },
    { x: 0.87, wd: 0.11, top: 0.42 },
  ];
  let out = `<g opacity="0.16" fill="${stroke}">`;
  for (const t of towers) {
    const x = w * t.x;
    const bw = w * t.wd;
    const y = h * t.top;
    const bh = h - y;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}"/>`;
  }
  out += `</g>`;
  // window grid (knockout look via cream squares over the towers)
  out += `<g opacity="0.5" fill="${C.cream}">`;
  for (const t of towers) {
    const x = w * t.x;
    const bw = w * t.wd;
    const y = h * t.top;
    const cols = 3;
    const cellW = bw / (cols + 1);
    const winW = cellW * 0.55;
    for (let c = 1; c <= cols; c++) {
      const wx = x + cellW * c - winW / 2;
      for (let wy = y + h * 0.04; wy < h - h * 0.03; wy += h * 0.06) {
        out += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="${winW.toFixed(1)}" height="${(h * 0.03).toFixed(1)}"/>`;
      }
    }
  }
  out += `</g>`;
  return out;
}

function placeholder({ w = 1600, h = 1066, title, subtitle = "Placeholder image", tone = "warm" }) {
  const tones = {
    warm: [C.cream, C.sand, C.stone],
    sand: [C.sand, C.stone, C.sandDeep],
    stone: [C.cream, C.stone, C.sand],
    dark: [C.sand, C.bark, C.bark900],
    brass: [C.sand, C.stone, C.brass],
  };
  const [a, b, c] = tones[tone] ?? tones.warm;
  // On dark tiles, ink motif/text would vanish — use cream instead.
  const isDark = tone === "dark";
  const fg = isDark ? C.cream : C.ink;
  const fontTitle = Math.round(Math.min(w, h) * 0.06);
  const fontSub = Math.round(Math.min(w, h) * 0.028);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(title)} — placeholder">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="0.55" stop-color="${b}"/>
      <stop offset="1" stop-color="${c}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  ${skyline(w, h, fg)}
  <!-- brass baseline — a restrained premium detail -->
  <rect x="${w * 0.07}" y="${h * 0.6}" width="${w * 0.08}" height="3" fill="${C.brass}"/>
  <text x="${w * 0.07}" y="${h * 0.5}" font-family="Georgia, serif" font-weight="700" font-size="${fontTitle}" fill="${fg}">${escapeXml(title)}</text>
  <text x="${w * 0.07}" y="${h * 0.5 + fontTitle * 1.2}" font-family="system-ui, sans-serif" font-size="${fontSub}" letter-spacing="2" fill="${fg}" opacity="0.65">${escapeXml(subtitle.toUpperCase())}</text>
</svg>`;
}

function write(relPath, svg) {
  const full = resolve(publicDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, svg, "utf8");
  console.log("wrote", relPath);
}

// ---- Home hero (wide, above the fold) ----
write("images/hero/home.svg", placeholder({ w: 1920, h: 1080, title: "Modern homes in Karanjade", subtitle: "Hero — building exterior placeholder", tone: "dark" }));

// ---- About ----
write("images/about/story.svg", placeholder({ w: 1400, h: 1000, title: "Building since 2016", subtitle: "About — architecture placeholder", tone: "warm" }));
write("images/about/founder.svg", placeholder({ w: 900, h: 1100, title: "Shiv Gindodia", subtitle: "Founder portrait placeholder", tone: "sand" }));

// ---- Projects (hero + 3 gallery each, varied warm tones) ----
const projects = [
  { slug: "prithvi", name: "Prithvi", tone: "warm" },
  { slug: "shikhar", name: "Shikhar", tone: "dark" },
  { slug: "dhruva", name: "Dhruva", tone: "sand" },
  { slug: "rudra", name: "Rudra", tone: "stone" },
  { slug: "shaurya", name: "Shaurya", tone: "brass" },
];

for (const p of projects) {
  write(`images/projects/${p.slug}/hero.svg`, placeholder({ w: 1600, h: 1000, title: `Nesting Tree – ${p.name}`, subtitle: "Project — building exterior placeholder", tone: p.tone }));
  const labels = ["Exterior", "Interior", "Lifestyle"];
  for (let i = 1; i <= 3; i++) {
    write(`images/projects/${p.slug}/gallery-${i}.svg`, placeholder({ w: 1200, h: 900, title: `${p.name} · ${labels[i - 1]}`, subtitle: `${labels[i - 1]} placeholder`, tone: p.tone }));
  }
}

console.log("\nDone. All placeholder paths are tracked in IMAGES_TODO.md");
