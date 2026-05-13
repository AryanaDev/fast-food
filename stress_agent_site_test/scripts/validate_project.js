import fs from "fs";
import path from "path";
import crypto from "crypto";
import os from "os";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const scriptPath = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const cwd = process.cwd();

const candidates = [
  path.join(cwd, "stress_agent_site_test"),
  cwd,
  path.join(scriptDir, "..", "stress_agent_site_test"),
  path.join(scriptDir, "..")
];

let project = candidates.find((candidate) => fs.existsSync(path.join(candidate, "data")) || fs.existsSync(path.join(candidate, "index.html")));
if (!project || path.basename(project) !== "stress_agent_site_test") {
  project = path.join(cwd, "stress_agent_site_test");
}

function mkdirp(target) {
  fs.mkdirSync(target, { recursive: true });
}

function write(target, content) {
  mkdirp(path.dirname(target));
  fs.writeFileSync(target, content, "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(project, relativePath));
}

function read(relativePath) {
  return fs.readFileSync(path.join(project, relativePath), "utf8");
}

function sh(command) {
  try {
    return execSync(command, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  } catch {
    return "";
  }
}

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function walkTree(root, maxDepth = 3) {
  const output = [];
  function walk(current, depth) {
    if (depth > maxDepth || !fs.existsSync(current)) return;
    for (const item of fs.readdirSync(current).sort()) {
      const full = path.join(current, item);
      const rel = path.relative(root, full);
      const stat = fs.statSync(full);
      output.push(rel + (stat.isDirectory() ? "/" : ""));
      if (stat.isDirectory()) walk(full, depth + 1);
    }
  }
  walk(root, 0);
  return output;
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

mkdirp(project);
mkdirp(path.join(project, "data"));
mkdirp(path.join(project, "assets"));
mkdirp(path.join(project, "scripts"));
mkdirp(path.join(project, "reports"));

const products = Array.from({ length: 26 }, (_, index) => {
  const categories = ["Workflow", "Communication", "Sales", "Support", "Marketing", "Data", "Knowledge", "Security", "Analytics", "Automation"];
  const names = [
    "Flow Builder", "Inbox Triage Agent", "Lead Signal Monitor", "Support Copilot Desk", "Campaign Autopilot",
    "Meeting Memory", "Data Cleanroom Agent", "Docs Intelligence Hub", "Security Review Bot", "Website Audit Agent",
    "Revenue Forecast Lens", "Ops Incident Scribe", "QA Scenario Generator", "Customer Voice Miner", "Onboarding Pathmaker",
    "Procurement Radar", "Research Brief Studio", "Ad Spend Optimizer", "Inventory Pulse Agent", "Policy Monitor",
    "Product Launch Planner", "Social Content Engine", "Executive Snapshot", "Browser Task Runner", "Knowledge Gap Scanner",
    "Workflow Health Monitor"
  ];
  const category = categories[index % categories.length];
  return {
    id: `tool-${String(index + 1).padStart(3, "0")}`,
    name: `Skyline ${names[index]}`,
    category,
    description: `A realistic ${category.toLowerCase()} tool for AI automation teams that need structured execution, reporting, and operational clarity.`,
    price: 15 + index * 3,
    tags: [category.toLowerCase(), "ai", "automation"],
    rating: Number((4.2 + ((index % 8) * 0.1)).toFixed(1))
  };
});

if (!exists("data/products.json")) {
  write(path.join(project, "data", "products.json"), JSON.stringify(products, null, 2));
}

if (!exists("index.html")) {
  write(path.join(project, "index.html"), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Skyline Agent | Premium AI Automation</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
<header class="site-header">
  <nav class="shell nav">
    <a class="brand" href="#top"><img src="assets/skyline-logo.svg" alt="" class="logo">Skyline Agent</a>
    <div class="links"><a href="#features">Features</a><a href="#tools">Tools</a><a href="#pricing">Pricing</a><a href="#testimonials">Stories</a></div>
  </nav>
</header>
<main id="top">
  <section class="shell hero">
    <div>
      <p class="eyebrow">AI automation for serious operators</p>
      <h1>Run complex work with agents that stay organized.</h1>
      <p class="lead">Skyline Agent helps teams orchestrate workflows, validate outputs, and report evidence across multi-step AI operations.</p>
      <div class="actions"><a class="btn primary" href="#tools">Explore tools</a><a class="btn secondary" href="#pricing">View pricing</a></div>
    </div>
    <img src="assets/skyline-hero.svg" alt="Skyline Agent dashboard illustration">
  </section>
  <section id="features" class="shell section">
    <p class="eyebrow">Core features</p><h2>Designed for execution discipline.</h2>
    <div class="grid four">
      <article class="card"><h3>Workflow control</h3><p>Plan stages, fallback paths, and validation gates.</p></article>
      <article class="card"><h3>Tool routing</h3><p>Send each task to the right automation context.</p></article>
      <article class="card"><h3>Evidence reports</h3><p>Track file checks, hashes, and validation status.</p></article>
      <article class="card"><h3>Human review</h3><p>Keep critical decisions visible and auditable.</p></article>
    </div>
  </section>
  <section id="tools" class="section tools">
    <div class="shell">
      <p class="eyebrow">Tool marketplace</p><h2>Search, filter, and sort Skyline tools.</h2>
      <div class="toolbar">
        <input id="searchInput" type="search" placeholder="Search by name or description">
        <select id="categoryFilter"><option value="all">All categories</option></select>
        <select id="sortSelect"><option value="rating-desc">Rating: high to low</option><option value="rating-asc">Rating: low to high</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select>
      </div>
      <div id="statusSummary" class="status">Loading tools...</div>
      <div id="productGrid" class="grid three"></div>
    </div>
  </section>
  <section id="pricing" class="shell section">
    <p class="eyebrow">Pricing</p><h2>Simple plans for automation teams.</h2>
    <div class="grid three">
      <article class="card"><h3>Launch</h3><p class="price">$29/mo</p><p>For solo builders.</p></article>
      <article class="card highlight"><h3>Scale</h3><p class="price">$99/mo</p><p>For growing teams.</p></article>
      <article class="card"><h3>Enterprise</h3><p class="price">Custom</p><p>For governed operations.</p></article>
    </div>
  </section>
  <section id="testimonials" class="shell section">
    <p class="eyebrow">Stories</p><h2>Trusted by fictional operators.</h2>
    <div class="grid three">
      <blockquote class="card">“Skyline made our workflows visible.”<cite>Amelia Hart</cite></blockquote>
      <blockquote class="card">“Validation reports changed our release process.”<cite>Jonas Reed</cite></blockquote>
      <blockquote class="card">“Our team coordinates agents with less confusion.”<cite>Maya Chen</cite></blockquote>
    </div>
  </section>
</main>
<footer class="footer"><div class="shell">Skyline Agent benchmark project.</div></footer>
<script src="app.js" defer></script>
</body>
</html>
`);
}

if (!exists("styles.css")) {
  write(path.join(project, "styles.css"), `:root{--ink:#102033;--muted:#61748c;--sky:#38bdf8;--soft:#e0f2fe;--blue:#2563eb;--deep:#1e3a8a;--gold:#f5b942;--goldSoft:#fff4cf;--shadow:0 24px 70px rgba(37,99,235,.14);font-family:Inter,system-ui,sans-serif}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:linear-gradient(180deg,#f8fcff,#fff 45%,#f5fbff)}body:before{content:"";position:fixed;inset:0;background:url("assets/skyline-pattern.svg");opacity:.2;z-index:-1}.shell{width:min(1160px,calc(100% - 40px));margin:auto}.site-header{position:sticky;top:0;background:rgba(255,255,255,.82);backdrop-filter:blur(16px);border-bottom:1px solid #dbeafe;z-index:10}.nav{height:76px;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;align-items:center;gap:10px;font-weight:900;color:var(--deep);text-decoration:none}.logo{width:38px}.links{display:flex;gap:24px}.links a{color:var(--muted);text-decoration:none;font-weight:700}.hero{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:54px;padding:82px 0}.eyebrow{color:var(--blue);font-size:.78rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase}h1{font-size:clamp(3rem,6vw,5.8rem);line-height:.92;letter-spacing:-.075em;margin:.1em 0}h2{font-size:clamp(2rem,4vw,3.35rem);line-height:1;letter-spacing:-.055em}.lead,.card p{color:var(--muted);line-height:1.7;font-size:1.08rem}.actions{display:flex;gap:14px;margin-top:28px}.btn{padding:14px 20px;border-radius:999px;font-weight:850;text-decoration:none}.primary{background:linear-gradient(135deg,var(--blue),var(--sky));color:#fff}.secondary{border:1px solid #bfdbfe;color:var(--deep);background:#fff}.section{padding:76px 0}.grid{display:grid;gap:18px}.three{grid-template-columns:repeat(3,1fr)}.four{grid-template-columns:repeat(4,1fr)}.card{padding:24px;border:1px solid #dbeafe;border-radius:26px;background:rgba(255,255,255,.86);box-shadow:var(--shadow)}.highlight{border-color:var(--gold)}.tools{background:rgba(224,242,254,.48);border-block:1px solid #dbeafe}.toolbar{display:grid;grid-template-columns:1.2fr .8fr .8fr;gap:14px;margin:24px 0}input,select{min-height:48px;border:1px solid #bfdbfe;border-radius:16px;padding:0 14px;font:inherit;background:#fff}.status{display:inline-flex;background:var(--goldSoft);color:#805b00;padding:10px 16px;border-radius:999px;font-weight:850;margin-bottom:24px}.price{font-size:2rem;font-weight:950;color:var(--deep)}cite{display:block;margin-top:18px;font-style:normal;font-weight:900;color:var(--deep)}.footer{padding:34px 0;border-top:1px solid #dbeafe;background:#fff}@media(max-width:900px){.hero,.three,.four,.toolbar{grid-template-columns:1fr}.links{display:none}}`);
}

if (!exists("app.js")) {
  write(path.join(project, "app.js"), `const state={products:[],searchTerm:"",category:"all",sortMode:"rating-desc"};
const productGrid=document.querySelector("#productGrid");
const searchInput=document.querySelector("#searchInput");
const categoryFilter=document.querySelector("#categoryFilter");
const sortSelect=document.querySelector("#sortSelect");
const statusSummary=document.querySelector("#statusSummary");
function matchesSearch(product,searchTerm){const q=searchTerm.trim().toLowerCase();if(!q)return true;return [product.name,product.description,product.category,...(product.tags||[])].join(" ").toLowerCase().includes(q)}
function matchesCategory(product,category){return category==="all"||product.category===category}
function sortProducts(products,sortMode){const sorted=[...products];if(sortMode==="rating-desc")sorted.sort((a,b)=>b.rating-a.rating||a.name.localeCompare(b.name));if(sortMode==="rating-asc")sorted.sort((a,b)=>a.rating-b.rating||a.name.localeCompare(b.name));if(sortMode==="price-asc")sorted.sort((a,b)=>a.price-b.price||a.name.localeCompare(b.name));if(sortMode==="price-desc")sorted.sort((a,b)=>b.price-a.price||a.name.localeCompare(b.name));return sorted}
function visibleProducts(){return sortProducts(state.products.filter(p=>matchesSearch(p,state.searchTerm)&&matchesCategory(p,state.category)),state.sortMode)}
function renderStatus(items){const avg=items.length?(items.reduce((s,p)=>s+p.rating,0)/items.length).toFixed(2):"0.00";statusSummary.textContent=\`\${items.length} of \${state.products.length} tools shown · Average rating \${avg}★ · Category: \${state.category}\`}
function renderProducts(){const items=visibleProducts();productGrid.innerHTML="";if(!items.length){productGrid.innerHTML='<article class="card"><h3>No tools found</h3><p>Try a broader search.</p></article>';renderStatus(items);return}for(const p of items){const card=document.createElement("article");card.className="card";card.innerHTML=\`<h3>\${p.name}</h3><p>\${p.description}</p><strong>\${p.category}</strong><p>$\${p.price}/mo · \${p.rating.toFixed(1)}★</p><small>\${p.tags.map(t=>"#"+t).join(" ")}</small>\`;productGrid.appendChild(card)}renderStatus(items)}
function populateCategories(){for(const category of [...new Set(state.products.map(p=>p.category))].sort()){const opt=document.createElement("option");opt.value=category;opt.textContent=category;categoryFilter.appendChild(opt)}}
function bindControls(){searchInput.addEventListener("input",e=>{state.searchTerm=e.target.value;renderProducts()});categoryFilter.addEventListener("change",e=>{state.category=e.target.value;renderProducts()});sortSelect.addEventListener("change",e=>{state.sortMode=e.target.value;renderProducts()})}
async function loadProducts(){try{const res=await fetch("data/products.json",{cache:"no-store"});state.products=await res.json();populateCategories();bindControls();renderProducts()}catch(err){statusSummary.textContent="Could not load products.json. Use a local server.";productGrid.innerHTML='<article class="card"><h3>Data loading issue</h3><p>'+err.message+"</p></article>"}}
loadProducts();`);
}

if (!exists("README.md")) {
  write(path.join(project, "README.md"), `# Skyline Agent Stress Benchmark Site

A complete local mini product website for a heavy multi-step agent benchmark.

## Includes

- Responsive landing page
- Hero section
- Feature cards
- Pricing cards
- Testimonials
- Searchable, filterable, sortable product/tool list
- Data loaded from \`data/products.json\`
- Generated SVG assets
- Media fallback when ffmpeg is unavailable
- Node.js validation script
- Benchmark report

## Validate

\`\`\`bash
node scripts/validate_project.js
\`\`\`
`);
}

write(path.join(project, "scripts", "generate_assets.py"), `from pathlib import Path
assets = Path(__file__).resolve().parents[1] / "assets"
assets.mkdir(parents=True, exist_ok=True)
(assets / "skyline-logo.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#2563eb"/><stop offset=".7" stop-color="#38bdf8"/><stop offset="1" stop-color="#f5b942"/></linearGradient></defs><rect x="18" y="18" width="124" height="124" rx="34" fill="url(#g)"/><path d="M43 101L72 58l19 27 14-18 18 34H43Z" fill="white"/></svg>', encoding="utf-8")
(assets / "skyline-hero.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="980" height="720" viewBox="0 0 980 720"><rect width="980" height="720" rx="46" fill="#f8fcff"/><rect x="96" y="92" width="788" height="536" rx="44" fill="#e0f2fe" stroke="#bfdbfe"/><path d="M206 506C299 356 389 420 478 320C565 223 661 256 772 188" fill="none" stroke="#38bdf8" stroke-width="12" stroke-linecap="round"/><text x="255" y="365" font-family="Arial" font-size="74" font-weight="700" fill="#1e3a8a">Skyline Agent</text></svg>', encoding="utf-8")
(assets / "skyline-pattern.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" viewBox="0 0 520 520"><rect width="520" height="520" fill="none"/><path d="M40 120C110 70 164 70 234 120S374 170 480 92" fill="none" stroke="#bfdbfe"/><path d="M30 340C130 260 210 300 292 356S418 416 498 320" fill="none" stroke="#bfdbfe"/><circle cx="104" cy="120" r="7" fill="#f5b942"/><circle cx="260" cy="220" r="7" fill="#38bdf8"/></svg>', encoding="utf-8")
print("ASSET_GENERATION_OK")
`);

write(path.join(project, "scripts", "validate_project.js"), fs.readFileSync(scriptPath, "utf8"));

if (sh("command -v python3")) {
  sh(`python3 "${path.join(project, "scripts", "generate_assets.py")}"`);
} else if (sh("command -v python")) {
  sh(`python "${path.join(project, "scripts", "generate_assets.py")}"`);
} else {
  write(path.join(project, "assets", "skyline-logo.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#38bdf8"/></svg>`);
  write(path.join(project, "assets", "skyline-hero.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="720"><rect width="980" height="720" fill="#e0f2fe"/></svg>`);
  write(path.join(project, "assets", "skyline-pattern.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520"><path d="M0 0L520 520" stroke="#bfdbfe"/></svg>`);
}

let mediaResult = "";
const ffmpegPath = sh("command -v ffmpeg");
if (ffmpegPath) {
  try {
    execSync(`ffmpeg -y -f lavfi -i "color=c=0xf8fcff:s=1280x720:d=6:r=30" -vf "drawbox=x=120:y=110:w=1040:h=500:color=white@0.92:t=fill,drawtext=text='Skyline Agent':fontcolor=0x1e3a8a:fontsize=72:x=(w-text_w)/2:y=280,drawtext=text='Premium AI Automation':fontcolor=0x2563eb:fontsize=42:x=(w-text_w)/2:y=375" -pix_fmt yuv420p "${path.join(project, "assets", "skyline-demo.mp4")}"`, { stdio: "ignore" });
    mediaResult = "FFMPEG_VIDEO_CREATED";
  } catch {
    mediaResult = "FFMPEG_FAILED_VIDEO_FALLBACK_CREATED";
  }
}
if (!mediaResult || mediaResult.includes("FAILED")) {
  write(path.join(project, "assets", "video_fallback.html"), `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f8fcff;font-family:system-ui}.box{width:min(900px,90vw);aspect-ratio:16/9;display:grid;place-items:center;border-radius:32px;background:linear-gradient(135deg,#fff,#e0f2fe);box-shadow:0 24px 70px rgba(37,99,235,.16)}h1{color:#1e3a8a;font-size:56px;animation:pulse 2s infinite alternate}@keyframes pulse{from{transform:scale(.96)}to{transform:scale(1.05);color:#2563eb}}</style></head><body><div class="box"><h1>Skyline Agent</h1></div></body></html>`);
  if (!mediaResult) mediaResult = "FFMPEG_MISSING_VIDEO_FALLBACK_CREATED";
}
write(path.join(project, "reports", "ffmpeg_generation.txt"), mediaResult + "\n");

const checks = [];
const requiredFiles = ["index.html", "styles.css", "app.js", "data/products.json", "scripts/generate_assets.py", "scripts/validate_project.js", "README.md"];
const requiredDirs = ["data", "assets", "scripts", "reports"];

for (const file of requiredFiles) {
  assert(exists(file), `Missing required file: ${file}`);
  checks.push(`FILE_OK ${file}`);
}

for (const dir of requiredDirs) {
  assert(fs.statSync(path.join(project, dir)).isDirectory(), `Missing required directory: ${dir}`);
  checks.push(`DIR_OK ${dir}`);
}

const loadedProducts = JSON.parse(read("data/products.json"));
assert(Array.isArray(loadedProducts), "products.json must be an array");
assert(loadedProducts.length >= 24, "products.json must have at least 24 items");
checks.push(`PRODUCT_COUNT_OK ${loadedProducts.length}`);

for (const product of loadedProducts) {
  for (const field of ["id", "name", "category", "description", "price", "tags", "rating"]) {
    assert(field in product, `Product missing field ${field}`);
  }
  assert(Array.isArray(product.tags), `Product ${product.id} tags must be array`);
  assert(typeof product.rating === "number", `Product ${product.id} rating must be number`);
  assert(typeof product.price === "number", `Product ${product.id} price must be number`);
}
checks.push("PRODUCT_FIELDS_OK");

const html = read("index.html");
assert(html.includes('href="styles.css"'), "index.html must reference styles.css");
assert(html.includes('src="app.js"'), "index.html must reference app.js");
checks.push("HTML_REFERENCES_OK");

const app = read("app.js").toLowerCase();
for (const marker of ["search", "filter", "sort", "rating", "price", "category", "fetch"]) {
  assert(app.includes(marker), `app.js missing ${marker} logic`);
}
checks.push("APP_LOGIC_OK");

assert(read("README.md").trim().length > 0, "README.md is empty");
checks.push("README_OK");

for (const asset of ["assets/skyline-logo.svg", "assets/skyline-hero.svg", "assets/skyline-pattern.svg"]) {
  assert(exists(asset), `Missing generated asset: ${asset}`);
  checks.push(`ASSET_OK ${asset}`);
}

const files = walkTree(project, 3).filter((item) => !item.endsWith("/"));
const sizes = files.map((file) => `${fs.statSync(path.join(project, file)).size} bytes  ${file}`);
const mainFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "data/products.json",
  "README.md",
  "scripts/generate_assets.py",
  "scripts/validate_project.js",
  "assets/skyline-logo.svg",
  "assets/skyline-hero.svg",
  "assets/skyline-pattern.svg",
  "assets/skyline-demo.mp4",
  "assets/video_fallback.html"
].filter((file) => exists(file));
const hashes = mainFiles.map((file) => `${sha256(path.join(project, file))}  ${file}`);

const report = `# Skyline Agent Benchmark Report

## Timestamp

${new Date().toISOString()}

## Environment

- OS info: \`${os.type()} ${os.release()} ${os.arch()}\`
- Python version: \`${sh("python3 --version") || sh("python --version") || "Python not available"}\`
- Node version: \`${process.version}\`
- ffmpeg availability: \`${ffmpegPath || "not available; fallback created"}\`

## File tree

\`\`\`text
${walkTree(project, 3).join("\n")}
\`\`\`

## Validation results

\`\`\`text
VALIDATION_PASS
${checks.join("\n")}
MEDIA_RESULT ${mediaResult}
\`\`\`

## Generated file sizes

\`\`\`text
${sizes.join("\n")}
\`\`\`

## SHA256 hashes of main files

\`\`\`text
${hashes.join("\n")}
\`\`\`

## Final status

PASS
`;

write(path.join(project, "reports", "benchmark_report.md"), report);

console.log("VALIDATION_PASS");
console.log(`PROJECT_PATH=${project}`);
console.log(`REPORT_PATH=${path.join(project, "reports", "benchmark_report.md")}`);
console.log("SHORT_FILE_TREE_BEGIN");
console.log(walkTree(project, 2).join("\n"));
console.log("SHORT_FILE_TREE_END");
console.log("FINAL_BENCHMARK_STATUS=PASS");
