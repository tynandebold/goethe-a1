/* Wortschatz: spaced-repetition flashcards, article drill, word list. */
(function () {
  const { h, add, clear, shuffle, sample, save, getState, today, markTask, tts, speakButton, dayNumber, route, recordSkill } = window.A1;

  const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
  const ARTICLES = { m: "der", f: "die", n: "das", pl: "die" };

  const TOPICS = [
    ["person", "Person & Familie"],
    ["basis", "Basiswörter"],
    ["zeit", "Zeit & Datum"],
    ["essen", "Essen & Trinken"],
    ["einkaufen", "Einkaufen & Kleidung"],
    ["wohnen", "Wohnen"],
    ["stadt", "In der Stadt"],
    ["reisen", "Reisen & Verkehr"],
    ["arbeit", "Arbeit & Lernen"],
    ["freizeit", "Freizeit"],
    ["gesundheit", "Körper & Gesundheit"],
    ["kommunikation", "Kommunikation"],
    ["wetter", "Wetter & Natur"],
  ];

  let topicFilter = "alle";

  function vocab() {
    return window.A1_VOCAB || [];
  }

  function topicName(id) {
    const found = TOPICS.find((t) => t[0] === id);

    return found ? found[1] : id;
  }

  function ordered(list) {
    const order = TOPICS.map((t) => t[0]);

    return list.slice().sort((a, b) => order.indexOf(a.t) - order.indexOf(b.t));
  }

  function inFilter(word) {
    return topicFilter === "official" ? Boolean(word.page) : topicFilter === "alle" || word.t === topicFilter;
  }

  function cardState(id) {
    return getState().cards[id];
  }

  function isDue(id) {
    const c = cardState(id);

    return c && c.box > 0 && c.due <= dayNumber();
  }

  function newLeftToday() {
    const s = getState();

    if (s.newIntro.day !== dayNumber()) s.newIntro = { day: dayNumber(), count: 0 };

    return Math.max(0, Math.floor(s.settings.newPerDay) - s.newIntro.count);
  }

  function counts(list) {
    let due = 0;
    let fresh = 0;
    let learning = 0;
    let mastered = 0;

    for (const w of list) {
      const c = cardState(w.id);

      if (!c) {
        fresh += 1;
      } else if (c.box >= 4) {
        mastered += 1;
      } else {
        learning += 1;
      }

      if (isDue(w.id)) due += 1;
    }

    return { due, fresh, learning, mastered, total: list.length };
  }

  // Count an introduction once, even if the learner leaves before its quick check.
  function introduce(word) {
    if (cardState(word.id)) return true;
    if (!newLeftToday()) return false;
    const s = getState();
    s.newIntro.count++;
    s.cards[word.id] = { box: 1, due: dayNumber(), reps: 0, lapses: 0 };
    save();
    return true;
  }

  function grade(word, g) {
    const s = getState();
    if (!introduce(word)) return;
    const c = { ...s.cards[word.id] };
    if (!c.reps) c.box = 0;
    const now = dayNumber();

    c.pendingMiss = g === "again";

    if (g === "again") {
      c.box = 1;
      c.due = now;
      c.lapses += 1;
    } else if (g === "hard") {
      c.box = Math.max(1, c.box);
      c.due = now + 1;
    } else if (g === "good") {
      c.box = Math.min(6, c.box + 1);
      c.due = now + INTERVALS[c.box];
    } else {
      c.box = Math.min(6, c.box + 2);
      c.due = now + INTERVALS[c.box];
    }

    c.reps += 1;
    s.cards[word.id] = c;
    today().reviews += 1;
    save();
  }

  // Cycle topics within each pool. Prefer Goethe matches within a topic,
  // and use the oldest due dates first for reviews.
  function byTopic(list) {
    const topics = new Map();
    for (const word of shuffle(list)) {
      if (!topics.has(word.t)) topics.set(word.t, []);
      topics.get(word.t).push(word);
    }
    const groups = [...topics.values()];
    for (const group of groups) group.sort((a,b) =>
      (cardState(a.id)?.due ?? 0) - (cardState(b.id)?.due ?? 0) ||
      Number(Boolean(b.page)) - Number(Boolean(a.page)));
    groups.sort((a,b) => Number(Boolean(b[0].page)) - Number(Boolean(a[0].page)));
    const result = [];
    while (result.length < list.length) {
      for (const group of groups) if (group.length) result.push(group.shift());
    }
    return result;
  }

  // Eight new, seven scheduled, three missed and two mastered per 20
  // distinct cards when available. Skip empty pools without borrowing early.
  const mix = [1,0,2,0,1,3,0,1,0,1,2,0,1,0,3,1,0,2,1,0];
  function schedule(list, limit = Infinity) {
    const pools = [[],[],[],[]];
    for (const word of list) {
      const c = cardState(word.id);
      if (!c) pools[0].push(word);
      else if (isDue(word.id)) {
        // Old backups only recorded lifetime lapses. Box 1 indicates a recent reset.
        const missed = c.pendingMiss ?? (c.box === 1 && c.lapses > 0);
        pools[missed ? 2 : c.box >= 4 ? 3 : 1].push(word);
      }
    }
    const queues = pools.map(byTopic);
    queues[0].length = Math.min(queues[0].length, newLeftToday());
    const result = [];
    while (result.length < limit && queues.some(q => q.length)) {
      for (const index of mix) {
        const word = queues[index].shift();
        if (word) result.push(word);
        if (result.length === limit) break;
      }
    }
    return result;
  }

  function pace() {
    const { fresh, newLeft } = summary();
    const days = window.A1.daysUntil(getState().settings.examDate);
    const cap = Math.floor(getState().settings.newPerDay);
    if (!fresh) return "You’ve encountered every card. Keep reviewing the ones that are due.";
    if (days === null || days < 1) return fresh + " unseen · " + newLeft + " new words available today.";
    const needed = Math.ceil(fresh / days);
    const capacity = newLeft + (days - 1) * cap;
    const target = Math.min(newLeft, Math.max(needed, fresh - (days - 1) * cap));
    return "Covering the deck before your exam takes " + needed + " new words a day on average. " +
      "Aim for " + target + " more today. " + (capacity < fresh
        ? "At your current limit, " + (fresh - capacity) + " would remain unseen."
        : "Your current limit allows full coverage.");
  }

  function germanFull(word) {
    if (!word.g) return word.de;

    return `${ARTICLES[word.g]} ${word.de}`;
  }

  function articleSpan(word) {
    if (!word.g) return null;

    return h("span", { class: `g-${word.g}` }, ARTICLES[word.g] + " ");
  }

  function pluralLine(word) {
    if (!word.g || word.g === "pl") return word.g === "pl" ? h("div", { class: "muted mono" }, "nur Plural") : null;

    if (!word.pl) return h("div", { class: "muted mono" }, word.pluralUse || "Plural not listed");

    return h("div", { class: "mono" }, h("span", { class: "g-pl" }, "die "), word.pl, h("span", { class: "muted" }, "  (Plural)"));
  }

  // ---------- Review session ----------
  const MAX_REPEATS = 2;

  function startReview(main) {
    // New words are taught first (intro card), then quizzed a few cards later.
    const queue = schedule(vocab().filter(inFilter)).map((word) => ({ word, repeats: 0, intro: !cardState(word.id), check: false }));
    const total = queue.length;
    const seen = new Set();
    let reviewed = 0;

    if (queue.length === 0) {
      add(clear(main),
        h(
          "div",
          { class: "panel stack" },
          h("h2", null, "Nothing due right now"),
          h("p", null, "You have reviewed everything that is due and used today's new words. Come back tomorrow, raise the daily new-word limit on the Wortschatz page, or try the article drill."),
          h("div", { class: "row" }, h("button", { class: "primary", onclick: () => renderHome(main) }, "Back to Wortschatz"))
        )
      );
      markTask("vocab");

      return;
    }

    const showNext = () => {
      if (queue.length === 0) {
        markTask("vocab");
        add(clear(main),
          h(
            "div",
            { class: "panel stack" },
            h("span", { class: "label" }, "Session complete"),
            h("h2", null, `${total} ${total === 1 ? "word" : "words"} done`),
            h("p", null, `You answered ${reviewed} cards, including repeats. Each word now has its next review date. Today's vocabulary task is done.`),
            h("div", { class: "row" }, h("button", { class: "primary", onclick: () => startReview(main) }, "Check for more"), h("button", { onclick: () => renderHome(main) }, "Back to Wortschatz"))
          )
        );

        return;
      }

      const entry = queue.shift();
      const firstTime = !seen.has(entry.word.id);

      seen.add(entry.word.id);

      const pendingIds = new Set(queue.map((q) => q.word.id));
      const comingBack = queue.filter((q) => seen.has(q.word.id)).length;
      const finished = total - new Set([...pendingIds, entry.word.id]).size;
      const where = firstTime ? `Word ${seen.size} of ${total}` : `${seen.size} of ${total} words seen`;
      const info = {
        status: `${where}${comingBack ? ` · ${comingBack} coming back` : ""}`,
        // Seen words count half, finished words count fully, so the bar moves on every new card.
        pct: Math.round(((finished + (seen.size - finished) * 0.5) / total) * 100),
        tag: entry.intro ? "new word" : entry.check ? "quick check" : entry.repeats > 0 ? "once more" : null,
        canRepeat: entry.repeats < MAX_REPEATS,
      };

      if (entry.intro) {
        introduce(entry.word);
        renderIntro(main, entry.word, info, () => {
          queue.splice(Math.min(queue.length, 3), 0, { word: entry.word, repeats: 0, intro: false, check: true });
          showNext();
        });

        return;
      }

      renderCard(main, entry.word, info, (g) => {
        grade(entry.word, g);
        reviewed += 1;

        if (g === "again" && info.canRepeat) queue.splice(Math.min(queue.length, 4), 0, { word: entry.word, repeats: entry.repeats + 1, intro: false, check: false });

        showNext();
      });
    };

    showNext();
  }

  function sessionHeader(main, info, onKey) {
    return [
      h(
        "div",
        { class: "row-between" },
        h("button", { class: "quiet", onclick: () => { document.removeEventListener("keydown", onKey); renderHome(main); } }, "← Wortschatz"),
        h("span", { class: "label", id: "review-status" }, info.status)
      ),
      h("div", { class: "meter" }, h("i", { style: { width: `${info.pct}%` } })),
    ];
  }

  // Proven gender rules. Only shown when the word actually follows the rule.
  const ENDING_RULES = [
    { g: "f", ends: ["ung", "heit", "keit", "schaft", "ion", "tät", "ei", "ie", "ik", "ur", "enz", "anz"], strength: { ung: "always", heit: "always", keit: "always", schaft: "always", ion: "almost always", "tät": "always", ei: "almost always", ie: "almost always", ik: "usually", ur: "usually", enz: "always", anz: "usually" } },
    { g: "n", ends: ["chen", "lein", "um", "ment", "ma", "o"], strength: { chen: "always", lein: "always", um: "almost always", ment: "usually", ma: "usually", o: "usually" } },
    { g: "m", ends: ["ling", "ismus", "or", "ig", "ich", "ant", "ist"], strength: { ling: "always", ismus: "always", or: "usually", ig: "usually", ich: "usually", ant: "usually", ist: "usually" } },
  ];
  const DAYS_MONTHS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag", "Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember", "Frühling", "Sommer", "Herbst", "Winter"];

  const NOT_COMPOUNDS = ["Preis", "Gleis", "Sport", "Beispiel", "Deutschland"];

  function genderTip(word) {
    if (!word.g || word.g === "pl") return null;

    const art = ARTICLES[word.g];

    if (DAYS_MONTHS.includes(word.de)) return `Days, months and seasons are always der: der ${word.de}.`;

    // Compound: ends with another known noun of the same gender (der Tag → der Geburtstag).
    // NOT_COMPOUNDS are coincidental matches (Preis is not Reis) or misleading (country names).
    const lower = word.de.toLowerCase();
    const base = NOT_COMPOUNDS.includes(word.de) ? null : vocab()
      .filter((w) => w.g === word.g && w.id !== word.id && w.de.length >= 3 && w.de.length < word.de.length && lower.endsWith(w.de.toLowerCase()))
      .sort((a, b) => b.de.length - a.de.length)[0];

    if (base) return `Compound word: the last part decides the article. ${art} ${base.de} → ${art} ${word.de}.`;

    if (word.g === "f" && lower.endsWith("e") && !lower.endsWith("ee")) return `Most nouns ending in -e are die (about 9 in 10): die ${word.de}.`;

    for (const rule of ENDING_RULES) {
      const ending = rule.ends.slice().sort((a, b) => b.length - a.length).find((e) => lower.endsWith(e));

      if (ending && rule.g === word.g) return `Nouns ending in -${ending} are ${rule.strength[ending]} ${art}: ${art} ${word.de}.`;
    }

    return null;
  }

  function tipBox(word) {
    const tip = genderTip(word);

    return tip ? h("div", { class: "tip" }, h("span", { class: "label" }, "Article trick"), h("span", null, tip)) : null;
  }

  function fullWord(word) {
    return [
      h("div", { class: "word" }, articleSpan(word), word.de),
      pluralLine(word),
      tipBox(word),
      word.note ? h("div", { class: "mono muted small" }, word.note) : null,
      h("div", { class: "meaning" }, word.en),
      word.ex ? h("div", { class: "example" }, h("div", null, word.ex), h("div", { class: "small" }, word.exEn || "")) : null,
      h("div", { class: "row", style: { justifyContent: "center" } }, speakButton(germanFull(word), { label: "▶ Wort hören" }), word.ex ? speakButton(word.ex, { label: "▶ Satz hören" }) : null),
    ];
  }

  // First meeting with a word: show everything, no rating.
  function renderIntro(main, word, info, onDone) {
    let onKey = null;

    const done = () => {
      document.removeEventListener("keydown", onKey);
      onDone();
    };

    onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;

      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        done();
      }
    };

    document.addEventListener("keydown", onKey);
    window.A1.onLeave(() => document.removeEventListener("keydown", onKey));

    add(clear(main),
      h(
        "div",
        { class: "stack" },
        sessionHeader(main, info, onKey),
        h("div", { class: "card" }, h("span", { class: "label" }, `${topicName(word.t)} · new word`), fullWord(word)),
        h("p", { class: "small muted" }, word.g ? `Learn it with its article: ${germanFull(word)}. Say it out loud once. You will get a quick check in a few cards.` : "Say it out loud once. You will get a quick check in a few cards."),
        word.g ? colorKey() : null,
        h("div", { class: "row" }, h("button", { class: "primary", onclick: done }, kbd("Space"), "Got it")),
        h("div", { class: "kbd-help small muted" }, "Keyboard shortcuts: Space or Enter continues.")
      )
    );

    if (getState().settings.autoSpeak) tts.speak(germanFull(word));
  }

  function colorKey() {
    return h("div", { class: "small muted" }, "Color key: ", h("b", { class: "g-m" }, "der"), " blue, ", h("b", { class: "g-f" }, "die"), " red, ", h("b", { class: "g-n" }, "das"), " green. Your memory links the color to the word, which helps the article stick.");
  }

  function rulesPanel() {
    const row = (art, g, items) => h("tr", null, h("td", null, h("b", { class: `g-${g}` }, art)), h("td", null, items));

    return h(
      "details",
      { class: "panel", id: "gender-rules" },
      h("summary", null, "Article tricks: endings that tell you der, die or das"),
      h(
        "div",
        { class: "stack-sm", style: { marginTop: "12px" } },
        h("p", { class: "small" }, "Learn these few endings and you know the article of many nouns without memorizing. Cards show the matching trick when a word follows one."),
        h(
          "div",
          { class: "scroll-x" },
          h(
            "table",
            { class: "data" },
            h("tr", null, h("th", null, "Article"), h("th", null, "Rule (with examples)")),
            row("die", "f", "Always: ‑ung (die Wohnung), ‑heit (die Gesundheit), ‑keit, ‑schaft, ‑tät. Almost always: ‑ion (die Information), ‑ei (die Bäckerei), ‑ie (die Familie). About 9 in 10 words ending in ‑e (die Straße)."),
            row("das", "n", "Always: ‑chen (das Mädchen), ‑lein. Almost always: ‑um (das Zentrum, das Datum). Usually: ‑ment (das Apartment), ‑o (das Kino, das Auto)."),
            row("der", "m", "Always: days, months, seasons (der Montag, der Mai, der Winter), ‑ling, ‑ismus. Usually: ‑or (der Motor), ‑ig (der Honig), ‑ich (der Teppich), ‑ist (der Tourist)."),
            row("any", "x", "Compound nouns take the article of their last part: der Tag → der Geburtstag, die Karte → die Fahrkarte, das Haus → das Krankenhaus.")
          )
        )
      )
    );
  }

  function kbd(key) {
    return h("span", { class: "kbd", "aria-hidden": "true" }, key);
  }

  function renderCard(main, word, progress, onGradeRaw) {
    const s = getState();
    const dir = s.settings.dir;
    const front = h("div", { class: "card" });
    const controls = h("div", { class: "stack" });
    const articleButtons = [];
    let onKey = null;
    let revealed = false;
    let articleWrong = false;
    let picked = null;

    const onGrade = (g) => {
      document.removeEventListener("keydown", onKey);
      onGradeRaw(g);
    };

    const nextLabel = (g) => {
      const box = cardState(word.id)?.reps ? cardState(word.id).box : 0;
      const next = Math.min(6, box + (g === "easy" ? 2 : 1));
      const days = INTERVALS[next];

      return days === 1 ? "in 1 day" : `in ${days} days`;
    };

    const gradeBtn = (key, text, sub, g) => h("button", { "data-grade": g, onclick: () => onGrade(g) }, h("span", null, kbd(key), text), h("small", null, sub));

    const reveal = () => {
      if (revealed) return;

      revealed = true;
      const correctArt = word.g ? ARTICLES[word.g] : null;
      let banner = null;

      if (picked && !articleWrong) {
        banner = h("div", { class: "feedback ok result", role: "status" }, h("b", null, "✓ Richtig! "), `It is ${correctArt} ${word.de}.`);
      } else if (picked && articleWrong) {
        banner = h(
          "div",
          { class: "feedback bad result", role: "status" },
          h("b", null, "✗ Falsch. "),
          "You picked ",
          h("s", null, picked),
          ". It is ",
          h("b", { class: `g-${word.g}` }, correctArt),
          h("b", null, ` ${word.de}`),
          "."
        );
      } else if (word.g && dir === "de-en") {
        banner = h("div", { class: "feedback result", role: "status" }, "The article is ", h("b", { class: `g-${word.g}` }, correctArt), ".");
      }

      add(clear(front), banner, h("span", { class: "label" }, topicName(word.t)), fullWord(word));

      if (s.settings.autoSpeak) tts.speak(germanFull(word));

      add(clear(controls), 
        h("div", { class: "stack-sm" }, h("b", null, articleWrong ? "You missed the article. Choose Again so it comes back in a few cards." : word.g && dir === "de-en" ? "How well did you know the article and the meaning?" : "How well did you remember it?"), h("span", { class: "small muted" }, "Again shows the card again after a few more cards. Hard brings it back tomorrow. Good and Easy wait longer, so you have time for new words.")),
        h(
          "div",
          { class: "grade" },
          gradeBtn("1", "Again", articleWrong ? "suggested" : progress.canRepeat ? "in a few cards" : "tomorrow", "again"),
          gradeBtn("2", "Hard", "tomorrow", "hard"),
          gradeBtn("3", "Good", nextLabel("good"), "good"),
          gradeBtn("4", "Easy", nextLabel("easy"), "easy")
        ),
        h("div", { class: "kbd-help small muted" }, "Keyboard shortcuts: press 1, 2, 3 or 4 to rate.")
      );
    };

    const pickArticle = (art, btn) => {
      if (revealed) return;

      const right = ARTICLES[word.g] === art;

      articleWrong = !right;
      picked = art;
      recordSkill("artikel", right);
      btn.classList.add(right ? "correct" : "wrong");
      reveal();
    };

    // Front of card
    if (dir === "en-de") {
      add(front, h("span", { class: "label" }, `${topicName(word.t)} · say it in German`), h("div", { class: "word" }, word.en), word.g ? h("div", { class: "muted" }, "Noun: say it with der, die or das") : null);
      add(controls, h("button", { class: "primary", style: { alignSelf: "flex-start" }, onclick: reveal }, kbd("Space"), "Show answer"), h("div", { class: "kbd-help small muted" }, "Keyboard shortcuts: Space shows the answer."));
    } else if (word.g) {
      ["der", "die", "das"].forEach((art, idx) => {
        const btn = h("button", { class: "ghost", style: { minWidth: "96px", justifyContent: "center", fontSize: "18px" }, onclick: () => pickArticle(art, btn) }, kbd(String(idx + 1)), art);

        articleButtons.push(btn);
      });

      add(front, 
        h("span", { class: "label" }, `${topicName(word.t)}${progress.tag ? " · " + progress.tag : ""}`),
        h("div", { class: "word" }, h("span", { class: "muted" }, "___ "), word.de),
        h("div", { class: "muted" }, "Pick the article. Then think of the meaning."),
        h("div", { class: "row", style: { justifyContent: "center" } }, articleButtons),
        speakButton(word.de)
      );
      add(controls, h("button", { class: "ghost", style: { alignSelf: "flex-start" }, onclick: reveal }, kbd("Space"), "I don't know, show me"), h("div", { class: "kbd-help small muted" }, "Keyboard shortcuts: 1, 2, 3 pick der, die, das. Space shows the answer."));
    } else {
      add(front, h("span", { class: "label" }, `${topicName(word.t)}${progress.tag ? " · " + progress.tag : ""}`), h("div", { class: "word" }, word.de), h("div", { class: "muted" }, "What does it mean? Think of it, then check."), speakButton(word.de));
      add(controls, h("button", { class: "primary", style: { alignSelf: "flex-start" }, onclick: reveal }, kbd("Space"), "Show meaning"), h("div", { class: "kbd-help small muted" }, "Keyboard shortcuts: Space shows the meaning."));
    }

    onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;

      if (e.code === "Space") {
        e.preventDefault();
        reveal();

        return;
      }

      if (!revealed && articleButtons.length && ["1", "2", "3"].includes(e.key)) {
        const idx = Number(e.key) - 1;

        pickArticle(["der", "die", "das"][idx], articleButtons[idx]);

        return;
      }

      if (revealed && ["1", "2", "3", "4"].includes(e.key)) onGrade(["again", "hard", "good", "easy"][Number(e.key) - 1]);
    };

    document.addEventListener("keydown", onKey);
    window.A1.onLeave(() => document.removeEventListener("keydown", onKey));

    add(clear(main),
      h(
        "div",
        { class: "stack" },
        sessionHeader(main, progress, onKey),
        front,
        controls
      )
    );

    if (dir === "de-en" && !word.g && s.settings.autoSpeak) tts.speak(word.de);
  }

  // ---------- Article drill ----------
  function startArticleDrill(main) {
    const nouns = vocab().filter((w) => w.g && w.g !== "pl" && inFilter(w));
    const items = sample(nouns, 20);
    let i = 0;
    let right = 0;
    const misses = [];

    const next = () => {
      if (i >= items.length) {
        markTask("artikel");
        add(clear(main), 
          h(
            "div",
            { class: "stack" },
            h("div", { class: "panel stack" }, h("span", { class: "label" }, "Article drill"), h("div", { class: "readout" }, `${right}/${items.length}`), h("p", null, "Tip: learn every noun with its article and plural. In Schreiben and Sprechen, wrong articles cost you accuracy.")),
            misses.length
              ? h("div", { class: "panel" }, h("div", { class: "panel-head" }, h("h3", null, "Review these")), h("div", { class: "list" }, misses.map((w) => h("div", { class: "list-row" }, h("div", null, articleSpan(w), h("b", null, w.de), " ", h("span", { class: "muted" }, w.en)), speakButton(germanFull(w))))))
              : null,
            h("div", { class: "row" }, h("button", { class: "primary", onclick: () => startArticleDrill(main) }, "Another 20"), h("button", { onclick: () => renderHome(main) }, "Back to Wortschatz"))
          )
        );

        return;
      }

      const word = items[i];
      const status = h("div", { style: { minHeight: "28px" } });
      const btns = ["der", "die", "das"].map((art) =>
        h(
          "button",
          {
            class: "ghost",
            style: { minWidth: "100px", justifyContent: "center", fontSize: "20px" },
            onclick: () => {
              const ok = ARTICLES[word.g] === art;

              btns.forEach((b) => (b.disabled = true));
              recordSkill("artikel", ok);

              if (ok) {
                right += 1;
              } else {
                misses.push(word);
              }

              add(
                status,
                h(
                  "div",
                  { class: `feedback ${ok ? "ok" : "bad"}`, role: "status", style: { fontSize: "18px" } },
                  h("b", null, ok ? "✓ Richtig! " : "✗ Falsch. "),
                  ok ? null : ["You picked ", h("s", null, art), ". It is "],
                  h("b", { class: `g-${word.g}` }, ARTICLES[word.g]),
                  h("b", null, ` ${word.de}`),
                  ` (${word.en})`
                )
              );
              tts.speak(germanFull(word));
              i += 1;
              setTimeout(next, ok ? 900 : 2200);
            },
          },
          art
        )
      );

      add(clear(main), 
        h(
          "div",
          { class: "stack" },
          h("div", { class: "row-between" }, h("button", { class: "quiet", onclick: () => renderHome(main) }, "← Wortschatz"), h("span", { class: "label" }, `${i + 1} / ${items.length} · ${right} right`)),
          h("div", { class: "card" }, h("span", { class: "label" }, "der, die oder das?"), h("div", { class: "word" }, word.de), h("div", { class: "row", style: { justifyContent: "center" } }, btns)),
          status
        )
      );
    };

    next();
  }

  // ---------- Home ----------
  function renderHome(main) {
    const s = getState();
    const all = vocab();
    const list = all.filter(inFilter);
    const c = counts(list);
    const deck = summary();
    const left = newLeftToday();
    const listWrap = h("div");
    const search = h("input", { id: "vocab-search", type: "text", placeholder: "Search German or English", "aria-label": "Search words" });

    const renderList = () => {
      const q = search.value.trim().toLowerCase();
      const rows = ordered(list)
        .filter((w) => !q || w.de.toLowerCase().includes(q) || w.en.toLowerCase().includes(q));

      add(clear(listWrap), 
        h(
          "div",
          { class: "list" },
          rows.map((w) => {
            const cs = cardState(w.id);
            const chip = !cs ? h("span", { class: "chip" }, "new") : cs.box >= 4 ? h("span", { class: "chip ok" }, "known") : h("span", { class: "chip signal" }, "learning");

            return h(
              "div",
              { class: "list-row" },
              h("div", null, h("div", null, articleSpan(w), h("b", null, w.de), w.pl ? h("span", { class: "muted mono small" }, `  · ${w.pl}`) : null), h("div", { class: "muted small" }, w.en, w.page ? " · Goethe p. "+w.page : "", w.note ? ` · ${w.note}` : "")),
              h("div", { class: "row" }, chip, speakButton(germanFull(w)))
            );
          })
        ),
        rows.length === 0 ? h("p", { class: "muted" }, "No words match.") : null
      );
    };

    search.addEventListener("input", renderList);

    const topicSelect = h(
      "select",
      {
        id: "vocab-topic",
        "aria-label": "Topic",
        onchange: (e) => {
          topicFilter = e.target.value;
          renderHome(main);
        },
      },
      h("option", { value: "alle" }, `Alle Themen (${all.length})`),
      h("option",{value:"official",selected:topicFilter==="official"},"Goethe list matches ("+all.filter(w=>w.page).length+")"),
      TOPICS.map(([id, name]) => h("option", { value: id, selected: topicFilter === id }, `${name} (${all.filter((w) => w.t === id).length})`))
    );

    const dirSelect = h(
      "select",
      {
        id: "vocab-dir",
        "aria-label": "Card direction",
        onchange: (e) => {
          s.settings.dir = e.target.value;
          save();
        },
      },
      h("option", { value: "de-en", selected: s.settings.dir === "de-en" }, "German → English (recognize)"),
      h("option", { value: "en-de", selected: s.settings.dir === "en-de" }, "English → German (produce)")
    );

    const newInput = h("input", {
      id: "vocab-new",
      type: "number",
      min: "0",
      max: "60",
      value: String(s.settings.newPerDay),
      onchange: (e) => {
        s.settings.newPerDay = Math.max(0, Math.min(60, Math.floor(Number(e.target.value) || 0)));
        save();
        renderHome(main);
      },
    });

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("div", { class: "section-head" }, h("span", { class: "label" }, "Wortschatz · A1 study deck"), h("h1", null, "Learn the words the exam uses"), h("p", { class: "muted" }, "Mix new words with due reviews. Choose Again to retry a difficult word, or Good to leave it until its next review."), colorKey(), rulesPanel()),
        h("section", { class:"panel stack-sm" },
          h("h2", null, "Deck coverage"),
          h("b", null, (all.length - deck.fresh) + " of " + all.length + " encountered"),
          h("progress", { "aria-label":"Deck coverage", max:all.length, value:all.length - deck.fresh }),
          h("p", null, deck.mastered + " mastered · " + deck.learning + " learning · " + deck.fresh + " unseen"),
          h("p", {class:"muted"}, pace()),
          h("p", {class:"small muted"}, "New words count toward the same daily limit here and in Heute. Reviews mix topics and favour Goethe matches.")),
        h("p",{class:"small muted"}, all.filter(w=>w.page).length+" cards matched to the ",
          h("a",{href:"https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf",target:"_blank",rel:"noopener"},"Goethe word list"),
          ". Use the topic filter to study them. Page references cover matched entries only."),
        h(
          "div",
          { class: "grid-4" },
          stat("Due now", c.due),
          stat("New today", Math.min(left, c.fresh)),
          stat("Learning", c.learning),
          stat("Known", `${c.mastered}`, `of ${c.total}`)
        ),
        h("div", { class: "row" }, h("button", { class: "primary", onclick: () => startReview(main) }, `Start review (${c.due + Math.min(left, c.fresh)})`), h("button", { onclick: () => startArticleDrill(main) }, "Article drill: der, die, das")),
        h(
          "div",
          { class: "panel" },
          h("div", { class: "panel-head" }, h("h3", null, "Settings")),
          h(
            "div",
            { class: "grid-2" },
            h("label", { class: "field" }, h("span", { class: "label" }, "Topic"), topicSelect),
            h("label", { class: "field" }, h("span", { class: "label" }, "Direction"), dirSelect),
            h("label", { class: "field" }, h("span", { class: "label" }, "New words per day"), newInput),
            h(
              "label",
              { class: "field" },
              h("span", { class: "label" }, "Speak words on reveal"),
              h(
                "select",
                {
                  id: "vocab-autospeak",
                  onchange: (e) => {
                    s.settings.autoSpeak = e.target.value === "yes";
                    save();
                  },
                },
                h("option", { value: "yes", selected: s.settings.autoSpeak }, "Yes"),
                h("option", { value: "no", selected: !s.settings.autoSpeak }, "No")
              )
            )
          )
        ),
        h("div", { class: "stack" }, h("div", { class: "row-between" }, h("h2", null, "Word list"), h("span", { class: "label" }, topicFilter === "alle" ? "all topics" : topicName(topicFilter))), search, listWrap)
      )
    );
    renderList();
  }

  function stat(label, value, sub) {
    return h("div", null, h("div", { class: "label" }, label), h("div", { class: "readout" }, String(value), sub ? h("small", null, " " + sub) : null));
  }

  function summary() {
    const list = vocab();
    const c = counts(list);

    return { ...c, newLeft: Math.min(newLeftToday(), c.fresh) };
  }

  window.A1.vocab = { summary, pace, schedule, introduce, grade, germanFull, startReview, renderHome, startArticleDrill, genderTip };
  route("wortschatz", renderHome);
})();
