import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXPECTED_PACKS = {
  "agy-harness-discipline": [
    "code-graph-and-bounded-outputs.md",
    "code-health-safeguard-before-ship.md",
    "explicit-fsm-and-async-contracts.md",
    "hexagonal-boundaries-and-forward-seams.md",
    "longitudinal-review-artifacts.md",
    "record-rejected-alternatives-in-decisions.md",
    "structured-concurrency-and-overload-control.md",
    "structured-trace-continuity-across-boundaries.md",
    "subagent-tier-and-cache-hygiene.md",
    "two-stage-verification-loop.md",
    "verification-integrity-and-holdout-tests.md",
    "verify-e2e-wiring-before-claiming-done.md",
  ],
  "agy-plugin-platform": [
    "antigravity-transcript-and-subagent-parsing.md",
    "calibrated-decision-model-gating.md",
    "explicit-pretooluse-decision-and-hook-schemas.md",
    "no-custom-agents-in-public-plugins.md",
    "strict-yaml-skills-and-safe-workspace-writes.md",
    "zero-dep-esm-and-trusted-hook-loaders.md",
  ],
  "formal-spec": [
    "concurrency-outcomes-explicit.md",
    "english-spec-is-source-of-truth.md",
    "finite-bounds-and-tlc-before-code.md",
    "model-what-not-how.md",
    "tla-primed-or-unchanged-and-typeok.md",
  ],
  "rust-workspace-harness": [
    "cancel-safe-select-and-drain-contracts.md",
    "crate-scoped-cargo-iteration.md",
    "enforce-layer-boundaries-in-workspace.md",
    "minimal-rust-verification-ladder.md",
    "no-blocking-in-async-and-span-propagation.md",
    "no-unwrap-or-expect-in-production-paths.md",
    "quiet-cargo-deny-and-bounded-test-output.md",
  ],
  "system-design-architecture": [
    "data-driven-generalization-and-extensibility.md",
    "graph-ratcheted-architecture-fitness.md",
    "runtime-backed-design-and-v1-scope.md",
    "trust-boundaries-and-durability-contracts.md",
  ],
};

