// public/images altındaki fotoğrafların bulanık önizlemelerini src/content/blur.json'a yazar.
// Yeni fotoğraf ekledikten sonra: npm run blur
import { readdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const root = "public/images";
const out = {};
const files = readdirSync(root, { recursive: true })
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort();

for (const f of files) {
  const data = await sharp(`${root}/${f}`).resize(16, 16, { fit: "inside" }).jpeg({ quality: 50 }).toBuffer();
  out[`/images/${f}`] = `data:image/jpeg;base64,${data.toString("base64")}`;
}

writeFileSync("src/content/blur.json", `${JSON.stringify(out, null, 2)}\n`);
console.log(`${files.length} fotoğraf için önizleme üretildi.`);
