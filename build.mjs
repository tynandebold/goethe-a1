// Inlines src/ into dist/index.html (standalone, open locally) and dist/artifact.html (body-only, for publishing).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

import { banks } from "./src/data/extra.mjs";
import { papers } from "./src/data/reserved.mjs";
const SRC = new URL("./src/", import.meta.url);
const read = (p) => readFileSync(new URL(p, SRC), "utf8");
const scripts = [
  "data/vocab.js",
  "data/grammar.js",
  "data/exam-hl.js",
  "data/exam-ss.js",
  "data/paper.js",
  "core.js",
  "rotation.js",
  "recorder.js",
  "coach.js",
  "vocab-view.js",
  "grammar-view.js",
  "zahlen-view.js",
  "items.js",
  "practice-view.js",
  "mock-view.js",
  "daily.js",
  "home-view.js",
];
const boot = `window.A1.load();\nwindow.A1.tts.ensureVoices();\nwindow.addEventListener("hashchange", window.A1.render);\nwindow.A1.render();`;
const extra = Object.entries(banks).map(([key,list]) =>
  "window.A1_EXAM_HL." + key + ".push(..." + JSON.stringify(list) + ");").join("\n")
  + "\nwindow.A1_PAPERS = [window.A1_PAPER, ..." + JSON.stringify(papers) + "];";
const js = scripts.map((f) => `// ---- ${f}\n${read(f)}`).join("\n").concat("\n", extra, "\n", boot).replace(/<\/script/gi, "<\\/script");
const body = read("template.html").replace("/*CSS*/", () => read("styles.css")).replace("/*JS*/", () => js);

// Everything before <header> is head content (title, icon, fonts, styles); the rest is body.
const split = body.indexOf("<header");
const headPart = body
  .slice(0, split)
  .replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, "")
  .trim();
const bodyPart = body.slice(split).trim();
const page = [
  "<!doctype html>",
  '<html lang="de">',
  "<head>",
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
  '<meta name="description" content="Study app for the Goethe-Zertifikat A1: Start Deutsch 1.">',
  headPart,
  "</head>",
  "<body>",
  bodyPart,
  "</body>",
  "</html>",
  "",
].join("\n");

mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/artifact.html", import.meta.url), body);
writeFileSync(new URL("./dist/index.html", import.meta.url), page);
console.log(`built ${(page.length / 1024).toFixed(0)} KB`);
