// 發布前自動檢查：中英文同步、素材路徑、大型檔案、除錯殘留
// 用法：在專案根目錄執行 `node .claude/skills/release-check/check.mjs`
// 有 ❌ 時 exit code 為 1，只有 ⚠️ 時為 0
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const errors = [];
const warnings = [];

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

// 物件攤平成 key 路徑；陣列與字串視為葉節點
function keyPaths(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k;
    return v && typeof v === "object" && !Array.isArray(v) ? keyPaths(v, p) : [p];
  });
}

const load = (p) => import(pathToFileURL(join(root, p)).href);

// 1. messages.js 的 zh / en key 是否一致
const messages = (await load("src/i18n/messages.js")).default;
const zhKeys = new Set(keyPaths(messages.zh));
const enKeys = new Set(keyPaths(messages.en));
for (const k of zhKeys) if (!enKeys.has(k)) errors.push(`messages.js：en 缺少 \`${k}\``);
for (const k of enKeys) if (!zhKeys.has(k)) errors.push(`messages.js：zh 缺少 \`${k}\``);

// 2. 每個作品在 projects.en.js 都有英文內容
const { projects } = await load("src/data/projects.js");
const projectsEn = (await load("src/data/projects.en.js")).default;
for (const p of projects) {
  if (!projectsEn[p.slug]) errors.push(`projects.en.js：缺少作品 \`${p.slug}\` 的英文內容`);
}
for (const slug of Object.keys(projectsEn)) {
  if (!projects.some((p) => p.slug === slug)) warnings.push(`projects.en.js：\`${slug}\` 在 projects.js 中不存在`);
}

// 3. 程式碼引用的 assets/ 路徑在 public/ 中是否存在
const srcFiles = walk(join(root, "src")).filter((f) => /\.(js|vue|css)$/.test(f));
const assetRe = /["'`(]\/?(assets\/[^"'`)\s?#]+)/g;
for (const f of srcFiles) {
  const text = readFileSync(f, "utf8");
  for (const [, asset] of text.matchAll(assetRe)) {
    if (asset.includes("${")) continue; // 動態組字串無法靜態檢查
    if (!existsSync(join(root, "public", asset))) {
      errors.push(`${relative(root, f)}：引用的 \`${asset}\` 不存在於 public/`);
    }
  }
}

// 4. public/ 與 src/ 中的大型檔案
const MB = 1024 * 1024;
for (const f of [...walk(join(root, "public")), ...walk(join(root, "src"))]) {
  const size = statSync(f).size;
  const label = `${relative(root, f)}（${(size / MB).toFixed(1)} MB）`;
  if (size > 50 * MB) errors.push(`檔案過大，GitHub 會警告或拒絕：${label}`);
  else if (size > 5 * MB) warnings.push(`大型檔案，建議壓縮：${label}`);
}

// 5. 除錯殘留
for (const f of srcFiles) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    if (/\bconsole\.(log|debug)\(|\bdebugger\b/.test(line)) {
      warnings.push(`除錯殘留：${relative(root, f)}:${i + 1}`);
    }
  });
}

for (const e of errors) console.log(`❌ ${e}`);
for (const w of warnings) console.log(`⚠️  ${w}`);
if (!errors.length && !warnings.length) console.log("✅ 全部通過");
console.log(`\n共 ${errors.length} 個錯誤、${warnings.length} 個警告`);
process.exit(errors.length ? 1 : 0);
