#!/usr/bin/env node
/**
 * Layer 5 Anti-Staleness & Drift Verification for Kuttawaala's 5-Layer Context Architecture.
 * Zero external npm dependencies; safe on Windows, macOS, and Linux.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];
const warnings = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

function walkFiles(relDir, filterFn) {
  const start = path.join(ROOT, relDir);
  if (!fs.existsSync(start)) return [];
  const results = [];
  const stack = [start];
  while (stack.length > 0) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else {
        const rel = path.relative(ROOT, full).replace(/\\/g, "/");
        if (!filterFn || filterFn(rel)) results.push(rel);
      }
    }
  }
  return results.sort();
}

// ---------------------------------------------------------------------------
// Check 1: Required 5-Layer Files
// ---------------------------------------------------------------------------
const requiredFiles = [
  "AGENTS.md",
  "CLAUDE.md",
  ".cursor/rules/kuttawaala-core.mdc",
  ".cursor/rules/ui-120hz.mdc",
  ".cursor/rules/firebase-services.mdc",
  ".cursor/rules/domain-data.mdc",
  ".github/copilot-instructions.md",
  "src/app/AGENTS.md",
  "src/components/AGENTS.md",
  "src/services/AGENTS.md",
  "src/data/AGENTS.md",
  "docs/context/README.md",
  "docs/context/architecture.md",
  "docs/context/security-and-firebase.md",
  "docs/context/design-and-120hz.md",
  "docs/context/domain-data.md",
  ".agent/skills/add-or-verify-vet/SKILL.md",
  ".agent/skills/ship-ui-120hz/SKILL.md",
  ".agent/skills/sync-context-docs/SKILL.md",
  "scripts/verify-context.mjs",
  ".githooks/pre-commit",
  "README.md",
];

for (const file of requiredFiles) {
  if (!exists(file)) fail(`Missing required context file: ${file}`);
}

const cursorMdcFiles = walkFiles(".cursor/rules", (f) => f.endsWith(".mdc"));
const scopedAgentsFiles = walkFiles("src", (f) => /^src\/[^/]+\/AGENTS\.md$/.test(f));
const layer3Docs = walkFiles("docs/context", (f) => f.endsWith(".md"));
const skillFiles = walkFiles(".agent/skills", (f) => f.endsWith("/SKILL.md"));

const layer1To3Files = [
  "AGENTS.md",
  "CLAUDE.md",
  ".github/copilot-instructions.md",
  ...cursorMdcFiles,
  ...scopedAgentsFiles,
  ...layer3Docs,
].filter((f, idx, arr) => arr.indexOf(f) === idx && exists(f));

const allContextDocs = [...layer1To3Files, ...skillFiles].filter(
  (f, idx, arr) => arr.indexOf(f) === idx && exists(f)
);

// ---------------------------------------------------------------------------
// Check 2: Line & Character Budgets
// ---------------------------------------------------------------------------
const countLines = (text) => text.replace(/\r\n/g, "\n").split("\n").length;

if (exists("AGENTS.md")) {
  const txt = read("AGENTS.md");
  const lines = countLines(txt);
  if (lines > 100) fail(`Budget exceeded: AGENTS.md has ${lines} lines (max 100).`);
  if (txt.length > 5500) fail(`Budget exceeded: AGENTS.md has ${txt.length} chars (max 5500).`);
}

for (const shim of ["CLAUDE.md", ".github/copilot-instructions.md", ...cursorMdcFiles]) {
  if (!exists(shim)) continue;
  const lines = countLines(read(shim));
  if (lines > 25) fail(`Budget exceeded: Shim ${shim} has ${lines} lines (max 25).`);
}

for (const scoped of scopedAgentsFiles) {
  const lines = countLines(read(scoped));
  if (lines > 70) fail(`Budget exceeded: Scoped ${scoped} has ${lines} lines (max 70).`);
}

for (const doc of layer3Docs) {
  const lines = countLines(read(doc));
  if (lines > 180) fail(`Budget exceeded: Layer 3 ${doc} has ${lines} lines (max 180).`);
}

// ---------------------------------------------------------------------------
// Check 3: Freshness Header in Layer 1-3 Files
// ---------------------------------------------------------------------------
const FRESHNESS_RE = /<!--\s*context-layer:\s*[123]\s*\|\s*verified:\s*\d{4}-\d{2}-\d{2}\s*-->/;
for (const file of layer1To3Files) {
  const content = read(file);
  if (!FRESHNESS_RE.test(content)) {
    fail(`Missing or malformed freshness header in ${file}. Expected <!-- context-layer: <1|2|3> | verified: YYYY-MM-DD -->`);
  }
}

// ---------------------------------------------------------------------------
// Check 4: Dead Repo Paths & Relative Markdown Links
// ---------------------------------------------------------------------------
const ROOT_FILENAMES = new Set([
  "AGENTS.md",
  "CLAUDE.md",
  "README.md",
  "PLAN.md",
  "firestore.rules",
  "storage.rules",
  "next.config.ts",
  "package.json",
  "tailwind.config.ts",
  "tsconfig.json",
  "vercel.json",
  "firebase.json",
  "remote_config.json",
  "eslint.config.mjs",
]);

const PREFIX_RE = /^(?:src|docs|scripts|public|\.agent|\.cursor|\.github|\.githooks)\//;

for (const file of allContextDocs) {
  const content = read(file);

  // 4a. Backticked repo-relative paths
  const codeSpanRe = /`([^`\n]+)`/g;
  let match;
  while ((match = codeSpanRe.exec(content)) !== null) {
    const raw = match[1].trim().replace(/[.,:;!?]+$/, "");
    if (!raw || raw.includes(" ") || raw.includes("*") || raw.includes("{") || raw.includes("}") || raw.includes("<") || raw.includes(">")) {
      continue;
    }
    if (/^https?:\/\//i.test(raw)) continue;

    if (PREFIX_RE.test(raw) || ROOT_FILENAMES.has(raw)) {
      if (!exists(raw)) {
        fail(`Dead path reference \`${raw}\` in ${file}`);
      }
    }
  }

  // 4b. Relative Markdown links [label](./...) or [label](../...)
  const mdLinkRe = /\[[^\]]+\]\(([^)\s]+)\)/g;
  while ((match = mdLinkRe.exec(content)) !== null) {
    const target = match[1].split("#")[0];
    if (!target || /^(?:https?:|mailto:|#)/i.test(target)) continue;
    if (target.includes("*")) continue;
    const resolved = path.resolve(ROOT, path.dirname(file), target);
    if (!fs.existsSync(resolved)) {
      fail(`Broken relative markdown link (${match[1]}) in ${file}`);
    }
  }
}

// ---------------------------------------------------------------------------
// Check 5: Live Code <-> Docs Structural Drift
// ---------------------------------------------------------------------------

// 5a. Services inventory
if (exists("src/services/AGENTS.md")) {
  const servicesDoc = read("src/services/AGENTS.md");
  const serviceFiles = walkFiles("src/services", (f) => f.endsWith(".ts"));
  for (const svc of serviceFiles) {
    const base = path.basename(svc);
    if (!servicesDoc.includes(base)) {
      fail(`Drift: Service ${svc} is missing from src/services/AGENTS.md`);
    }
  }
}

// 5b. App Router top-level route directories
if (exists("src/app/AGENTS.md")) {
  const appDoc = read("src/app/AGENTS.md");
  const appEntries = fs.readdirSync(path.join(ROOT, "src/app"), { withFileTypes: true });
  for (const entry of appEntries) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    if (!appDoc.includes(`/${entry.name}`) && !appDoc.includes(`src/app/${entry.name}`)) {
      fail(`Drift: App route directory src/app/${entry.name} is not documented in src/app/AGENTS.md`);
    }
  }
}

// 5c. Firestore collections from firestore.rules
if (exists("firestore.rules") && exists("docs/context/security-and-firebase.md")) {
  const rulesText = read("firestore.rules");
  const secDoc = read("docs/context/security-and-firebase.md");
  const collectionRe = /match\s+\/([a-zA-Z0-9_-]+)\/\{[^}]+\}/g;
  let m;
  const collections = new Set();
  while ((m = collectionRe.exec(rulesText)) !== null) {
    if (m[1] !== "databases") collections.add(m[1]);
  }
  for (const col of collections) {
    if (!secDoc.includes(`\`${col}\``)) {
      fail(`Drift: Firestore collection \`${col}\` in firestore.rules is not documented in docs/context/security-and-firebase.md`);
    }
  }
}

// 5d. Public environment variable names (scan src/ and scripts/ for NEXT_PUBLIC_*)
if (exists("docs/context/architecture.md")) {
  const archDoc = read("docs/context/architecture.md");
  const codeFiles = [
    ...walkFiles("src", (f) => /\.(ts|tsx|js|mjs)$/.test(f)),
    ...walkFiles("scripts", (f) => /\.(ts|tsx|js|mjs)$/.test(f)),
  ];
  const envNames = new Set();
  const envRe = /process\.env\.(NEXT_PUBLIC_[A-Z0-9_]+)/g;
  for (const cf of codeFiles) {
    const text = read(cf);
    let em;
    while ((em = envRe.exec(text)) !== null) {
      envNames.add(em[1]);
    }
  }
  for (const envName of envNames) {
    if (!archDoc.includes(envName)) {
      fail(`Drift: Environment variable ${envName} used in code is missing from docs/context/architecture.md`);
    }
  }
}

// ---------------------------------------------------------------------------
// Check 6: Shim References & Skill YAML Frontmatter
// ---------------------------------------------------------------------------
for (const shim of ["CLAUDE.md", ".cursor/rules/kuttawaala-core.mdc", ".github/copilot-instructions.md"]) {
  if (exists(shim) && !read(shim).includes("AGENTS.md")) {
    fail(`Shim ${shim} must reference AGENTS.md as the canonical entrypoint.`);
  }
}

for (const skill of skillFiles) {
  const content = read(skill).replace(/\r\n/g, "\n");
  const fmMatch = /^---\n([\s\S]*?)\n---/.exec(content);
  if (!fmMatch) {
    fail(`Skill ${skill} is missing YAML frontmatter (--- ... ---).`);
    continue;
  }
  if (!/^name:\s*[a-z0-9-]+$/m.test(fmMatch[1])) {
    fail(`Skill ${skill} frontmatter must define lowercase hyphenated 'name:'.`);
  }
  if (!/^description:\s*\S+/m.test(fmMatch[1])) {
    fail(`Skill ${skill} frontmatter must define 'description:'.`);
  }
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
if (warnings.length > 0) {
  for (const w of warnings) console.warn(`[verify-context] WARN: ${w}`);
}

if (errors.length > 0) {
  console.error(`\n[verify-context] FAILED with ${errors.length} error(s):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error(`\nFix the affected Layer 1-4 files or see .agent/skills/sync-context-docs/SKILL.md.\n`);
  process.exit(1);
}

console.log(
  `[verify-context] OK: ${allContextDocs.length} context files verified (budgets, freshness, links, services, routes, Firestore rules, env vars, shims & skills).`
);