const KEBAB_CASE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FRONTMATTER_CAP = 64 * 1024;
const MAX_RULE_BYTES = 4500;
const UNQUOTED_YAML_HAZARD_RE = /:\s|:$|\s#/;
const LEADING_YAML_INDICATOR_RE = /^[!&*|>%@`[{?]/;

function listChildDirs(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith(".") && entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function parseFrontmatter(content) {
  const clean = content.replace(/^\uFEFF/, "");
  const headerSlice = clean.slice(0, FRONTMATTER_CAP);
  const headerLines = headerSlice.split(/\r?\n/);
  if (headerLines.length === 0 || headerLines[0].trim() !== "---") {
    return null;
  }
  let endIndex = -1;
  for (let i = 1; i < headerLines.length; i += 1) {
    if (headerLines[i].trim() === "---") {
      endIndex = i;
      break;
    }
  }
  if (endIndex === -1) {
    return null;
  }
  const allLines = clean.split(/\r?\n/);
  const fmLines = allLines.slice(1, endIndex);
  const body = allLines
    .slice(endIndex + 1)
    .join("\n")
    .trim();
  return { raw: fmLines.join("\n"), lines: fmLines, body };
}

function assertStrictYamlScalar(value, label) {
  const trimmed = value.trim();
  assert.ok(trimmed.length > 0, `${label} must not be empty`);
  const isQuoted =
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2);
  if (!isQuoted) {
    assert.equal(
      UNQUOTED_YAML_HAZARD_RE.test(trimmed),
      false,
      `${label} unquoted scalar must not contain ": ", trailing ":", or " #"`,
    );
    assert.equal(
      LEADING_YAML_INDICATOR_RE.test(trimmed),
      false,
      `${label} unquoted scalar must not start with a YAML indicator character`,
    );
  }
}

function isKnowledgeFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const fm = parseFrontmatter(raw);
  if (!fm) {
    return false;
  }
  return /^\s*title:/m.test(fm.raw) && /^\s*applies_when:/m.test(fm.raw);
}

function walkSymlinks(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") {
      continue;
    }
    const full = path.join(dir, entry.name);
    const stat = fs.lstatSync(full);
    if (stat.isSymbolicLink()) {
      results.push(path.relative(REPO_ROOT, full));
    } else if (stat.isDirectory()) {
      walkSymlinks(full, results);
    }
  }
  return results;
}

test("publishes the exact expected Compound Packs with kebab-case IDs", () => {
  const published = listChildDirs(REPO_ROOT).filter((name) => {
    const dir = path.join(REPO_ROOT, name);
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .some(
        (entry) =>
          entry.isFile() &&
          entry.name.endsWith(".md") &&
          entry.name.toLowerCase() !== "readme.md" &&
          isKnowledgeFile(path.join(dir, entry.name)),
      );
  });

  assert.deepEqual(published, Object.keys(EXPECTED_PACKS).sort());
  for (const packId of published) {
    assert.match(packId, KEBAB_CASE_RE, `Pack id ${packId} must be ASCII kebab-case`);
  }
});

const EXPECTED_EXTENDS = {
  "agy-plugin-platform": "agy-harness-discipline",
};

function parseReadmeExtends(packId, readmeText) {
  const fm = parseFrontmatter(readmeText);
  if (!fm) {
    return null;
  }
  const nonEmptyLines = fm.lines.map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
  assert.equal(
    nonEmptyLines.length,
    1,
    `${packId}/README.md frontmatter may contain only a single extends: key (found ${nonEmptyLines.length} lines)`,
  );
  const match = /^extends:\s*(.+)$/.exec(nonEmptyLines[0]);
  assert.ok(match, `${packId}/README.md frontmatter may only declare extends: <pack-id>`);
  const target = match[1].trim().replace(/^["']|["']$/g, "");
  assert.match(target, KEBAB_CASE_RE, `${packId}/README.md extends target must be ASCII kebab-case`);
  assert.ok(target.length <= 64, `${packId}/README.md extends target must be <= 64 chars`);
  assert.notEqual(target, packId, `${packId}/README.md must not extend itself`);
  assert.ok(
    Object.hasOwn(EXPECTED_PACKS, target),
    `${packId}/README.md extends unknown pack ${JSON.stringify(target)}`,
  );
  return target;
}

function assertAppliesWhenBlock(fmLines, label) {
  const appliesIdx = fmLines.findIndex((line) => /^applies_when:\s*$/.test(line));
  assert.ok(appliesIdx >= 0, `${label} must define block list applies_when:`);
  const appliesItems = [];
  for (let i = appliesIdx + 1; i < fmLines.length; i += 1) {
    const line = fmLines[i];
    if (!line.trim()) continue;
    if (/^\S/.test(line)) break;
    assert.match(line, /^\s+-\s+\S/, `${label} has malformed line inside applies_when block: ${JSON.stringify(line)}`);
    const item = line.replace(/^\s+-\s+/, "").trim();
    assertStrictYamlScalar(item, `${label} applies_when[${appliesItems.length}]`);
    appliesItems.push(item);
  }
  assert.ok(appliesItems.length >= 2, `${label} must declare at least 2 applies_when triggers`);
}

function assertRuleMetadataValid(fm, label, seenTitles) {
  const titleMatch = fm.raw.match(/^title:\s*(.+)$/m);
  assert.ok(titleMatch, `${label} must define title`);
  const titleVal = titleMatch[1].trim();
  assertStrictYamlScalar(titleVal, `${label} title`);
  const normalizedTitle = titleVal.replace(/^["']|["']$/g, "").trim();
  assert.ok(normalizedTitle.length > 10, `${label} title must be descriptive`);
  assert.equal(
    seenTitles.has(normalizedTitle),
    false,
    `${label} duplicates title used by ${seenTitles.get(normalizedTitle)}`,
  );
  seenTitles.set(normalizedTitle, label);

  assertAppliesWhenBlock(fm.lines, label);

  const tagsMatch = fm.raw.match(/^tags:\s*\[([^\]]+)\]\s*$/m);
  assert.ok(tagsMatch, `${label} must declare a non-empty tags array`);
  const tags = tagsMatch[1]
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  assert.ok(tags.length >= 2, `${label} must declare at least 2 tags`);

  const statusMatch = fm.raw.match(/^status:\s*(.+)$/m);
  assert.ok(statusMatch, `${label} must declare status ("settled" or "working-rule")`);
  const statusVal = statusMatch[1].trim().replace(/^["']|["']$/g, "");
  assert.ok(
    statusVal === "settled" || statusVal === "working-rule",
    `${label} status must be "settled" or "working-rule" (got ${JSON.stringify(statusVal)})`,
  );
}

function assertPackRuleFileValid({ packId, packDir, fileName, readmeText, seenTitles }) {
  const label = `${packId}/${fileName}`;
  const stem = fileName.replace(/\.md$/, "");
  assert.match(stem, KEBAB_CASE_RE, `${label} stem must be ASCII kebab-case`);

  const text = fs.readFileSync(path.join(packDir, fileName), "utf8");
  const bytes = Buffer.byteLength(text, "utf8");
  assert.ok(bytes <= MAX_RULE_BYTES, `${label} is ${bytes} bytes (max ${MAX_RULE_BYTES})`);

  const fm = parseFrontmatter(text);
  assert.ok(fm, `${label} must have closed YAML frontmatter`);
  assertRuleMetadataValid(fm, label, seenTitles);

  assert.ok(fm.body.length >= 120, `${label} body must contain prescriptive guidance`);
  assert.equal(
    /Layout reminder, delete once|<Replace this|<One sentence/i.test(text),
    false,
    `${label} must not contain template placeholders`,
  );
  assert.match(fm.body, /\*\*Exception:\*\*/, `${label} must state explicit Exception guidance`);
  assert.ok(readmeText.includes(`\`${fileName}\``), `${packId}/README.md must list \`${fileName}\``);
}

