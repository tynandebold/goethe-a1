// End-to-end tests for every feature. Run: node tests/e2e.mjs (needs playwright + Google Chrome).
import { chromium } from "playwright";

const FILE = "file://" + new URL("../dist/index.html", import.meta.url).pathname;
const results = [];
const errors = [];

function check(name, cond, detail) {
  results.push({ name, ok: Boolean(cond), detail });
}

async function test(name, fn) {
  console.log("Testing",name);
  try {
    await fn();
  } catch (e) {
    results.push({ name: `${name} (threw)`, ok: false, detail: e.message.split("\n")[0] });
  }
}

const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 } });

// Fake speech: records what is spoken and finishes instantly.
await ctx.addInitScript(() => {
  window.__spoken = [];
  const fake = {
    speak(u) {
      window.__spoken.push(u.text);
      setTimeout(() => u.onend && u.onend(), 5);
    },
    cancel() {},
    getVoices() {
      return [{ name: "Anna", lang: "de-DE" }, { name: "Reed (German (Germany))", lang: "de-DE" }];
    },
    addEventListener() {},
  };

  window.SpeechSynthesisUtterance = function (text) {
    this.text = text;
  };
  Object.defineProperty(window, "speechSynthesis", { value: fake, configurable: true });

  // Flag junk text anywhere it appears on screen: every text node inside every added node.
  window.__junk = [];
  const scanText = (t) => {
    if (/^\s*(null|undefined)\s*$/.test(t) || /undefined|NaN|\[object Object\]/.test(t)) window.__junk.push(t.slice(0, 80));
  };
  const scan = (node) => {
    if (node.nodeType === 3) {
      scanText(node.textContent);

      return;
    }

    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;

      if (parent && (parent.closest("script") || parent.closest("style"))) continue;

      scanText(walker.currentNode.textContent);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    scan(document.body);
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(scan))).observe(document.body, { childList: true, subtree: true });
  });
});

const page = await ctx.newPage();

