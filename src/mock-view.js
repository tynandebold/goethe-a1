/* Probeprüfung: a full mock exam in the real order and format, scored like Goethe (raw 15 per part, scaled to 100, pass at 60). */
(function () {
  const { h, add, clear, sample, shuffle, pick, getState, save, markTask, route, tts, items } = window.A1;

  const SECTIONS = [
    { key: "hoeren", name: "Hören", minutes: 20 },
    { key: "lesen", name: "Lesen", minutes: 25 },
    { key: "schreiben", name: "Schreiben", minutes: 20 },
    { key: "sprechen", name: "Sprechen", minutes: 15 },
  ];

  function grade(total) {
    if (total >= 90) return "sehr gut";

    if (total >= 80) return "gut";

    if (total >= 70) return "befriedigend";

    if (total >= 60) return "ausreichend";

    return "nicht bestanden";
  }

  function scaled(raw) {
    return Math.round((raw * 100) / 60);
  }

  function lastMock() {
    const mocks = getState().mocks;

    return mocks.length ? mocks[mocks.length - 1] : null;
  }

  function timer(minutes) {
    const el = h("span", { class: "timer" });
    const end = Date.now() + minutes * 60000;

    const tick = () => {
      const left = Math.round((end - Date.now()) / 1000);
      const abs = Math.abs(left);
      const text = `${Math.floor(abs / 60)}:${String(abs % 60).padStart(2, "0")}`;

      el.textContent = left >= 0 ? text : `+${text} over time`;
      el.classList.toggle("over", left < 0);
    };

    tick();

    const id = setInterval(tick, 1000);

    window.A1.onLeave(() => clearInterval(id));

    return { el, stop: () => clearInterval(id) };
  }

  function buildExam() {
    const hl = window.A1_EXAM_HL;
    const ss = window.A1_EXAM_SS;
    const threes = hl.lesen1.filter((t) => t.statements.length === 3);
    const twos = hl.lesen1.filter((t) => t.statements.length === 2);

    return {
      hoeren: [
        ...sample(hl.hoeren1, 6).map((it) => ({ teil: 1, it })),
        ...sample(hl.hoeren2, 4).map((it) => ({ teil: 2, it })),
        ...sample(hl.hoeren3, 5).map((it) => ({ teil: 3, it })),
      ],
      lesen: [{ teil: 1, it: pick(threes) }, { teil: 1, it: pick(twos) }, ...sample(hl.lesen2, 5).map((it) => ({ teil: 2, it })), ...sample(hl.lesen3, 5).map((it) => ({ teil: 3, it }))],
      schreiben: { form: pick(ss.schreiben1), message: pick(ss.schreiben2) },
      sprechen: { themes: sample(ss.sprechen2, 2), cards: sample(ss.sprechen3, 4) },
    };
  }

  function start(main) {
    const exam = buildExam();
    const result = { at: Date.now() };

    runSection(main, 0, exam, result);
  }

  function shell(main, section, index, content, onSubmit, submitLabel) {
    const t = timer(section.minutes);
    const submit = h(
      "button",
      {
        class: "primary",
        onclick: () => {
          tts.stop();

          if (onSubmit() === false) return;

          t.stop();
        },
      },
      submitLabel || `Finish ${section.name}`
    );

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "panel row-between" },
          h("div", { class: "stack-sm" }, h("span", { class: "label" }, `Probeprüfung · part ${index + 1} of 4`), h("b", null, section.name)),
          t.el
        ),
        content,
        h("div", { class: "row" }, submit)
      )
    );
  }

  function teilHeading(text, sub) {
    return h("div", { class: "rule-title stack-sm" }, h("h2", null, text), sub ? h("span", { class: "muted small" }, sub) : null);
  }

  function runSection(main, index, exam, result) {
    if (index >= SECTIONS.length) {
      finish(main, result);

      return;
    }

    const section = SECTIONS[index];
    const next = () => runSection(main, index + 1, exam, result);

    if (section.key === "hoeren" || section.key === "lesen") {
      const rendered = exam[section.key].map((x) => ({ teil: x.teil, r: section.key === "hoeren" ? items.hoeren(x.it, x.teil, { exam: true }) : items.lesen(x.it, x.teil, { exam: true }) }));
      const subs = section.key === "hoeren"
        ? { 1: "Conversations. You hear each one twice.", 2: "Announcements. You hear each one once.", 3: "Phone messages. You hear each one twice." }
        : { 1: "Two short texts. Richtig oder Falsch?", 2: "Which ad fits, a or b?", 3: "Signs. Richtig oder Falsch?" };
      const content = h("div", { class: "stack-lg" });
      let lastTeil = 0;

      rendered.forEach(({ teil, r }, i) => {
        if (teil !== lastTeil) {
          add(content, teilHeading(`Teil ${teil}`, subs[teil]));
          lastTeil = teil;
        }

        add(content, h("div", { class: "panel stack-sm" }, h("span", { class: "label" }, `Aufgabe ${i + 1}`), r.el));
      });

      shell(main, section, index, content, () => {
        const raw = rendered.reduce((s, x) => s + x.r.score(), 0);

        result[section.key] = raw;
        rendered.forEach((x) => x.r.reveal());
        reviewScreen(main, section, raw, content, next);
      });

      return;
    }

    if (section.key === "schreiben") {
      const f = items.form(exam.schreiben.form, { exam: true });
      const m = items.message(exam.schreiben.message, { exam: true });
      const content = h("div", { class: "stack-lg" }, teilHeading("Teil 1", "Fill in the form. 5 points."), h("div", { class: "panel" }, f.el), teilHeading("Teil 2", "Write about 30 words. 10 points."), h("div", { class: "panel" }, m.el));

      shell(main, section, index, content, () => {
        f.reveal();
        m.reveal();

        const done = h("button", { class: "primary" }, "Save score & continue to Sprechen");
        const warn = h("span", { class: "muted small" });

        done.addEventListener("click", () => {
          if (!m.complete()) {
            warn.textContent = "Score all four rows of your message first (scroll up).";

            return;
          }

          result.schreiben = f.score() + m.score();
          next();
        });
        add(clear(main), 
          h(
            "div",
            { class: "stack-lg" },
            h("div", { class: "panel stack-sm" }, h("span", { class: "label" }, "Schreiben · review"), h("p", null, `Form: ${f.score()}/5. Now score your message honestly with the examiner's criteria below.`)),
            content,
            h("div", { class: "row" }, done, warn)
          )
        );
      }, "Hand in Schreiben");

      return;
    }

    runSprechen(main, section, index, exam, result, next);
  }

  function reviewScreen(main, section, raw, content, next) {
    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("div", { class: "panel row-between" }, h("div", { class: "stack-sm" }, h("span", { class: "label" }, `${section.name} · result`), h("div", { class: "readout" }, `${raw}/15`, h("small", null, ` = ${scaled(raw)} of 25 points`))), h("button", { class: "primary", onclick: next }, "Continue →")),
        h("p", { class: "muted" }, "Your answers are marked below. Open the transcripts to see what you missed."),
        content,
        h("div", { class: "row" }, h("button", { class: "primary", onclick: next }, "Continue →"))
      )
    );
    window.scrollTo(0, 0);
  }

  // Sprechen is self-rated: Teil 1 (3), Teil 2 four actions x 1.5 (6), Teil 3 four actions x 1.5 (6).
  function runSprechen(main, section, index, exam, result, next) {
    const ratings = [];
    const profile = getState().profile;
    const intro = window.A1.practice.introText(profile);
    const [t1, t2] = exam.sprechen.themes;
    const [c1, c2, c3, c4] = exam.sprechen.cards;
    const [w1, w2] = [shuffle(t1.cards), shuffle(t2.cards)];

    const rateRow = (max, onRate) => {
      const opts = [["Fluent and clear", max], ["With mistakes, understandable", max / 2], ["Could not", 0]];
      const btns = opts.map(([label, v]) => h("button", { class: "ghost", onclick: () => { btns.forEach((b) => b.classList.remove("selected")); btns[opts.findIndex((o) => o[1] === v)].classList.add("selected"); onRate(v); } }, label));

      return h("div", { class: "row" }, btns);
    };

    const task = (label, body, max, sampleText) => {
      const idx = ratings.length;
      const reveal = h("div");

      ratings.push(null);

      return h(
        "div",
        { class: "panel stack" },
        h("span", { class: "label" }, label),
        body,
        h("div", { class: "row" }, h("button", { class: "ghost", onclick: (e) => { e.currentTarget.disabled = true; add(reveal, h("div", { class: "feedback small" }, sampleText)); } }, "Show sample")),
        reveal,
        h("span", { class: "label" }, `Rate yourself (${max} points)`),
        rateRow(max, (v) => (ratings[idx] = v))
      );
    };

    const ask = (text) => h("button", { class: "primary", onclick: () => tts.speak(text, { voice: "m" }) }, "▶ Hear partner");

    const content = h(
      "div",
      { class: "stack-lg" },
      h("p", { class: "muted" }, "Speak every answer out loud before you show the sample. Rate yourself honestly: in the real exam an examiner does this."),
      teilHeading("Teil 1", "Introduce yourself, spell your name, say your phone number."),
      task("Sich vorstellen: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby. Then spell your family name and say your phone number.", h("div", { class: "row" }, (window.A1_EXAM_SS.sprechen1.keywords || []).map((k) => h("span", { class: "chip" }, k))), 3, intro || window.A1_EXAM_SS.sprechen1.sample),
      teilHeading("Teil 2", `Themen: ${t1.thema}, then ${t2.thema}.`),
      task(`Ask a question · Thema ${t1.thema}`, h("div", { class: "topic-card", style: { alignSelf: "flex-start" } }, h("span", { class: "label" }, t1.thema), h("div", { class: "w" }, w1[0].word)), 1.5, w1[0].q),
      task("Answer your partner", h("div", { class: "row" }, ask(w1[1].q)), 1.5, `${w1[1].q} · ${w1[1].a}`),
      task(`Ask a question · Thema ${t2.thema}`, h("div", { class: "topic-card", style: { alignSelf: "flex-start" } }, h("span", { class: "label" }, t2.thema), h("div", { class: "w" }, w2[0].word)), 1.5, w2[0].q),
      task("Answer your partner", h("div", { class: "row" }, ask(w2[1].q)), 1.5, `${w2[1].q} · ${w2[1].a}`),
      teilHeading("Teil 3", "Make a request with the picture card, then react to your partner."),
      task("Make a request", h("div", { class: "emoji-card" }, c1.icon), 1.5, c1.request),
      task("React to your partner", h("div", { class: "row" }, ask(c2.request), h("div", { class: "emoji-card", style: { width: "72px", height: "72px", fontSize: "36px" } }, c2.icon)), 1.5, c2.response),
      task("Make a request", h("div", { class: "emoji-card" }, c3.icon), 1.5, c3.request),
      task("React to your partner", h("div", { class: "row" }, ask(c4.request), h("div", { class: "emoji-card", style: { width: "72px", height: "72px", fontSize: "36px" } }, c4.icon)), 1.5, c4.response)
    );

    const warn = h("span", { class: "muted small" });

    shell(
      main,
      section,
      index,
      h("div", { class: "stack" }, content, warn),
      () => {
        if (ratings.includes(null)) {
          warn.textContent = `Rate all ${ratings.length} tasks first (${ratings.filter((r) => r === null).length} left).`;

          return false;
        }

        result.sprechen = ratings.reduce((a, b) => a + b, 0);
        next();
      },
      "Finish Sprechen"
    );
  }

  function finish(main, result) {
    const total = scaled(result.hoeren + result.lesen + result.schreiben + result.sprechen);
    const written = scaled(result.hoeren + result.lesen + result.schreiben);
    const entry = Object.assign({}, result, { total, written });
    const passed = total >= 60;

    getState().mocks.push(entry);
    save();
    markTask("mock");

    const rows = SECTIONS.map((s) => {
      const raw = result[s.key];

      return h("tr", null, h("td", null, s.name), h("td", { class: "mono" }, `${raw}/15`), h("td", { class: "mono" }, `${scaled(raw)}/25`));
    });

    const weakest = SECTIONS.slice().sort((a, b) => result[a.key] - result[b.key])[0];

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "Probeprüfung · Ergebnis"),
          h("div", { class: "readout", style: { fontSize: "56px" } }, String(total), h("small", null, " / 100")),
          h("div", { class: "meter signal" }, h("i", { style: { width: `${total}%` } }), h("span", { class: "mark", style: { left: "60%" } })),
          h("div", null, h("span", { class: `chip ${passed ? "ok" : "bad"}` }, passed ? `bestanden · ${grade(total)}` : "nicht bestanden"), h("span", { class: "muted small" }, "  Pass mark: 60")),
          h("div", { class: "scroll-x" }, h("table", { class: "data" }, h("tr", null, h("th", null, "Part"), h("th", null, "Raw"), h("th", null, "Points")), rows, h("tr", null, h("td", null, h("b", null, "Total")), h("td", null, ""), h("td", { class: "mono" }, h("b", null, `${total}/100`))))),
          h("p", null, passed ? `You are on track. Keep the daily routine and focus on ${weakest.name}, your lowest part.` : `Focus on ${weakest.name} first: it is your lowest part. Small gains in every part add up, since there is no minimum per part.`)
        ),
        h("div", { class: "row" }, h("a", { class: "btn primary", href: `#${weakest.key}` }, `Practice ${weakest.name}`), h("a", { class: "btn", href: "#heute" }, "Back to Heute"))
      )
    );
    window.scrollTo(0, 0);
  }

  function renderIntro(main) {
    const mocks = getState().mocks;

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "section-head" },
          h("span", { class: "label" }, "Probeprüfung · about 80 minutes"),
          h("h1", null, "Full mock exam"),
          h("p", { class: "muted" }, "All four parts in the real order with the real task counts, timers and play limits. Hören and Lesen are marked automatically. You score Schreiben Teil 2 and Sprechen yourself using the examiner's criteria. A fresh mix of tasks every time.")
        ),
        h(
          "div",
          { class: "scroll-x" },
          h(
            "table",
            { class: "data" },
            h("tr", null, h("th", null, "Part"), h("th", null, "Tasks"), h("th", null, "Time"), h("th", null, "Raw points")),
            h("tr", null, h("td", null, "Hören"), h("td", null, "6 + 4 + 5"), h("td", { class: "mono" }, "~20 min"), h("td", { class: "mono" }, "15")),
            h("tr", null, h("td", null, "Lesen"), h("td", null, "5 + 5 + 5"), h("td", { class: "mono" }, "25 min"), h("td", { class: "mono" }, "15")),
            h("tr", null, h("td", null, "Schreiben"), h("td", null, "form + message"), h("td", { class: "mono" }, "20 min"), h("td", { class: "mono" }, "5 + 10")),
            h("tr", null, h("td", null, "Sprechen"), h("td", null, "3 parts"), h("td", { class: "mono" }, "~15 min"), h("td", { class: "mono" }, "3 + 6 + 6"))
          )
        ),
        h("p", { class: "small muted" }, "Raw points × 1.66 gives the official score out of 100. You pass with 60, and there is no minimum per part."),
        h("div", { class: "row" }, h("button", { class: "primary", onclick: () => start(main) }, "Start mock exam")),
        mocks.length
          ? h(
              "div",
              { class: "stack" },
              h("h2", null, "Your results"),
              h(
                "div",
                { class: "scroll-x" },
                h(
                  "table",
                  { class: "data" },
                  h("tr", null, h("th", null, "Date"), h("th", null, "Hören"), h("th", null, "Lesen"), h("th", null, "Schreiben"), h("th", null, "Sprechen"), h("th", null, "Total")),
                  mocks
                    .slice()
                    .reverse()
                    .map((m) => h("tr", null, h("td", { class: "mono" }, new Date(m.at).toLocaleDateString("de-DE")), ["hoeren", "lesen", "schreiben", "sprechen"].map((k) => h("td", { class: "mono" }, `${m[k]}/15`)), h("td", { class: "mono" }, h("b", { style: { color: m.total >= 60 ? "var(--ok)" : "var(--bad)" } }, String(m.total)))))
                )
              )
            )
          : null
      )
    );
  }

  window.A1.mock = { lastMock, scaled, grade };
  route("probe", renderIntro);
})();
