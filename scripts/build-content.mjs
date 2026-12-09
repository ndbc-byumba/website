// Compiles Decap CMS entries (events, staff, site settings) into static JSON for the public site.
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("assets/data");
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const image = (v, folder) => {
  const p = str(v, 300).replace(/^\/+/, "");
  return new RegExp(`^images/${folder}/[A-Za-z0-9._/-]+$`).test(p) && !p.includes("..") ? p : "";
};
const isoDate = (v) => { const t = Date.parse(v); return Number.isNaN(t) ? "" : new Date(t).toISOString(); };

async function readJson(file) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { if (error.code !== "ENOENT") console.warn(`Skipping ${file}: ${error.message}`); return null; }
}
async function readFolder(dir) {
  const folder = path.resolve(dir);
  let names = [];
  try { names = (await readdir(folder)).filter((n) => n.endsWith(".json")).sort(); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
  const rows = [];
  for (const name of names) { const row = await readJson(path.join(folder, name)); if (row && typeof row === "object") rows.push(row); }
  return rows;
}

const events = (await readFolder("content/events"))
  .filter((r) => r.published !== false && str(r.title, 140))
  .map((r) => ({
    title: str(r.title, 140), title_fr: str(r.title_fr, 140),
    type: ["event", "announcement", "news"].includes(r.type) ? r.type : "news",
    date: isoDate(r.date), location: str(r.location, 140),
    image: image(r.image, "events"),
    summary: str(r.summary, 300), summary_fr: str(r.summary_fr, 300),
    body: str(r.body, 6000), body_fr: str(r.body_fr, 6000)
  }))
  .sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));

const staff = (await readFolder("content/staff"))
  .filter((r) => r.published !== false && str(r.name, 100))
  .map((r) => ({
    name: str(r.name, 100), role: str(r.role, 120), role_fr: str(r.role_fr, 120),
    photo: image(r.photo, "staff"),
    bio: str(r.bio, 500), bio_fr: str(r.bio_fr, 500),
    order: Number.isFinite(Number(r.order)) ? Number(r.order) : 100
  }))
  .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

const raw = (await readJson(path.resolve("content/site/settings.json"))) || {};
const site = {};
for (const [key, max] of [["notice", 200], ["hero_image_alt", 200], ["hero_lead", 400], ["headmistress_name", 100],
  ["welcome_quote", 200], ["welcome_message", 3000], ["admissions_text", 600], ["address", 160], ["contact_note", 500]]) {
  const en = str(raw[key], max), fr = str(raw[`${key}_fr`], max);
  if (en) site[key] = en;
  if (fr) site[`${key}_fr`] = fr;
}
const hero = image(raw.hero_image, "site"); if (hero) site.hero_image = hero;
const portrait = image(raw.headmistress_photo, "site"); if (portrait) site.headmistress_photo = portrait;
const phone = str(raw.phone, 30); if (/^\+?[0-9 ()-]{7,24}$/.test(phone)) site.phone = phone;
const email = str(raw.email, 120); if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) site.email = email;

await mkdir(outDir, { recursive: true });
const write = (name, data) => writeFile(path.join(outDir, name), `${JSON.stringify(data, null, 2)}\n`, "utf8");
await write("events.json", events); await write("staff.json", staff); await write("site.json", site);
console.log(`Built content: ${events.length} event(s)/announcement(s), ${staff.length} staff, ${Object.keys(site).length} site field(s).`);
