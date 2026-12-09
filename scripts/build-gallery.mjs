import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceDirectory = path.resolve("content/gallery");
const outputDirectory = path.resolve("assets/data");
const outputFile = path.join(outputDirectory, "cms-gallery.json");
const validCategories = new Set(["school", "activities", "events", "learning"]);

async function main() {
  const entries = [];
  try {
    const files = (await readdir(sourceDirectory)).filter((name) => name.endsWith(".json")).sort();
    for (const filename of files) {
      try {
        const record = JSON.parse(await readFile(path.join(sourceDirectory, filename), "utf8"));
        const title = typeof record.title === "string" ? record.title.trim() : "";
        const rawImage = typeof record.image === "string" ? record.image.trim().replace(/^\/+/, "") : "";
        if (!title || !/^images\/gallery\/[A-Za-z0-9._/-]+$/.test(rawImage) || rawImage.includes("..")) continue;
        const date = typeof record.date === "string" ? record.date : "";
        entries.push({
          title: title.slice(0, 140),
          image: rawImage,
          caption: typeof record.caption === "string" ? record.caption.trim().slice(0, 240) : "",
          category: validCategories.has(record.category) ? record.category : "school",
          date
        });
      } catch (error) {
        console.warn(`Skipping invalid gallery entry ${filename}: ${error.message}`);
      }
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  entries.sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(outputFile, `${JSON.stringify(entries, null, 2)}\n`, "utf8");
  console.log(`Built public gallery manifest with ${entries.length} CMS photograph(s).`);
}

main().catch((error) => { console.error(error); process.exit(1); });