function assertNoExtendsCycles(extendsMap) {
  for (const [start] of extendsMap) {
    const visited = new Set([start]);
    let cur = extendsMap.get(start);
    while (cur) {
      assert.equal(visited.has(cur), false, `Circular extends detected involving ${cur}`);
      visited.add(cur);
      cur = extendsMap.get(cur);
    }
  }
}

test("every pack has a valid README.md (optional CE 3.42+ extends only) and valid top-level rules", () => {
  const seenTitles = new Map();
  const extendsMap = new Map();

  for (const [packId, expectedRules] of Object.entries(EXPECTED_PACKS)) {
    const packDir = path.join(REPO_ROOT, packId);
    const readmePath = path.join(packDir, "README.md");
    assert.equal(fs.existsSync(readmePath), true, `${packId}/README.md must exist`);

    const readmeText = fs.readFileSync(readmePath, "utf8");
    const extTarget = parseReadmeExtends(packId, readmeText);
    assert.equal(
      extTarget,
      EXPECTED_EXTENDS[packId] ?? null,
      `${packId}/README.md extends mismatch (expected ${EXPECTED_EXTENDS[packId] ?? "none"})`,
    );
    if (extTarget) extendsMap.set(packId, extTarget);
    const readmeBody = parseFrontmatter(readmeText)?.body ?? readmeText;
    assert.match(readmeBody, new RegExp(`^#\\s+${packId}\\b`), `${packId}/README.md must open with pack heading`);

    const mdFiles = fs
      .readdirSync(packDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name.toLowerCase() !== "readme.md")
      .map((entry) => entry.name)
      .sort();

    assert.deepEqual(mdFiles, expectedRules, `Rule list mismatch for pack ${packId}`);
    for (const fileName of mdFiles) {
      assertPackRuleFileValid({ packId, packDir, fileName, readmeText, seenTitles });
    }
  }

  assertNoExtendsCycles(extendsMap);
});

test("contains zero symlinks and zero nested rule-shaped files", () => {
  assert.deepEqual(walkSymlinks(REPO_ROOT), [], "Repository must not contain symlinks");

  for (const packId of Object.keys(EXPECTED_PACKS)) {
    const packDir = path.join(REPO_ROOT, packId);
    for (const subdir of listChildDirs(packDir)) {
      const subPath = path.join(packDir, subdir);
      for (const entry of fs.readdirSync(subPath, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.endsWith(".md") && entry.name.toLowerCase() !== "readme.md") {
          assert.equal(
            isKnowledgeFile(path.join(subPath, entry.name)),
            false,
            `${packId}/${subdir}/${entry.name} is rule-shaped in a subdirectory; move rules to pack top level`,
          );
        }
      }
    }
  }
});

test("root README documents every published pack and rule count", () => {
  const rootReadme = fs.readFileSync(path.join(REPO_ROOT, "README.md"), "utf8");
  for (const [packId, rules] of Object.entries(EXPECTED_PACKS)) {
    assert.ok(rootReadme.includes(packId), `Root README.md must reference pack ${packId}`);
    assert.match(
      rootReadme,
      new RegExp(`\\[\`${packId}\`\\][^\\n]+\\|\\s*${rules.length}\\s*\\|`),
      `Root README.md must show accurate rule count (${rules.length}) for ${packId}`,
    );
  }
});
