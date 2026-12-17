// Run `npm run photos` after adding or replacing files in public/photos.
// It records each photo's size and a tiny blurred preview for smooth loading.
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "photos");
const out = {};
for (const file of (await readdir(dir)).sort()) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;
  // .rotate() applies camera orientation so portrait shots report correctly.
  const { data: upright, info } = await sharp(path.join(dir, file)).rotate().toBuffer({ resolveWithObject: true });
  const tiny = await sharp(upright).resize(16).jpeg({ quality: 50 }).toBuffer();
  out[file] = { width: info.width, height: info.height, blur: `data:image/jpeg;base64,${tiny.toString("base64")}` };
}
await writeFile(path.join(process.cwd(), "content", "photos.manifest.json"), JSON.stringify(out, null, 1));
console.log(`Recorded ${Object.keys(out).length} photos.`);