page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
page.on("response", (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.url()}`));

const nav = async (hash) => {
  await page.goto(FILE + "#heute");
  await page.goto(FILE + "#" + hash);
  await page.waitForTimeout(60);
};
const spoken = () => page.evaluate(() => window.__spoken.slice());
const clearSpoken = () => page.evaluate(() => (window.__spoken = []));
const state = () => page.evaluate(() => JSON.parse(localStorage.getItem("goethe-a1-v1") || "{}"));
const text = (sel) => page.locator(sel).first().innerText();

await page.goto(FILE);
await page.evaluate(() => localStorage.clear());
await page.reload();

await test("document structure", async () => {
  const r = await page.evaluate(() => ({
    head: ["title", 'link[rel="icon"]', 'link[rel="stylesheet"]', "style", 'meta[name="viewport"]', 'meta[name="description"]'].every((sel) => document.head.querySelector(sel)),
    bodyStray: [...document.body.children].filter((el) => ["TITLE", "META", "LINK", "STYLE"].includes(el.tagName)).length,
  }));

  check("title, icon, fonts, styles and meta are in <head>", r.head);
  check("no head-only tags inside <body>", r.bodyStray === 0, r.bodyStray);
});

// ---------- Navigation ----------
await test("tabs", async () => {
  for (const tab of ["heute", "wortschatz", "grammatik", "hoeren", "lesen", "schreiben", "sprechen", "zahlen", "probe", "pruefung"]) {
    await page.click(`.top a[href="#${tab}"]`);
    await page.waitForTimeout(40);

    const current = await page.locator(".top a[aria-current=page]").getAttribute("href");
    const h1 = await page.locator("main h1").count();

    check(`tab ${tab} renders`, current === "#" + tab && h1 > 0);
  }
});

// ---------- Wortschatz ----------
await test("vocab review", async () => {
  await nav("wortschatz");

  const startLabel = await page.locator("button.primary", { hasText: "Start review" }).innerText();

  check("review button shows 15 new cards", /\(15\)/.test(startLabel), startLabel);
  await page.click("text=Start review");

  const status = async () => (await text("#review-status")).toLowerCase();
  const cardText = () => text(".card");
  let sawNull = false;
  let sawRight = false;

  check("first card is a new-word intro", (await cardText()).toLowerCase().includes("new word") && (await page.locator("button", { hasText: "Got it" }).count()) === 1);
  check("status reads Word 1 of 15", (await status()).startsWith("word 1 of 15"), await status());
  await page.click("text=Got it");
  check("Got it moves to word 2", (await status()).startsWith("word 2 of 15"), await status());
  await page.keyboard.press("Space");
  check("Space continues from intro", (await status()).startsWith("word 3 of 15"), await status());
  await page.keyboard.press("Enter");
  check("Enter continues from intro", (await status()).startsWith("word 4 of 15"), await status());
  await page.click("text=Got it");

  // After 4 intros, word 1 comes back as a quick check.
  check("quick check of word 1 appears after a few cards", (await cardText()).toLowerCase().includes("quick check"), await cardText());
  check("status shows words coming back", (await status()).includes("coming back"), await status());

  const answer = async (grade) => {
    const art = page.locator(".card button", { hasText: /der$/ });

    if (await art.count()) {
      const article = await page.evaluate(() => {
        const name = document.querySelector(".card .word").lastChild.textContent;
        const word = A1_VOCAB.find(w=>w.g && w.de===name);
        return {m:"der",f:"die",n:"das",pl:"die"}[word.g];
      });
      await page.locator(".card button",{hasText:new RegExp(article+"$")}).click();
    } else {
      await page.locator("button.primary", { hasText: /Show/ }).click();
    }

    if ((await cardText()).includes("null")) sawNull = true;

    if ((await page.locator(".card .feedback.ok.result", { hasText: "✓ Richtig!" }).count()) === 1) sawRight = true;

    await page.click(`[data-grade=${grade}]`);
  };

  // Wrong article: clear red result with what you picked and the right answer.
  const correctArt = await page.evaluate(() => {
    const w = window.A1_VOCAB.find((x) => document.querySelector(".card .word").lastChild.textContent===x.de && x.g);

    return w ? { m: "der", f: "die", n: "das", pl: "die" }[w.g] : null;
  });

  if (correctArt) {
    const wrongArt = ["der", "die", "das"].find((a) => a !== correctArt);

    await page.locator(".card button", { hasText: new RegExp(`${wrongArt}$`) }).click();

    const banner = await text(".card .result");

    check("wrong article shows red result naming your pick and the answer", (await page.locator(".card .feedback.bad.result").count()) === 1 && banner.includes(`You picked ${wrongArt}`) && banner.includes(`It is ${correctArt}`), banner);
    check("Again is marked suggested after a wrong article", (await text("[data-grade=again]")).includes("suggested"));
    await page.click("[data-grade=again]");
  } else {
    await answer("again");
  }

  let sawOnceMore = false;
  let finishedBar = 0;

  for (let i = 0; i < 60; i++) {
    if ((await page.locator("#review-status").count()) === 0) break;

    const t = (await cardText()).toLowerCase();

    if (t.includes("null")) sawNull = true;

    if (t.includes("once more")) sawOnceMore = true;


    finishedBar = await page.evaluate(() => parseFloat(document.querySelector(".meter i").style.width));

    if (await page.locator("button", { hasText: "Got it" }).count()) {
      await page.click("text=Got it");
    } else if (i % 2 === 0 && (await page.locator(".card button", { hasText: /der$/ }).count()) === 0) {
      // Keyboard path for non-nouns: Space reveals, 3 = Good.
      await page.keyboard.press("Space");
      await page.keyboard.press("3");
    } else {
      await answer("good");
    }
  }

  check("Again brings the word back once more", sawOnceMore);
  check("right article shows green Richtig result", sawRight);
  check("progress bar fills during session", finishedBar > 50, finishedBar);
  check("no 'null' text on any card", !sawNull);
  check("session completes", (await page.locator("text=Session complete").count()) === 1);

  const st = await state();

  check("15 cards saved with due dates", Object.keys(st.cards).length === 15, Object.keys(st.cards).length);
  check("vocab task marked done", Object.values(st.days)[0].tasks.vocab === true);

  await page.click("text=Check for more");
  check("no more new words today at limit 15", (await page.locator("text=Nothing due right now").count()) === 1);
});

await test("vocab settings + list", async () => {
  await nav("wortschatz");
  await page.fill("#vocab-new", "20");
  await page.locator("#vocab-new").dispatchEvent("change");
  await page.waitForTimeout(50);

  const startLabel = await page.locator("button.primary", { hasText: "Start review" }).innerText();

  check("raising new-per-day adds 5 more", /\(5\)/.test(startLabel), startLabel);

  await page.selectOption("#vocab-topic", "essen");
  await page.waitForTimeout(50);

  const rows = await page.locator(".list-row").count();

  check("topic filter shows only essen words", rows > 40 && rows < 90, rows);
  await page.fill("#vocab-search", "Brot");
  await page.waitForTimeout(50);
  check("search filters list", (await page.locator(".list-row").count()) >= 1 && (await page.locator(".list-row").count()) < 5);

  await page.locator(".list-row .speak").first().click();
  check("list speaker plays German", (await spoken()).some((t) => /Brot/.test(t)));

  await page.selectOption("#vocab-dir", "en-de");
  await page.click("text=Start review");

  for (let i = 0; i < 6 && (await page.locator("button", { hasText: "Got it" }).count()); i++) await page.click("text=Got it");

  check("English to German shows English prompt", (await page.locator("text=say it in German").count()) === 1);
  await page.keyboard.press("Space");
  check("Space reveals in en-de mode", (await page.locator("[data-grade]").count()) === 4);
  await page.click("text=← Wortschatz");
  await page.selectOption("#vocab-dir", "de-en");
  await page.selectOption("#vocab-topic", "alle");
});

await test("article drill", async () => {
  await nav("wortschatz");
  await page.click("text=Article drill");

  for (let i = 0; i < 20; i++) {
    await page.locator(".card button").first().click();

    if (i === 0) {
      const fb = await text(".feedback");

      check("article drill feedback says Richtig or Falsch with the answer", /^✓ Richtig! (der|die|das) /.test(fb) || /^✗ Falsch\. You picked der\. It is (die|das) /.test(fb), fb);
    }

    await page.waitForTimeout(2400);
  }

  const score = await text(".readout");

  check("article drill completes 20 items", /^\d+\/20$/.test(score), score);
});

await test("article tricks", async () => {
  const r = await page.evaluate(() => {
    const ART = { m: "der", f: "die", n: "das" };
    const nouns = window.A1_VOCAB.filter((w) => w.g && w.g !== "pl");
    const tip = (de) => window.A1.vocab.genderTip(window.A1_VOCAB.find((w) => w.de === de));
    const contradict = nouns.filter((w) => {
      const t = window.A1.vocab.genderTip(w);

      return t && !t.includes(`${ART[w.g]} ${w.de}`);
    });

    return { contradict: contradict.map((w) => w.de), wohnung: tip("Wohnung"), geburtstag: tip("Geburtstag"), preis: tip("Preis"), sport: tip("Sport"), maedchen: tip("Mädchen") };
  });

  check("no article trick contradicts its word", r.contradict.length === 0, r.contradict.join(","));
  check("trick for -ung words", /-ung are always die/.test(r.wohnung || ""), r.wohnung);
  check("trick for compounds", /der Tag → der Geburtstag/.test(r.geburtstag || ""), r.geburtstag);
  check("no fake compound for Preis or Sport", !/Compound/.test(r.preis || "") && !/Compound/.test(r.sport || ""), `${r.preis} | ${r.sport}`);
  check("trick for -chen words", /-chen are always das/.test(r.maedchen || ""), r.maedchen);
  await nav("wortschatz");
  await page.click("#gender-rules summary");
  check("article rules reference opens", await page.locator("#gender-rules table").isVisible());
});

// ---------- Grammatik ----------
await test("grammar all lessons", async () => {
  const lessons = await page.evaluate(() => window.A1_GRAMMAR.map((l) => l.id));

  check("18 lessons", lessons.length === 18);

  for (let li = 0; li < lessons.length; li++) {
    await nav("grammatik");
    await page.locator("a.list-row").nth(li).click();
    await page.click("text=Start drill");

    for (let i = 0; i < 10; i++) {
      const isFill = (await page.locator(".panel input[type=text]").count()) > 0;
      const prompt = isFill ? await page.locator(".panel div[style*='line-height: 2']").innerText() : await page.locator(".panel div[style*='font-size: 22px']").first().innerText();
      const answer = await page.evaluate(
        ({ li, prompt, isFill }) => {
          const shownOptions = [...document.querySelectorAll(".choice")].map(b=>b.innerText.slice(1).trim());
          const ex = window.A1_GRAMMAR[li].exercises.find((e) => {
            if (isFill) {
              const [a, b] = e.q.split("___");

              return e.type === "fill" && prompt.replace(/\s+/g, " ").includes(a.trim()) && prompt.replace(/\s+/g, " ").includes(b.trim());
            }

            const shown = [...document.querySelectorAll(".choice")].map((b) => b.innerText.slice(1).trim());

            return e.type === "mc" && e.q === prompt && e.options.every((o, k) => shown.includes(o));
          });

          return ex ? (isFill ? ex.answer[0] : shownOptions.indexOf(ex.options[ex.answer])) : null;
        },
        { li, prompt, isFill }
      );

      if (answer === null) {
        check(`grammar ${lessons[li]} item found`, false, prompt);

        break;
      }

      if (isFill) {
        await page.fill(".panel input[type=text]", String(answer));
        await page.keyboard.press("Enter");
      } else {
        await page.locator(".choice").nth(answer).click();
      }

      await page.locator("button.primary:visible", { hasText: /Next|See score/ }).click();
    }

    const score = await text(".readout");

    check(`grammar ${lessons[li]}: correct answers score 10/10`, score === "10/10", score);
  }

  await nav("grammatik");
  check("index shows all mastered", (await page.locator(".chip.ok").count()) === 18);
});

await test("grammar wrong answer path", async () => {
  await nav("grammatik");
  await page.locator("a.list-row").first().click();
  await page.click("text=Start drill");

  const isFill = (await page.locator(".panel input[type=text]").count()) > 0;

  if (isFill) {
    await page.fill(".panel input[type=text]", "qqq");
    await page.keyboard.press("Enter");
  } else {
    const correct = await page.evaluate(() => 0);

    await page.locator(".choice").nth(correct === 0 ? 1 : 0).click();
  }

  check("feedback shown after answer", (await page.locator(".feedback").count()) === 1);
});

// ---------- Zahlen ----------
await test("zahlen generators", async () => {
  const bad = await page.evaluate(() => {
    const { MODES, numberWord } = window.A1.zahlen;
    const problems = [];

    const known = { 0: "null", 1: "eins", 16: "sechzehn", 17: "siebzehn", 21: "einundzwanzig", 30: "dreißig", 47: "siebenundvierzig", 100: "einhundert", 101: "einhunderteins", 999: "neunhundertneunundneunzig", 1000: "eintausend", 2025: "zweitausendfünfundzwanzig" };

    for (const [n, w] of Object.entries(known)) if (numberWord(Number(n)) !== w) problems.push(`${n} -> ${numberWord(Number(n))}`);

    for (const [key, mode] of Object.entries(MODES)) {
      for (let i = 0; i < 300; i++) {
        const it = mode.gen();

        if (!it.say || !it.answers || it.answers.length === 0) problems.push(`${key} empty`);

        if (/null Cent|kostet null/.test(it.say)) problems.push(`${key}: ${it.say}`);
      }
    }

    // Colloquial times map correctly.
    for (let i = 0; i < 400; i++) {
      const it = MODES.uhrzeit.gen();
      const m = it.say.match(/halb ([^\s.]+)/);

      if (m) {
        const hourWords = ["eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
        const target = hourWords.indexOf(m[1]) + 1;
        const expected = `${target - 1 === 0 ? 12 : target - 1}:30`;

        if (!it.answers.includes(expected) && !it.answers.includes(`${target - 1}:30`)) problems.push(`${it.say} answers ${it.answers.slice(0, 3)}`);
      }
    }

    return problems;
  });

  check("number words and time answers correct", bad.length === 0, bad.slice(0, 5).join("; "));
});

await test("zahlen UI rounds", async () => {
  await nav("zahlen");

  // Numbers mode: answer from the spoken text.
  for (let i = 0; i < 10; i++) {
    await page.waitForTimeout(250);

    const said = (await spoken()).at(-1);
    const n = await page.evaluate((said) => {
      for (let k = 0; k < 2200; k++) if (window.A1.zahlen.numberWord(k) === said) return k;

      return null;
    }, said);

    await page.fill("#zahlen-input", String(n));
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
  }

  check("numbers round: 10/10 when answering what was spoken", (await text(".readout")) === "10/10", await text(".readout"));

  await page.click("button:has-text('Spelling')");

  for (let i = 0; i < 10; i++) {
    await page.waitForTimeout(250);

    const said = (await spoken()).at(-1);
    const word = await page.evaluate((said) => {
      const words = ["Schmidt", "Müller", "Becker", "Weber", "Wagner", "Köhler", "Jung", "Fischer", "Vogel", "Schulz", "Hoffmann", "Krüger", "Zimmermann", "Braun", "Wolf", "Kaiser", "Lorenz", "Yilmaz", "Novak", "Quast", "Pankow", "Wedding", "Neukölln", "Spandau", "Köpenick", "Moabit", "Treptow", "Steglitz", "Marzahn", "Lichtenberg"];

      return words.find((w) => window.A1.zahlen.spellOut(w) + "." === said);
    }, said);

    await page.fill("#zahlen-input", word || "zzz");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
  }

  check("spelling round: 10/10", (await text(".readout")) === "10/10", await text(".readout"));

  for (const mode of ["Clock times", "Prices", "Phone numbers", "Days & dates"]) {
    await page.click(`button:has-text('${mode}')`);
    await page.waitForTimeout(200);
    await page.fill("#zahlen-input", "0");
    await page.keyboard.press("Enter");
    check(`${mode}: wrong answer shows correction`, (await page.locator(".feedback.bad").count()) === 1);
  }

  await page.click("button:has-text('Phone numbers')");
  await page.waitForTimeout(250);

  const said = (await spoken()).at(-1);
  const digits = said
    .replace("Meine Nummer ist ", "")
    .replace(".", "")
    .split(", ")
    .map((w) => ["null", "eins", "zwo", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"].indexOf(w))
    .join("");

  await page.fill("#zahlen-input", digits.replace(/(\d{4})/, "$1 "));
  await page.keyboard.press("Enter");
  check("phone number with spaces accepted", (await page.locator(".feedback.ok").count()) === 1, digits);
  await page.click("button:has-text('▶ Slower')");
  check("slower replay speaks again", (await spoken()).filter((t) => t === said).length >= 2);
});

// ---------- Hören ----------
async function answerCurrentHoeren(teil) {
  return page.evaluate((teil) => {
    const d = window.A1_EXAM_HL["hoeren" + teil];
    const txt = document.querySelector("main").innerText;
    const it = d.find((x) => (teil === 2 ? txt.includes(x.statement) : txt.includes(x.intro) && x.options.every((o) => txt.includes(o))));

    return it ? (teil === 2 ? (it.answer ? 0 : 1) :
      [...document.querySelectorAll("main .choice")].findIndex(b=>b.lastChild.textContent===it.options[it.answer])) : null;
  }, teil);
}

await test("hoeren practice", async () => {
  for (const teil of [1, 2, 3]) {
    await nav("hoeren");
    await page.locator("a.list-row").nth(teil - 1).click();
    await clearSpoken();

    const play = page.locator("button", { hasText: "▶ Play audio" });
    const limit = teil === 2 ? 1 : 2;

    for (let i = 0; i < limit; i++) {
      await play.click();
      await page.waitForTimeout(teil === 1 ? 2500 : 700);
    }

    check(`Hören Teil ${teil}: play disabled after ${limit}× exam limit`, await page.locator("button", { hasText: "Exam limit reached" }).isDisabled());
    check(`Hören Teil ${teil}: audio spoke the script`, (await spoken()).length >= limit);

    const idx = await answerCurrentHoeren(teil);

    check(`Hören Teil ${teil}: item found in data`, idx !== null);

    const btns = teil === 2 ? page.locator(".rf button") : page.locator(".choice");

    await btns.nth(idx).click();
    check(`Hören Teil ${teil}: correct answer marked green`, (await btns.nth(idx).getAttribute("class")).includes("correct"));
    check(`Hören Teil ${teil}: transcript appears`, (await page.locator("details.transcript").count()) === 1);
    check(`Hören Teil ${teil}: replay unlocked`, await page.locator("button", { hasText: "▶ Replay" }).isVisible());
    await page.click("text=Next task →");
    check(`Hören Teil ${teil}: next task loads`, (await text(".row-between .label")).includes(" 2/"));
  }

  await nav("hoeren");
  check("Hören index shows progress", (await page.locator(".chip", { hasText: "1/120 done · 1 right" }).count()) === 1, await page.locator(".chip").first().innerText());
});

// ---------- Lesen ----------
await test("lesen practice", async () => {
  for (const teil of [1, 2, 3]) {
    await nav("lesen");
    await page.locator("a.list-row").nth(teil - 1).click();

    const answers = await page.evaluate((teil) => {
      const d = window.A1_EXAM_HL["lesen" + teil];
      const txt = document.querySelector("main").innerText;

      if (teil === 1) {
        const it = d.find((x) => document.querySelector("main .doc").textContent === x.text);

        return it.statements.slice().sort((a,b)=>txt.indexOf(a.s)-txt.indexOf(b.s)).map((s) => (s.answer ? 0 : 1));
      }

      if (teil === 2) {
        const it = d.find((x) => txt.includes(x.situation));

        return [[...document.querySelectorAll("main .ad-title")].findIndex(el=>el.textContent===it[it.answer].title)];
      }

      const it = d.find((x) => txt.includes(x.statement) && txt.replace(/\s/g, "").includes(x.sign.replace(/\s/g, "")));

      return [it.answer ? 0 : 1];
    }, teil);

    const groups = teil === 2 ? [page.locator(".choices").first()] : await page.locator(".rf").all();

    for (let q = 0; q < answers.length; q++) {
      await groups[q].locator("button").nth(answers[q]).click();
    }

    check(`Lesen Teil ${teil}: all ${answers.length} answers marked correct`, (await page.locator("button.correct").count()) === answers.length && (await page.locator("button.wrong").count()) === 0);
    check(`Lesen Teil ${teil}: translation shown after answering`, (await page.locator(".muted.small").count()) > 0);
    check(`Lesen Teil ${teil}: next button appears`, await page.locator("text=Next task →").isVisible());
  }
});

// ---------- Schreiben ----------
async function fillFormCorrectly() {
  const fields = await page.evaluate(() => {
    const txt = document.querySelector("main").innerText;
    const form = window.A1_EXAM_SS.schreiben1.find((f) => txt.includes(f.situation.slice(0, 40)));

    return form.fields.map((f) => ({ answer: f.answer ? f.answer[0] : null, choices: f.choices || null }));
  });
  let inputIdx = 0;
  const inputs = await page.locator(".panel input[type=text]").all();
  const choiceRows = await page.locator(".panel .stack-sm .row").all();
  let choiceIdx = 0;

  for (const f of fields) {
    if (!f.answer) continue;

    if (f.choices) {
      await choiceRows[choiceIdx].locator("button", { hasText: f.answer }).first().click();
      choiceIdx += 1;
    } else {
      await inputs[inputIdx].fill(f.answer);
      inputIdx += 1;
    }
  }
}

await test("schreiben teil 1", async () => {
  await nav("schreiben");
  await page.locator("a.list-row").nth(0).click();
  await fillFormCorrectly();
  await page.click("text=Check form");
  check("form: 5 gaps marked richtig", (await page.locator("text=✓ richtig").count()) === 5, await page.locator("text=✓ richtig").count());
  check("form: next appears", await page.locator("text=Next task →").isVisible());
});

await test("schreiben teil 2", async () => {
  await nav("schreiben");
  await page.locator("a.list-row").nth(1).click();
  await page.fill("textarea", "Liebe Lena, es tut mir leid, aber ich kann am Samstag nicht kommen. Ich muss arbeiten. Hast du am Sonntag Zeit? Dann trinken wir zusammen Kaffee. Viele Grüße Alex");
  check("word counter updates", /^29 words/i.test(await page.locator("span.label", { hasText: /words/i }).first().innerText()), await page.locator("span.label", { hasText: /words/i }).first().innerText());
  await page.click("text=Finish & compare");
  check("automatic checks shown", (await page.locator("text=Automatic checks").count()) === 1);
  check("model answer shown", (await page.locator("text=Model answer").count()) === 1);
  await page.click("text=Save my score");
  check("asks to score all rows first", (await page.locator("text=Score all 4 rows first").count()) === 1);

  const rows = await page.locator(".panel .stack-sm .row").all();

  for (const r of rows) {
    const b = r.locator("button").first();

    if (await b.count()) await b.click();
  }

  await page.click("text=Score all 4 rows first");
  check("message score saved 10/10", (await page.locator("text=Saved: 10/10").count()) === 1);
});

// ---------- Sprechen ----------
await test("sprechen", async () => {
  await nav("sprechen");
  await page.locator("a.list-row").nth(0).click();
  await page.fill("#profile-name", "Alex Becker");
  await page.fill("#profile-alter", "35");
  await page.fill("#profile-land", "den USA");
  await page.fill("#profile-wohnort", "Berlin");
  check("intro text builds", (await text(".doc")).includes("Ich heiße Alex Becker. Ich bin 35 Jahre alt. Ich komme aus den USA. Ich wohne in Berlin."), await text(".doc"));
  await clearSpoken();
  await page.click("text=/Hear \"Becker\" spelled/");
  check("spells family name in German", (await spoken())[0] === "Be, E, Ze, Ka, E, Err", (await spoken())[0]);
  await page.reload();
  await nav("sprechen");
  await page.locator("a.list-row").nth(0).click();
  check("profile persists after reload", (await page.inputValue("#profile-name")) === "Alex Becker");

  await nav("sprechen");
  await page.locator("a.list-row").nth(1).click();
  check("Teil 2 shows a topic card", (await page.locator(".topic-card .w").count()) === 1);
  await page.click("text=Show sample question");
  check("Teil 2 sample question shown", (await page.locator("text=Sample:").count()) === 1);
  await page.click("text=▶ Hear the question");
  await page.click("text=Show sample answer");
  await page.locator("button", { hasText: "Yes" }).first().click();
  check("Teil 2 rating logged", (await page.locator(".chip.ok", { hasText: "logged" }).count()) === 1);
  await page.click("text=New card");
  check("New card re-renders", (await page.locator(".topic-card .w").count()) === 1);

  await nav("sprechen");
  await page.locator("a.list-row").nth(2).click();
  check("Teil 3 shows picture card", (await page.locator(".emoji-card").count()) === 1);
  await page.click("text=Show the word");
  await page.click("text=Show sample request");
  await page.click("text=Show sample reaction");
  check("Teil 3 samples shown", (await page.locator(".feedback").count()) === 2);

  await nav("sprechen");
  await page.locator("a.list-row").nth(3).click();
  check("25 survival phrases", (await page.locator(".list-row").count()) === 25);
});

// ---------- Mock exam ----------
await test("mock exam perfect run", async () => {
  await nav("probe");
  await page.click("text=Start mock exam");
  check("timer shows", (await page.locator(".timer").count()) === 1);

  // Hören: play first item, answer all correctly.
  await page.locator("button", { hasText: "▶ Play audio" }).first().click();

  const hoerenTasks = await page.locator(".panel.stack-sm").all();

  check("Hören has 15 tasks", hoerenTasks.length === 15, hoerenTasks.length);

  const hAnswers = await page.evaluate(() => {
    const d = window.A1_EXAM_HL;

    return [...document.querySelectorAll(".panel.stack-sm")].map((el) => {
      const txt = el.innerText;
      const h2 = d.hoeren2.find((x) => txt.includes(x.statement));

      if (h2 && el.querySelector(".rf")) return h2.answer ? 0 : 1;

      const it = d.hoeren1.concat(d.hoeren3).find((x) => txt.includes(x.intro) && x.options.every((o) => txt.includes(o)));

      return it ? [...el.querySelectorAll(".choice")].findIndex(b=>b.lastChild.textContent===it.options[it.answer]) : -1;
    });
  });

  for (let i = 0; i < hoerenTasks.length; i++) {
    await hoerenTasks[i].locator(".choices button, .rf button").nth(hAnswers[i]).click();
  }

  await page.click("text=Finish Hören");
  check("Hören scored 15/15", (await text(".readout")).startsWith("15/15"), await text(".readout"));
  await page.locator("button", { hasText: "Continue →" }).first().click();

  // Lesen
  const lAnswers = await page.evaluate(() => {
    const d = window.A1_EXAM_HL;

    return [...document.querySelectorAll(".panel.stack-sm")].map((el) => {
      const txt = el.innerText;
      const t1 = d.lesen1.find((x) => el.querySelector(".doc")?.textContent === x.text);

      if (t1) return t1.statements.slice().sort((a,b)=>txt.indexOf(a.s)-txt.indexOf(b.s)).map((s) => (s.answer ? 0 : 1));

      const t2 = d.lesen2.find((x) => txt.includes(x.situation));

      if (t2) return [[...el.querySelectorAll(".ad-title")].findIndex(ad=>ad.textContent===t2[t2.answer].title)];

      const t3 = d.lesen3.find((x) => txt.includes(x.statement) && el.querySelector(".sign")?.textContent === x.sign);

      return [t3.answer ? 0 : 1];
    });
  });
  const lesenTasks = await page.locator(".panel.stack-sm").all();

  for (let i = 0; i < lesenTasks.length; i++) {
    const groups = await lesenTasks[i].locator(".rf, .choices").all();

    for (let q = 0; q < lAnswers[i].length; q++) await groups[q].locator("button").nth(lAnswers[i][q]).click();
  }

  await page.click("text=Finish Lesen");
  check("Lesen scored 15/15", (await text(".readout")).startsWith("15/15"), await text(".readout"));
  await page.locator("button", { hasText: "Continue →" }).first().click();

  // Schreiben
  await fillFormCorrectly();
  await page.fill("textarea", "Liebe Lena, es tut mir leid, ich kann nicht kommen. Ich bin krank. Hast du am Montag Zeit? Viele Grüße Alex");
  await page.click("text=Hand in Schreiben");
  await page.click("text=Save score & continue to Sprechen");
  check("Schreiben blocks until self-scored", (await page.locator("text=Score all four rows").count()) === 1);

  for (const r of await page.locator(".panel .stack-sm .row").all()) {
    const b = r.locator("button").first();

    if (await b.count()) await b.click();
  }

  await page.click("text=Save score & continue to Sprechen");

  // Sprechen
  check("Sprechen has 11 rated tasks", (await page.locator("button", { hasText: "Complete and clear" }).count()) === 11);
  await page.click("text=Finish Sprechen");
  check("Sprechen blocks until all rated", (await page.locator("text=/Rate all 11 tasks/").count()) === 1);

  const fluent = await page.locator("button", { hasText: "Complete and clear" }).all();

  for (const b of fluent) await b.click();

  await page.locator("summary", { hasText: "Show sample" }).first().click();
  await page.click("text=Finish Sprechen");
  check("perfect mock scores 100", (await text(".readout")).startsWith("100"), await text(".readout"));
  check("mock shows bestanden · sehr gut", (await page.locator("text=bestanden · sehr gut").count()) === 1);

  await nav("probe");
  check("mock history table lists result", (await page.locator("table.data").nth(1).locator("tr").count()) === 2);
});

// ---------- Heute ----------
await test("heute", async () => {
  await nav("heute");
  check("readiness uses mock score 100", (await text(".readout")).startsWith("100"));
  check("extras keep grammar, numbers and mock progress", (await page.locator(".extras li.done").count()) >= 2);
  check("practice does not tick daily timers", (await page.locator(".routine li.done").count())===0);
  const names=["Wortschatz","Hören","Lesen","Schreiben","Sprechen"];
  for (const [i,name] of names.entries()){
    await page.locator(".routine li button").nth(i).click();
    await page.locator(".daily-clock").waitFor();
    check("daily block "+name, await text("main h1")===name);
    await page.click("text=Back to Heute");
  }
  for(const [i,target] of ["probe","grammatik","zahlen"].entries()){
    await page.locator(".extras li button").nth(i).click();
    await page.waitForURL("**#"+target);
    await page.locator('.tabs a[aria-current=page][href="#'+target+'"]').waitFor();
    check("extra opens "+target,await page.locator(".tabs a[aria-current=page]").getAttribute("href")==="#"+target);
    await nav("heute");
  }
});

// ---------- Prüfung: settings and backup ----------
await test("pruefung settings and backup", async () => {
  await nav("pruefung");

  const d = new Date(Date.now() + 30 * 86400000);
  const iso = d.toISOString().slice(0, 10);

  await page.fill("#exam-date", iso);
  await page.locator("#exam-date").dispatchEvent("change");
  check("countdown appears in header", /(29|30) Tage bis zur Prüfung/.test(await text("#top-meta")), await text("#top-meta"));
  await page.selectOption("#speech-rate", "0.75");
  await page.click("text=▶ Test main voice");
  check("test voice speaks", (await spoken()).some((t) => t.startsWith("Guten Tag")));

  await page.click("text=Copy backup");

  const backup = await page.inputValue("#backup-text");

  check("backup contains progress", backup.includes('"cards"') && backup.includes('"mocks"'));
  await page.evaluate(() => localStorage.clear());
  await page.fill("#backup-text", "not json");
  await page.click("text=Restore from text below");
  check("invalid backup rejected", (await page.locator("text=not a valid backup").count()) === 1);
  await page.fill("#backup-text", backup);
  await page.click("text=Restore from text below");
  check("restore message", (await page.locator("text=Progress restored").count()) === 1);
  await page.reload();

  const st = await state();

  check("restored state persists after reload", Object.keys(st.cards || {}).length >= 15 && st.mocks.length === 1 && st.settings.rate === 0.75);
});

// ---------- Mobile layout ----------
await test("mobile", async () => {
  const m = await ctx.newPage();

  m.on("pageerror", (e) => errors.push("mobile: " + e.message));
  await m.setViewportSize({ width: 375, height: 800 });

  const wide = [];

  for (const tab of ["heute", "wortschatz", "grammatik", "hoeren", "lesen", "schreiben", "sprechen", "zahlen", "probe", "pruefung"]) {
    await m.goto(FILE + "#" + tab);
    await m.waitForTimeout(60);

    const w = await m.evaluate(() => document.documentElement.scrollWidth);

    if (w > 375) wide.push(`${tab}:${w}`);
  }

  await m.goto(FILE + "#heute");
  await m.goto(FILE + "#probe");
  await m.click("text=Start mock exam");

  const w = await m.evaluate(() => document.documentElement.scrollWidth);

  if (w > 375) wide.push(`mock:${w}`);

  check("no horizontal scroll at 375px", wide.length === 0, wide.join(", "));
  await m.close();
});

// ---------- Real Chrome speech: first word must use a German voice ----------
await test("real voice", async () => {
  const real = await chromium.launch({ channel: "chrome", headless: false });
  const rp = await real.newPage();

  await rp.addInitScript(() => {
    window.__used = [];
    speechSynthesis.speak = (u) => {
      window.__used.push({ text: u.text, voice: u.voice ? u.voice.name : null, lang: u.voice ? u.voice.lang : null });
    };
  });
  for (let run = 1; run <= 3; run++) {
    await rp.goto(FILE + "#wortschatz");
    await rp.locator(".list-row .speak").first().click();
    await rp.waitForTimeout(9000);

    const used = await rp.evaluate(() => window.__used);

    check(`real Chrome run ${run}: first word (clicked right after load) uses a German voice`, used.length > 0 && used[0].voice && /^de/.test(used[0].lang), JSON.stringify(used[0]));
  }

  const picked = await rp.evaluate(async () => {
    await window.A1.tts.ensureVoices();

    const f = window.A1.tts.voiceFor("f");
    const m = window.A1.tts.voiceFor("m");

    return { f: f && f.name, m: m && m.name, mRobotic: m ? window.A1.tts.isRobotic(m) : true, fRobotic: f ? window.A1.tts.isRobotic(f) : true };
  });

  check("real Chrome: neither dialogue voice is a robotic novelty voice", !picked.fRobotic && !picked.mRobotic, JSON.stringify(picked));
  await rp.goto(FILE + "#pruefung");
  await rp.waitForTimeout(800);
  check("voice picker lists German voices", (await rp.locator("#voice-main option").count()) > 0);
  await real.close();
});

check("no stray null/undefined/NaN text on any screen", (await page.evaluate(() => window.__junk)).length === 0, JSON.stringify(await page.evaluate(() => window.__junk.slice(0, 5))));

const shotPage = await ctx.newPage();

for (const [hash, w] of [["heute", 1100], ["wortschatz", 1100], ["grammatik", 1100], ["hoeren", 1100], ["sprechen", 390], ["probe", 390]]) {
  await shotPage.setViewportSize({ width: w, height: 900 });
  await shotPage.goto(FILE + "#" + hash);
  await shotPage.screenshot({ path: `/tmp/a1test/screen-${hash}.png`, fullPage: true });
}

check("no page or console errors", errors.length === 0, errors.slice(0, 5).join(" | "));

const failed = results.filter((r) => !r.ok);

for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.ok || r.detail === undefined ? "" : "  -> " + r.detail}`);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
await browser.close();
process.exit(failed.length ? 1 : 0);
