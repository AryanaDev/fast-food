import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const required = [
  "index.html",
  "styles.css",
  "app.js",
  "data/content.json",
  "assets/logo.svg",
  "assets/hero.svg",
  "FINAL_REPORT.md"
];

const failures = [];

for (const file of required) {
  try {
    const info = await stat(path.join(root, file));
    if (!info.isFile() || info.size < 20) failures.push(`${file} is missing or too small`);
  } catch {
    failures.push(`${file} is missing`);
  }
}

const html = await readFile(path.join(root, "index.html"), "utf8");
for (const marker of ["#features", "app.js", "assets/logo.svg", "assets/hero.svg"]) {
  if (!html.includes(marker)) failures.push(`index.html lacks ${marker}`);
}

const css = await readFile(path.join(root, "styles.css"), "utf8");
for (const marker of [".hero", ".grid", "@media"]) {
  if (!css.includes(marker)) failures.push(`styles.css lacks ${marker}`);
}

const js = await readFile(path.join(root, "app.js"), "utf8");
for (const marker of ["fetch(\"./data/content.json\")", "renderFeatures", "addEventListener"]) {
  if (!js.includes(marker)) failures.push(`app.js lacks ${marker}`);
}

const data = JSON.parse(await readFile(path.join(root, "data/content.json"), "utf8"));
if (!data.site?.name || !Array.isArray(data.features) || data.features.length !== 3) {
  failures.push("content.json schema failed");
}

for (const svgFile of ["assets/logo.svg", "assets/hero.svg"]) {
  const svg = await readFile(path.join(root, svgFile), "utf8");
  if (!svg.includes("<svg") || !svg.includes("</svg>")) failures.push(`${svgFile} SVG check failed`);
}

if (failures.length) {
  console.error("VALIDATION_FAILED");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("VALIDATION_OK");
console.log(`FILES_CHECKED=${required.length}`);
console.log(`FEATURES=${data.features.length}`);
