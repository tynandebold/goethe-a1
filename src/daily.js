/* Daily sessions use their own completion flags. Extra practice never ticks a timed block. */
(function () {
  const {
    h,
    add,
    clear,
    go,
    route,
    today,
    todayKey,
    dayNumber,
    getState,
    save,
    onLeave,
    tts,
    items,
    shuffle,
    pick,
    sample,
    vocab,
  } = window.A1;
  const blocks = [
    { key: "vocab", name: "Wortschatz", minutes: 5, goal: "Recall German words and articles from English.", render: recall },
    { key: "hoeren", name: "Hören", minutes: 8, goal: "Listen for the details that change the answer.", render: listen },
    { key: "lesen", name: "Lesen", minutes: 7, goal: "Read a note, two ads and a sign. Find the evidence.", render: read },
    {
      key: "schreiben",
      name: "Schreiben",
      minutes: 8,
      goal: "Fill a form and write a note, or write a full message.",
      render: write,
    },
    { key: "sprechen", name: "Sprechen", minutes: 7, goal: "Introduce yourself, ask, answer and make a request.", render: speak },
  ];
  const btn = (label, onclick, style = "primary") => h("button", { class: style, onclick }, label);
  const small = (text) => h("p", { class: "muted small" }, text);
  const panel = (...children) => h("div", { class: "panel stack" }, children);
  const duration = (b) => b.minutes * 60000;
  const format = (ms) => {
    const seconds = Math.ceil(ms / 1000);
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  };
  const routine = () => (today().routine ??= {});
  const completed = (day) => blocks.filter((b) => day?.routine?.[b.key]?.done).length;

  function open(block) {
    today().currentBlock = block.key;
    save();
    go("daily");
  }

  function dashboard() {
    const day = today(),
      key = todayKey(),
      count = completed(day);
    const check = setInterval(() => {
      if (todayKey() !== key) go("heute");
    }, 1000);
    onLeave(() => clearInterval(check));
    const history = Object.entries(getState().days)
      .filter(([k, d]) => +k < +key && d.routine)
      .sort(([a], [b]) => b - a)
      .slice(0, 7);
    return h(
      "div",
      { class: "stack" },
      h(
        "div",
        { class: "section-head" },
        h("span", { class: "label" }, new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })),
        h("h1", null, count === 5 ? "Heute erledigt. Gut gemacht!" : "Your 35-minute routine"),
        h(
          "div",
          { class: "row-between" },
          h("b", { id: "daily-progress" }, count + " of 5 complete"),
          small("5 blocks · 35 min"),
        ),
        h("progress", { max: 5, value: count, "aria-label": "Daily blocks completed" }),
      ),
      h(
        "ol",
        { class: "plan routine" },
        blocks.map((b, i) => {
          const state = day.routine?.[b.key],
            done = state?.done;
          return h(
            "li",
            { class: done ? "done" : "", "data-block": b.key },
            h("span", { class: "tick", "aria-hidden": "true" }, done ? "✓" : i + 1),
            h(
              "div",
              null,
              h("b", { class: "plan-title" }, b.name + " · " + b.minutes + " min"),
              h("div", { class: "muted small" }, b.goal),
              ["hoeren","lesen"].includes(b.key) ? small(window.A1.rotation.summary(b.key)) : null,
              done ? small("Completed") : state ? h("b", { class: "mono small" }, format(state.left) + " left") : null,
            ),
            btn(done ? "Review" : state ? "Resume" : "Start", () => open(b), done ? "ghost" : "primary"),
          );
        }),
      ),
      small("Start any block. Leaving pauses its timer. At zero the block is complete. You can also finish early."),
      history.length
        ? h(
            "details",
            null,
            h("summary", null, "Previous study days"),
            history.map(([k, d]) => {
              const date = new Date();
              date.setDate(date.getDate() + Number(k) - dayNumber());
              const log = d.routine;
              const letter = log.schreiben?.letter;
              return panel(
                h("b", null, date.toLocaleDateString("de-DE") + " · " + completed(d) + "/5"),
                blocks
                  .filter((b) => log[b.key]?.done)
                  .map((b) => b.name)
                  .join(", "),
                blocks.map((b) => (log[b.key]?.notes ? h("p", null, b.name + " · " + log[b.key].notes) : null)),
                letter && log.schreiben[letter]?.text ? h("p", { class: "doc" }, log.schreiben[letter].text) : null,
                log.vocab?.missed?.length
                  ? small(
                      "Review · " +
                        window.A1_VOCAB.filter((w) => log.vocab.missed.includes(w.id))
                          .map(vocab.germanFull)
                          .join(", "),
                    )
                  : null,
              );
            }),
          )
        : null,
    );
  }

  function session(main) {
    const block = blocks.find((b) => b.key === today().currentBlock);
    if (!block) {
      go("heute");
      return;
    }
    const key = todayKey(),
      all = routine();
    const state = (all[block.key] ??= { left: duration(block) });
    // Store remaining time on pause. While mounted, calculate from a deadline to avoid interval drift.
    let deadline = state.done ? null : Date.now() + state.left;
    let leaving = false;
    const time = h("b", { class: "timer", role: "timer", "aria-label": block.name + " remaining" });
    const progress = h("progress", { max: duration(block), "aria-label": block.name + " elapsed" });
    const status = h("span", { role: "status", class: "small" });
    const toggle = btn("Pause", () => (deadline === null ? resume() : pause()), "ghost");
    const complete = btn("Finish early", () => finish(false), "ghost");
    const actions = h("div", { class: "row" });
    const next = () => blocks.find((b) => !all[b.key]?.done);
    const content = block.render(state, () => !leaving && deadline !== null && Date.now() < deadline);
    function finish(expired) {
      if (state.done) return;
      if (!expired) state.left = Math.max(0, deadline === null ? state.left : deadline - Date.now());
      else state.left = 0;
      deadline = null;
      state.done = true;
      save();
      controls();
    }
    function controls() {
      toggle.hidden = complete.hidden = Boolean(state.done);
      toggle.textContent = deadline === null ? "Resume" : "Pause";
      status.textContent = state.done
        ? state.left
          ? "Finished early"
          : "Time’s up · complete"
        : deadline === null
          ? "Paused"
          : "";
      clear(actions);
      if (state.done) {
        const target = next();
        add(
          actions,
          btn(target ? "Next · " + target.name : "See today’s progress", () => (target ? open(target) : go("heute"))),
          btn(
            "Undo completion",
            () => {
              state.done = false;
              if (!state.left) state.left = duration(block);
              save();
              controls();
            },
            "ghost",
          ),
        );
      }
      tick();
      content.refresh?.();
    }
    function pause() {
      if (deadline === null) return;
      state.left = Math.max(0, deadline - Date.now());
      deadline = null;
      if (!state.left) return finish(true);
      save();
      controls();
    }
    function resume() {
      deadline = Date.now() + state.left;
      controls();
    }
    function tick() {
      if (!leaving && todayKey() !== key) {
        leaving = true;
        go("heute");
        return;
      }
      const left = deadline === null ? state.left : Math.max(0, deadline - Date.now());
      if (deadline !== null && left === 0) return finish(true);
      time.textContent = format(left);
      progress.value = duration(block) - left;
    }
    add(
      clear(main),
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "daily-clock stack-sm" },
          h(
            "div",
            { class: "row-between" },
            btn("← Heute", () => go("heute"), "quiet"),
            time,
            toggle,
          ),
          progress,
          h("div", { class: "row-between" }, status, complete),
          actions,
        ),
        h(
          "div",
          { class: "section-head" },
          h("span", { class: "label" }, "Daily routine · " + block.minutes + " min"),
          h("h1", null, block.name),
          small(block.goal),
        ),
        content,
        btn("Back to Heute", () => go("heute"), "ghost"),
      ),
    );
    controls();
    save();
    document.body.classList.add("in-daily");
    const interval = setInterval(tick, 250);
    window.addEventListener("pagehide", pause);
    onLeave(() => {
      leaving = true;
      clearInterval(interval);
      window.removeEventListener("pagehide", pause);
      document.body.classList.remove("in-daily");
      pause();
    });
  }

  function notes(state, label, field = "notes") {
    const input = h("textarea", {
      rows: 3,
      maxlength: 1500,
      spellcheck: "false",
      oninput: (e) => {
        state[field] = e.target.value;
        save();
      },
    });
    input.value = state[field] || "";
    return h("label", { class: "field" }, label, input);
  }

  function recall(state, active) {
    const deck = window.A1_VOCAB;
    const cards = getState().cards;
    const byId = new Map(deck.map(w => [w.id, w]));
    state.queue ??= [];
    state.missed ??= [];
    state.sentences ??= [];
    const card = h("div");
    card.refresh = () => {
      if (active() && !card.querySelector("button") && state.queue.length===0) show();
      for (const button of card.querySelectorAll("button")) button.disabled = !active();
    };
    function next() {
      if (!active()) return;
      state.queue.shift();
      show();
      save();
    }
    function show() {
      // A saved queue may predate the scheduler or another review in this tab.
      let left = vocab.summary().newLeft;
      state.queue = state.queue.filter(id => byId.has(id) &&
        (cards[id] ? cards[id].due <= dayNumber() : left-- > 0));
      if (!state.queue.length && active()) {
        state.queue = vocab.schedule(deck, 20).map(w => w.id);
      }
      const word = byId.get(state.queue[0]);
      if (!word) {
        if (!active()) {
          add(clear(card), small("Resume the timer to continue recall."));
          return;
        }
        // Keep practising without pulling scheduled cards forward or going over the cap.
        if (!state.sentences.length) {
          const known = deck.filter(w => cards[w.id]);
          state.sentences = shuffle(known).sort((a,b) =>
            (cards[a.id].lastSentence ?? -1) - (cards[b.id].lastSentence ?? -1) ||
            cards[a.id].due - cards[b.id].due).map(w => w.id);
        }
        const extra = byId.get(state.sentences[0]);
        if (!extra) {
          add(clear(card), panel("New words are paused and there are no familiar words yet.",
            small("Practise introducing yourself aloud, or change the new-word limit in Wortschatz.")));
          return;
        }
        const example = h("div", {hidden:true, class:"stack"}, h("p", null, extra.ex),
          window.A1.speakButton(extra.ex), btn("Next sentence", () => {
            if (!active()) return;
            cards[extra.id].lastSentence = dayNumber();
            state.sentences.shift();
            next();
          }));
        add(clear(card), panel(h("span", {class:"label"}, "Extra sentence practice"),
          small("All available cards reviewed. This practice leaves review dates unchanged."),
          h("h2", null, vocab.germanFull(extra)), h("p", null, extra.en),
          small("Say a sentence using this word, then compare."),
          btn("Show example", e => { e.currentTarget.hidden = true; example.hidden = false; }), example));
        return;
      }
      const answer = h(
        "div",
        { hidden: true, class: "stack" },
        h("h2", null, vocab.germanFull(word)),
        word.pl ? "Plural · die " + word.pl : null,
        h("p", null, word.ex),
        window.A1.speakButton(word.ex),
        h(
          "div",
          { class: "row" },
          btn("Again", () => rate("again"), "ghost"),
          btn("Recalled", () => rate("good")),
        ),
      );
      function rate(grade) {
        if (!active()) return;
        vocab.grade(word, grade);
        if (grade === "again") {
          if (!state.missed.includes(word.id)) state.missed.push(word.id);
          // The current card is removed by next(). Leave three intervening cards.
          const waiting = new Set(state.queue);
          if (state.queue.length < 4) {
            const remaining = deck.filter(w => !waiting.has(w.id));
            const reserved = state.queue.filter(id => !cards[id]).length;
            const available = vocab.summary().newLeft - reserved;
            let fresh = 0;
            state.queue.push(...vocab.schedule(remaining, 20)
              .filter(w => cards[w.id] || ++fresh <= available).map(w => w.id));
          }
          state.queue.splice(4, 0, word.id);
        }
        next();
      }
      add(
        clear(card),
        panel(
          h("span", { class: "label" }, "English → German"),
          h("h2", null, word.en),
          small("Say the word with its article. Use it in a sentence."),
          btn("Show German", (e) => {
            if (!active() || !vocab.introduce(word)) return;
            e.currentTarget.hidden = true;
            answer.hidden = false;
          }),
          answer,
        ),
        state.missed.length
          ? h(
              "details",
              null,
              h("summary", null, "Difficult words · " + state.missed.length),
              state.missed.map((id) => h("p", null, vocab.germanFull(deck.find((w) => w.id === id)))),
            )
          : null,
      );
    }
    show();
    return card;
  }

  // Keep the same prompts across pauses. Reserved exam content is never part of these pools.
  function draw(state, key, pool) {
    const s = getState();
    const seen = (s.exposed ??= {});
    const rank = (x) => (!seen[x.id] && s.seen[x.id] === undefined ? 0 : s.seen[x.id] === 0 ? 1 : 2);
    const saved = pool.find(x => x.id === state[key]);
    if (saved) return saved;
    const rotating = /^(clip|text)/.test(key);
    const item = rotating ? window.A1.rotation.pick(pool)[0] : shuffle(pool).sort((a, b) => rank(a) - rank(b))[0];
    if (rotating) window.A1.rotation.show(item);
    state[key] = item.id;
    seen[item.id] = true;
    return item;
  }

  function activity(state, skill, item, teil, render, afterAnswer) {
    const draft = (state[item.id] ??= {});
    const title = blocks.find((b) => b.key === skill).name + " Teil " + teil;
    const task = render({
      exam: false,
      draft,
      onAnswer(ok, points = Number(ok), max = 1) {
        // Reopening a draft or revising it shouldn't count as another first attempt.
        if (draft.logged) return;
        draft.count = (draft.count || 0) + 1;
        draft.points = (draft.points || 0) + points;
        const s = getState();
        const stats = ((s.practice ??= {})[title] ??= { points: 0, max: 0, attempts: 0 });
        stats.attempts++;
        stats.points += points;
        stats.max += max;
        if (skill === "schreiben" || draft.count === task.max) {
          draft.logged = true;
          s.seen[item.id] = Number(skill === "schreiben" ? ok : draft.points === task.max);
          (s.firstScores ??= {})[item.id] ??= { points: draft.points, max: task.max, mode: "Practice", at: Date.now() };
        }
        window.A1.recordSkill(skill, ok);
        if (draft.logged) afterAnswer?.();
      },
    });
    return panel(h("span", { class: "label" }, title), task.el);
  }

  function listen(state, running) {
    return continuous(state, running, "hoeren", "clip",
      "Optional notes · Who, when and where? Compare the first suggestion with the final decision.");
  }

  function read(state, running) {
    return continuous(state, running, "lesen", "text",
      "Optional notes · Copy a phrase that proves your answer, such as a time restriction.");
  }

  function continuous(state, running, skill, prefix, prompt) {
    const parts = [1, 2, 3];
    const pool = (teil) => window.A1_EXAM_HL[skill + teil];
    const feed = h("div", { class: "stack-lg" });
    const remaining = small("");
    const root = h("div", { class: "stack" }, remaining,
      small("Answer all questions in each set to get more until time runs out. You can scroll back to review answers."),
      notes(state, prompt), feed);
    // Keep the original three assignments and drafts intact for existing study days.
    const extra = (state.rounds ??= []);
    const used = new Set();
    let complete;
    function append(round, number) {
      const available = (teil) => pool(teil).filter((item) => !used.has(item.id));
      if (!parts.some((teil) => available(teil).length)) used.clear();
      const ids = [];
      const tasks = [];
      for (const teil of parts) {
        const choices = available(teil);
        if (!choices.length) continue;
        const item = draw(round, prefix + teil, choices);
        ids.push(item.id);
        used.add(item.id);
        let text = window.A1.rotation.prepare(item, round);
        if (skill === "lesen" && teil === 1) {
          round.order ??= shuffle(item.statements.map((_, i) => i));
          text = { ...item, statements: round.order.map((i) => item.statements[i]) };
        }
        tasks.push(activity(round, skill, item, teil, (o) => items[skill](text, teil, o), refresh));
      }
      remaining.textContent = window.A1.rotation.summary(skill) + " in practice";
      complete = () => ids.every((id) => round[id]?.logged);
      add(feed, h("section", { class: "daily-set stack", "aria-label": "Set " + number },
        h("h2", null, "Set " + number), tasks));
    }
    function refresh() {
      if (!running()) {
        tts.stop();
        for (const button of feed.querySelectorAll(".choices button:enabled, .rf button:enabled")) {
          button.disabled = true;
          button.dataset.paused = "";
        }
        return;
      }
      for (const button of feed.querySelectorAll("[data-paused]")) {
        button.disabled = false;
        delete button.dataset.paused;
      }
      if (complete()) {
        const round = {};
        extra.push(round);
        append(round, extra.length + 1);
        save();
      }
    }
    append(state, 1);
    extra.forEach((round, i) => append(round, i + 2));
    root.refresh = refresh;
    return root;
  }

  function write(state) {
    const bank = window.A1_EXAM_SS;
    const formDay = dayNumber() % 2 === 0;
    const message = draw(state, "letter", bank.schreiben2);
    const tasks = [];
    if (formDay) {
      const form = draw(state, "form", bank.schreiben1);
      tasks.push(activity(state, "schreiben", form, 1, (o) => items.form(form, o)));
    }
    return [
      small(
        formDay
          ? "Complete five fields, then write a short note."
          : "Write from scratch. Give each point its own sentence, then check your greeting and closing.",
      ),
      tasks,
      activity(state, "schreiben", message, 2, (o) => items.message(message, o)),
    ];
  }

  function speak(state) {
    const bank = window.A1_EXAM_SS;
    const formal = dayNumber() % 2 === 0;
    const themes = bank.sprechen2.filter((t) => Boolean(t.formal) === formal);
    state.theme ??= pick(themes).thema;
    const theme = themes.find((t) => t.thema === state.theme);
    state.words ??= sample(theme.cards, 2).map((c) => c.word);
    const [mine, partner] = state.words.map((w) => theme.cards.find((c) => c.word === w));
    const cards = bank.sprechen3.filter((c) => formal || c.alt);
    state.cards ??= sample(cards, 2).map((c) => c.id);
    const [request, other] = state.cards.map((id) => cards.find((c) => c.id === id));
    state.spell ??= pick(["Kreuzberg", "Grünewald", "Friedrichstraße", "Wedding", "Zürich", "Müller", "Schöneberg"]);
    state.number ??= pick(["Postleitzahl", "Hausnummer", "Telefonnummer"]);
    const register = formal ? "Sie" : "du";
    const hear = (label, text) =>
      btn(
        label,
        async (e) => {
          const b = e.currentTarget;
          b.disabled = true;
          const ok = await tts.speak(text, { voice: "m" });
          b.disabled = false;
          b.textContent = ok ? label : "Audio failed · retry";
        },
        "ghost",
      );
    const incoming = formal ? other.request : other.alt;
    const number = {
      Telefonnummer: "Meine Telefonnummer ist null eins zwei drei vier fünf sechs sieben acht neun.",
      Hausnummer: "Meine Hausnummer ist zwölf.",
      Postleitzahl: "Meine Postleitzahl ist eins null eins eins fünf.",
    }[state.number];
    const turns = [
      ["1a · Introduce yourself · " + bank.sprechen1.keywords.join(", "), 1, bank.sprechen1.sample],
      ["1b · Spell " + state.spell, 1, Array.from(state.spell, c => c === "ß" ? "ß" : c.toUpperCase()).join("-")],
      ["1c · Say a fictional " + state.number, 1, number],
      ["2a · Ask about " + theme.thema + " using „" + mine.word + "“ (" + register + ")", 2, mine.q],
      ["2b · Answer your partner · " + partner.q, 1, partner.a],
      ["3a · Make a polite request · " + request.label + " (" + register + ")", 2, formal ? request.request : request.alt],
      ["3b · React to your partner · " + incoming, 1, formal ? other.response : other.altResponse || other.response],
    ];
    const heading = i => h("b", null, turns[i][0] + " · " + turns[i][1] + (turns[i][1] === 1 ? " point" : " points"));
    return [
      small("Record your seven turns in order. Use " + register + " with your partner. Read the partner lines silently or play them before recording. Only say your own lines."),
      window.A1.coach.practice(turns.map(([label, max]) => [label, max]), {
        examples: turns.map(([label, , sample]) => label + "\n" + sample),
        spell: state.spell,
      }),
      panel(
        h("h2", null, "1 · Sich vorstellen"),
        heading(0), heading(1), heading(2),
        h("p", {lang:"de"}, "Wie ist Ihre " + state.number + "?"),
        small("Use invented details. Say each letter and each digit aloud."),
      ),
      panel(
        h("h2", null, "2 · " + theme.thema),
        heading(3),
        h("p", null, "Ask one question that fits the topic. Stop there. Your partner will ask you a different question."),
        heading(4),
        hear("Hear question", partner.q),
        h("p", null, "Give a short answer to the German question above. Your partner has a different card."),
      ),
      panel(
        h("h2", null, "3 · Eine Bitte"),
        heading(5),
        h("div", { class: "emoji-card", role: "img", "aria-label": request.label }, request.icon),
        h("p", null, "Ask your partner for what you see or ask them to do something with it."),
        heading(6),
        hear("Hear request", incoming),
        h("p", null, "Switch roles. Respond to this new request. You can agree, politely refuse or ask for clarification."),
      ),
      h("details", { class: "panel stack-sm" },
        h("summary", null, "Compare after speaking"),
        turns.map(([label, , sample]) => h("div", null, small(label), h("p", {lang:"de"}, sample))),
      ),
      window.A1.practice.followUp(),
      notes(state, "One correction from your recording or partner"),
    ];
  }

  route("daily", session);
  window.A1.daily = { dashboard };
})();
