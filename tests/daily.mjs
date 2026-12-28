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
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        speak(u) {
          said.push(u.text);
          u.onend();
        },
        cancel() {},
        getVoices() {
          return [{ lang: "de-DE", name: "Anna", localService: true }];
        },
        addEventListener() {},
      },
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
  for (const [i, name] of names.entries()) {
    if (!i) await enter(i);
    await page.getByRole("heading", { level: 1, name, exact: true }).waitFor();
    assert.equal(await timer(), minutes[i] + ":00");
    await fit();
    if (i === 0) {
      await click("Show German");
      assert.match(await page.locator("main").innerText(), /der Name/);
      await click("Again");
      await page.clock.fastForward(30000);
      await click("Pause");
      const paused = await timer();
      await page.clock.fastForward(90000);
      assert.equal(await timer(), paused);
      await home();
      await page.reload();
      await enter(i);
      assert.equal(await timer(), paused);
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
      await click("Hear partner’s reply");
      await page.clock.runFor(1200);
      assert.ok(await page.evaluate(() => said.length > 0));
    }
    await page.clock.fastForward(minutes[i] * 60000);
    assert.equal(await timer(), "0:00");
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
