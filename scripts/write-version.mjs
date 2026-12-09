#!/usr/bin/env node
/**
 * Write deploy provenance for GitHub Pages at /goharan-gostar-website/version.json
 * (file lives at out/version.json in the Pages artifact root).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const outDir = path.join(ROOT, "out");

const payload = {
  sha: process.env.GITHUB_SHA ?? "local",
  ref: process.env.GITHUB_REF ?? "refs/heads/local",
  runId: process.env.GITHUB_RUN_ID ? Number(process.env.GITHUB_RUN_ID) : null,
  builtAt: new Date().toISOString(),
  repository: process.env.GITHUB_REPOSITORY ?? "ShushtarWolf/goharan-gostar-website",
};

if (!fs.existsSync(outDir)) {
  console.error("write-version: out/ missing — run next build first");
  process.exit(1);
}

const dest = path.join(outDir, "version.json");
fs.writeFileSync(dest, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
console.log("wrote", dest, payload.sha?.slice?.(0, 7) ?? payload.sha);