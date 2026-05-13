import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const required = [
  "index.html",
  "styles.css",
  "app.js",
  "data/content.json",
  "scripts/validate.mjs",
  "FINAL_REPORT.md"
];

const failures = [];

for (const file of required) {
  try {
    const info = await stat(path.join(root, file));
    if (!info.isFile()) failures.push(`${file} is not a file`);
  } catch {
    failures.push(`${file} missing`);
  }
}

const index = await readFile(path.join(root, "index.html"), "utf8");
const app = await readFile(path.join(root, "app.js"), "utf8");
const report = await readFile(path.join(root, "FINAL_REPORT.md"), "utf8");

if (!index.includes("Final System Check")) failures.push("English heading missing");
if (!index.includes("تست نهایی سیستم")) failures.push("Persian heading missing");
if (!index.includes('dir="rtl"')) failures.push("RTL Persian markup missing");
if (!index.includes("styles.css")) failures.push("styles.css reference missing");
if (!index.includes("app.js")) failures.push("app.js reference missing");
if (!app.includes("data/content.json")) failures.push("app.js does not reference data/content.json");

try {
  JSON.parse(await readFile(path.join(root, "data/content.json"), "utf8"));
} catch {
  failures.push("content.json is invalid JSON");
}

if (!report.trim()) failures.push("FINAL_REPORT.md is empty");

if (failures.length) {
  console.error("VALIDATION_FAILED");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("VALIDATION_OK");
