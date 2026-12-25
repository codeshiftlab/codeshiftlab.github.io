// One-command integrity checker for any site built from quiz-site-template
// Usage: node scripts/verify.mjs
import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: { QUIZ_STAGES: {} } };
vm.createContext(sandbox);

vm.runInContext(fs.readFileSync(path.join(root, "data/site_config.js"), "utf8"), sandbox);
const cfg = sandbox.window.QUIZ_CONFIG;
const letters = cfg.letters || ["A", "B", "C", "D"];

vm.runInContext(fs.readFileSync(path.join(root, "data/study_guide.js"), "utf8"), sandbox);
const sg = sandbox.window.QUIZ_STUDY_GUIDE || [];
const chapters = new Set(sg.map((c) => c.chapter));
const selfChecks = sg.reduce((a, c) => a + (c.selfCheck?.length || 0), 0);
console.log(`Config: "${cfg.brandBadge}" | Letters: ${letters.join(",")} | Stages: ${cfg.stages.length}`);
console.log(`Study Guide: ${sg.length} cards across ${chapters.size} chapter(s), ${selfChecks} self-check(s)`);

const seenIds = new Set();
const seenStems = new Set();
let totalQ = 0;
const topicCounts = {};

for (const st of cfg.stages) {
  vm.runInContext(fs.readFileSync(path.join(root, `data/stage${st.id}.js`), "utf8"), sandbox);
  const qs = sandbox.window.QUIZ_STAGES[st.id] || [];
  const dist = new Array(letters.length).fill(0);
  for (const q of qs) {
    if (seenIds.has(q.id)) throw new Error(`Duplicate ID: ${q.id}`);
    seenIds.add(q.id);
    const stemNorm = q.question.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]/g, "");
    if (seenStems.has(stemNorm)) throw new Error(`Duplicate stem: ${q.id}`);
    seenStems.add(stemNorm);
    if (!q.options || q.options.length !== letters.length) throw new Error(`Expected ${letters.length} options on ${q.id}`);
    if (new Set(q.options.map((o) => String(o).trim().toLowerCase())).size !== letters.length) {
      throw new Error(`Duplicate option text on ${q.id}`);
    }
    if (q.answerIndex < 0 || q.answerIndex >= letters.length) throw new Error(`Invalid answerIndex on ${q.id}`);
    dist[q.answerIndex]++;
    topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1;
    totalQ++;
  }
  const distStr = letters.map((L, i) => `${L}=${dist[i]}`).join(" ");
  console.log(`Stage ${st.id} (${st.mobileTitle}): ${qs.length} Qs | ${distStr}`);
}
console.log(`TOTAL UNIQUE QUESTIONS: ${totalQ}`);
console.log("Topics:", topicCounts);

// JS, CSS & DOM check
const appCode = fs.readFileSync(path.join(root, "app.js"), "utf8");
new Function(appCode);
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const o = (css.match(/\{/g) || []).length;
const c = (css.match(/\}/g) || []).length;
if (o !== c) throw new Error(`Unbalanced CSS braces: ${o}/${c}`);
const domIds = [...appCode.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]);
const missingIds = domIds.filter((id) => !html.includes(`id="${id}"`));
if (missingIds.length) throw new Error(`Missing DOM IDs: ${missingIds.join(", ")}`);
console.log(`UI check: app.js OK | CSS braces ${o}/${c} | DOM IDs ${domIds.length}/${domIds.length}`);
