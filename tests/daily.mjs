// Exercise a full study day with a virtual clock and a private, disposable profile.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const file = process.env.STUDY_URL || new URL("../dist/index.html", import.meta.url).href;
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 375, height: 812 }, timezoneId: "Europe/Berlin" });
page.setDefaultTimeout(5000);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const button = (name) => page.getByRole("button", { name, exact: true });
const click = (name) => button(name).click();
const timer = () => page.locator(".daily-clock .timer").innerText();
const day = () => page.evaluate(() => A1.today());
const fit = async () =>
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "mobile overflow");
async function testForm() {
  const field = page.locator("main input[type=text]").first();
  await field.fill("Berlin");
  await page.locator('main [role="group"] button').first().click();
  await home();
  await enter(3);
  assert.equal(await field.inputValue(), "Berlin");
  assert.ok(await page.locator('main [aria-pressed=true]').count()>=1);
  await click("Check form");
  await home();
  await enter(3);
  assert.ok(await button("Check form").isDisabled());
}
const home = async () => {
  await click("Back to Heute");
  await page.locator("#daily-progress").waitFor();
};
const enter = async (i) => {
  await page.locator(".routine button").nth(i).click();
  await page.locator(".daily-clock").waitFor();
  await fit();
};
try {
  await page.clock.install({ time: new Date("2026-12-28T11:00:00Z") });
  await page.route("https://fonts.googleapis.com/**", (r) => r.abort());
  await page.addInitScript(() => {
    window.said = [];
    window.audioLog = [];
    window.voices = ["Anna", "Google Deutsch", "Markus (Enhanced)"].map((name) =>
      ({ lang: "de-DE", name, localService: name !== "Google Deutsch" }));
    Object.defineProperty(window, "speechSynthesis", {
      value: Object.assign(new EventTarget(), {
        speak(u) {
          said.push(u.text);
          audioLog.push([u.voice.name, u.rate, u.pitch]);
          if (window.offline && !u.voice.localService) u.onerror({ error: "network" });
          else u.onend();
        },
        cancel() {},
        getVoices() {
          return voices;
        },
      }),
    });
    window.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };
  });
  const response = await page.goto(file, { timeout: 30000 });
  if (file.startsWith("https:")) assert.equal(response.status(), 200);
  await page.evaluate(() => {
    const s = A1.getState();
    s.settings.examDate = "2027-01-20";
    s.mocks = [{ at: Date.now(), total: 70, hoeren: 10, lesen: 10, sprechen: 12, schreiben: 10 }];
    s.cards.name = { box: 1, due: 1, lapses: 1, reps: 1 };
    A1.today().tasks = { vocab: true, grammar: true, lesen: true, zahlen: true };
    A1.save();
  });
  await page.reload();
  await fit();
  const names = ["Wortschatz", "Hören", "Lesen", "Schreiben", "Sprechen"];
  const minutes = [5, 8, 7, 8, 7];
  assert.deepEqual(
    await page.locator(".routine .plan-title").allTextContents(),
    names.map((n, i) => n + " · " + minutes[i] + " min"),
  );
  assert.equal(await page.locator(".routine li.done").count(), 0);
  assert.match(await page.locator("main").innerText(), /6\.1\.2027/);
  assert.match(await page.locator("main").innerText(), /13\.1\.2027/);
  await page.evaluate(() => A1.go("pruefung"));
  const main = page.locator("#voice-main");
  const second = page.locator("#voice-second");
  const google = "Google Deutsch", markus = "Markus (Enhanced)";
  await main.selectOption(google);
  await second.selectOption(markus);
  await page.reload();
  assert.equal(await main.inputValue(), google);
  assert.equal(await second.inputValue(), markus);
  const preview = async (label) => {
    await page.evaluate(() => { audioLog.length = 0; });
    await click("▶ Test " + label);
    await page.clock.runFor(1200);
    return page.evaluate(() => audioLog);
  };
  assert.deepEqual(await preview("main voice"), [[google, .9, 1], [google, .9, 1]]);
  assert.deepEqual(await preview("second voice"), [[markus, .9, 1], [markus, .9, 1]]);
  assert.deepEqual(await preview("dialogue"), [[google, .9, 1], [google, .9, 1], [markus, .9, 1], [markus, .9, 1]]);
  await page.evaluate(() => {
    window.removed = voices.pop();
    speechSynthesis.dispatchEvent(new Event("voiceschanged"));
  });
  assert.equal(await second.inputValue(), markus);
  assert.match(await second.locator("option:checked").innerText(), /unavailable/);
  assert.deepEqual(await preview("dialogue"), []);
  await page.evaluate(() => {
    voices.push(window.removed);
    speechSynthesis.dispatchEvent(new Event("voiceschanged"));
  });
  assert.deepEqual(await preview("second voice"), [[markus, .9, 1], [markus, .9, 1]]);
  await page.evaluate(() => A1.go("heute"));
  await page.locator("#daily-progress").waitFor();
  console.log("PASS selected voices, pitch, speed, dialogue, unavailable and restored speaker");
  for (const [i, name] of names.entries()) {
    if (!i) await enter(i);
    await page.getByRole("heading", { level: 1, name, exact: true }).waitFor();
    assert.equal(await timer(), minutes[i] + ":00");
    await fit();
    if (i === 0) {
      const first=(await day()).routine.vocab.queue[0];
      await click("Show German");
      assert.ok(await page.evaluate(id=>document.querySelector("main").innerText.includes(A1.vocab.germanFull(A1_VOCAB.find(w=>w.id===id))),first));
      await click("Again");
      assert.equal((await day()).routine.vocab.queue[3],first);
      const queued=(await day()).routine.vocab.queue;
      await page.clock.fastForward(30000);
      await click("Pause");
      const paused = await timer();
      await page.clock.fastForward(90000);
      assert.equal(await timer(), paused);
      await home();
      await page.reload();
      await enter(i);
      assert.equal(await timer(), paused);
      assert.deepEqual((await day()).routine.vocab.queue,queued);
      await page.evaluate(()=>{
        const press=label=>Array.from(document.querySelectorAll("main button")).find(b=>b.textContent===label).click();
        const s=A1.getState();
        for(let i=0;i<16;i++){press("Show German");press("Recalled");}
        if (s.newIntro.count!==15 || Object.keys(s.cards).length!==16) throw Error("Daily cap");
        if (Object.values(s.cards).some(c=>c.pendingMiss)) throw Error("Unresolved retry");
        const due=Object.values(s.cards).map(c=>c.due);
        for(let i=0;i<25;i++){press("Show example");press("Next sentence");}
        if(Object.values(s.cards).some((c,i)=>c.due!==due[i])) throw Error("Changed schedule");
      });
      await fit();
      await click("Finish early");
      await click("Undo completion");
      assert.equal((await day()).routine.vocab.done, false);
      await click("Resume");
    }
    if (i === 1) {
      await page.locator("textarea").fill("erst um acht");
      await page.locator(".choice").first().click();
      const answered = (await day()).answered;
      await home();
      await enter(i);
      assert.equal(await page.locator("textarea").inputValue(), "erst um acht");
      assert.equal((await day()).answered, answered);
      assert.ok(await page.locator(".choice").first().isDisabled());
    }
    if (i === 2) {
      assert.equal(await page.locator(".ad").count(), 2);
      assert.equal(await page.locator(".sign").count(), 1);
      await page.locator(".rf button").first().click();
      await page.clock.fastForward(10000);
      await page.reload();
      assert.equal(await timer(), "6:50");
      assert.ok(await page.locator(".rf button").first().isDisabled());
    }
    if (i === 1) {
      const play = button("▶ Play audio").first();
      await page.evaluate(() => { window.offline = true; audioLog.length = 0; });
      await play.click();
      await page.clock.runFor(1500);
      assert.equal(await page.evaluate(() => audioLog.at(-1)[0]), google);
      assert.match(await page.locator(".daily-set").innerText(), /Check your connection/);
      await page.evaluate(() => { window.offline = false; audioLog.length = 0; });
      await play.click();
      await page.clock.runFor(9000);
      assert.match(await page.locator(".daily-set").innerText(), /Played 1×/i);
      const voices = await page.evaluate(() => audioLog);
      assert.deepEqual(new Set(voices.map(([name]) => name)), new Set([google, markus]));
      assert.ok(voices.every(([,rate,pitch]) => rate === .9 && pitch === 1));
      assert.ok((await page.locator(".daily-set").innerText()).includes(voices.at(-1)[0]));
    }
    if (i === 1 || i === 2) {
      const skill = i === 1 ? "hoeren" : "lesen";
      const sets = page.locator(".daily-set");
      const finishSet = () => sets.last().evaluate((el) => {
        for (const group of el.querySelectorAll(".choices,.rf")) group.querySelector("button:enabled")?.click();
      });
      const remaining = await timer();
      await finishSet();
      assert.equal(await sets.count(), 2);
      assert.equal(await timer(), remaining);
      await sets.last().locator(".rf button").first().click();
      await click("Pause");
      await finishSet();
      assert.equal(await sets.count(), 2);
      const before = (await day()).routine[skill].rounds;
      await page.reload();
      assert.deepEqual((await day()).routine[skill].rounds, before);
      assert.equal(await sets.count(), 2);
      assert.ok(await sets.last().locator(".rf button").first().isDisabled());
      const size = await page.evaluate((skill) => [1,2,3].reduce((n,t) => n + A1_EXAM_HL[skill+t].length, 0), skill);
      const ids = async () => {
        const block = (await day()).routine[skill];
        return [block, ...block.rounds].flatMap((set) =>
          [1,2,3].map((t) => set[(skill === "hoeren" ? "clip" : "text") + t]).filter(Boolean));
      };
      for (let j = 0; j < size && (await ids()).length < size; j++) await finishSet();
      assert.equal(new Set(await ids()).size, size);
      assert.equal((await ids()).length, size);
      await finishSet();
      assert.equal((await ids()).length, size + 3);
      await fit();
      console.log("PASS", skill, size, "distinct items before recycling, pause and reload");
    }
    if (i === 3) {
      if ((await day()).routine.schreiben.form) await testForm();
      const letter = page.locator('[aria-label="Ihre Nachricht"]');
      await letter.fill("Liebe Anna,");
      await home();
      await enter(i);
      assert.equal(await letter.inputValue(), "Liebe Anna,");
      await click("Finish & compare");
      await page.getByText("Model answer", { exact: true }).waitFor();
      for (const b of await button("3").all()) await b.click();
      await button("1").last().click();
      await home();
      await enter(i);
      await click("Save my score");
      await button("Saved: 10/10").waitFor();
      await home();
      await enter(i);
      assert.ok(await button("Saved: 10/10").isDisabled());
    }
    if (i === 4) {
      const step = await day();
      const partner = await page.evaluate(() => {
        const s = A1.today().routine.sprechen;
        const theme = A1_EXAM_SS.sprechen2.find(t=>t.thema===s.theme);
        const card = A1_EXAM_SS.sprechen3.find(c=>c.id===s.cards[1]);
        return [theme.cards.find(c=>c.word===s.words[1]).q, theme.formal ? card.request : card.alt];
      });
      assert.ok(step.routine.sprechen.spell);
      for(const [i,label] of ["Hear question","Hear request"].entries()){
        assert.ok((await page.locator("main").innerText()).includes(partner[i]));
        await click(label);
        await page.clock.runFor(500);
        assert.equal(await page.evaluate(()=>said.at(-1)),partner[i]);
      }
      await fit();
      await page.getByText("Optional · practise a follow-up after recording").click();
      await click("Hear partner’s reply");
      await page.clock.runFor(1200);
      assert.ok(await page.evaluate(() => said.length > 0));
    }
    await page.clock.fastForward(minutes[i] * 60000);
    assert.equal(await timer(), "0:00");
    if (i === 1 || i === 2) assert.equal(await page.locator(".daily-set .choices button:enabled, .daily-set .rf button:enabled").count(), 0);
    assert.equal(Object.values((await day()).routine).filter((b) => b.done).length, i + 1);
    await click(i === 4 ? "See today’s progress" : "Next · " + names[i + 1]);
  }
  await page.reload();
  assert.equal(await page.locator("#daily-progress").innerText(), "5 of 5 complete");
  assert.equal(await page.locator(".routine li.done").count(), 5);
  assert.equal(await page.evaluate(() => A1.mock.lastMock().total), 70);
  const old = await day();
  await page.clock.fastForward(13 * 3600000);
  await page.getByText("0 of 5 complete", { exact: true }).waitFor();
  assert.equal(await page.locator(".routine li.done").count(), 0);
  await page.locator("summary").filter({ hasText: "Previous study days" }).click();
  assert.match(await page.locator("main").innerText(), /5\/5/);
  assert.match(await page.locator("main").innerText(), /erst um acht/);
  await page.evaluate(()=>{ A1.getState().settings.newPerDay=60; A1.save(); });
  await enter(0);
  const seenToday = await page.evaluate(()=>{
    const ids=[];
    for(let i=0;i<45;i++){
      ids.push(A1.today().routine.vocab.queue[0]);
      for(const label of ["Show German","Recalled"]) Array.from(document.querySelectorAll("main button")).find(b=>b.textContent===label).click();
    }
    return ids;
  });
  assert.equal(new Set(seenToday).size,45);
  await page.clock.fastForward(300000);
  assert.ok(await button("Show German").isDisabled());
  await home();
  console.log("PASS vocabulary refill beyond 40, shared daily limit, retries and timer lock");
  await enter(3);
  if ((await day()).routine.schreiben.form) await testForm();
  assert.notEqual(Boolean((await day()).routine.schreiben.form), Boolean(old.routine.schreiben.form));
  await home();
  await enter(4);
  assert.notEqual((await day()).routine.sprechen.theme, old.routine.sprechen.theme);
  assert.deepEqual(errors, []);
  console.log(
    "PASS 35-minute routine, mobile layout, dates, missed cards, pause, undo, reload, drafts, feedback, daily rollover, alternating tasks, legacy score",
  );
} finally {
  await browser.close();
}
