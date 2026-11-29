import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
const enDir = path.join(outDir, "en");
const repo = "goharan-gostar-website";
const base =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_PAGES === "true" ? `/${repo}` : "");

function walkIndexHtml(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkIndexHtml(full, acc);
    else if (entry.name === "index.html") acc.push(full);
  }
  return acc;
}

function enTarget(relFromEn) {
  const folder = path.dirname(relFromEn).replace(/\\/g, "/");
  const suffix = !folder || folder === "." ? "/" : `/${folder}/`;
  return `${base}/en${suffix}`;
}

function redirectHtml(target) {
  const safe = target.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting</title>
  <meta http-equiv="refresh" content="0;url=${safe}">
  <link rel="canonical" href="${safe}">
  <script>location.replace(${JSON.stringify(target)});</script>
</head>
<body>
  <p>This page has moved to <a href="${safe}">the English site</a>.</p>
</body>
</html>
`;
}

if (!fs.existsSync(enDir)) {
  console.error("write-tr-redirects: out/en is missing; skip");
  process.exit(0);
}

const pages = walkIndexHtml(enDir);
for (const file of pages) {
  const rel = path.relative(enDir, file);
  const dest = path.join(outDir, "tr", rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, redirectHtml(enTarget(rel)));
}

console.log(`wrote ${pages.length} /tr/ → /en/ redirect stubs`);
