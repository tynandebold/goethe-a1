// Inlines src/ into dist/index.html (standalone, open locally) and dist/artifact.html (body-only, for publishing).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SRC = new URL("./src/", import.meta.url);
const read = (p) => readFileSync(new URL(p, SRC), "utf8");
const scripts = [
  "data/vocab.js",
  "data/grammar.js",
  "data/exam-hl.js",
  "data/exam-ss.js",
  "core.js",
  "vocab-view.js",
  "grammar-view.js",
  "zahlen-view.js",
  "items.js",
  "practice-view.js",
  "mock-view.js",
  "home-view.js",
];
const boot = `window.A1.load();\nwindow.A1.tts.ensureVoices();\nwindow.addEventListener("hashchange", window.A1.render);\nwindow.A1.render();`;
const js = scripts.map((f) => `// ---- ${f}\n${read(f)}`).join("\n").concat("\n", boot).replace(/<\/script/gi, "<\\/script");
const body = read("template.html").replace("/*CSS*/", () => read("styles.css")).replace("/*JS*/", () => js);

mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/artifact.html", import.meta.url), body);
writeFileSync(new URL("./dist/index.html", import.meta.url), `<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n${body}\n</body>\n</html>\n`);
console.log(`built ${(body.length / 1024).toFixed(0)} KB`);
