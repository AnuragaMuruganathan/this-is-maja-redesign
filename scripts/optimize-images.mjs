import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceDirectory = path.join(root, ".asset-source");
const outputDirectory = path.join(root, "public", "media");
const manifestPath = path.join(root, "lib", "generated-images.json");

const imageSets = {
  hero: { file: "hotel-swim.webp", widths: [960, 1600] },
  hotel: { file: "hotel-hero.webp", widths: [480, 960, 1600] },
  ritual: { file: "spa-hero.webp", widths: [480, 960, 1600] },
  spa: { file: "spa-detail.webp", widths: [480, 960, 1600] },
  studio: { file: "studio-hero.webp", widths: [480, 960, 1600] },
  movement: { file: "studio-class.webp", widths: [480, 960, 1600] },
};

await mkdir(outputDirectory, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });

const manifest = {};
const generatedFiles = new Set();

for (const [name, config] of Object.entries(imageSets)) {
  const input = await readFile(path.join(sourceDirectory, config.file));
  const metadata = await sharp(input).metadata();
  const sources = [];

  for (const width of config.widths) {
    const output = await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, smartSubsample: true, effort: 6 })
      .toBuffer();
    const hash = createHash("sha256").update(output).digest("hex").slice(0, 10);
    const filename = `${name}-${width}.${hash}.webp`;
    await writeFile(path.join(outputDirectory, filename), output);
    generatedFiles.add(filename);
    sources.push({ src: `/media/${filename}`, width });
  }

  manifest[name] = {
    width: metadata.width,
    height: metadata.height,
    src: sources[Math.min(1, sources.length - 1)].src,
    sources,
  };
}

for (const filename of await readdir(outputDirectory)) {
  if (!generatedFiles.has(filename)) {
    await unlink(path.join(outputDirectory, filename));
  }
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated ${generatedFiles.size} optimized WebP files.`);
