/* Exam task renderers shared by practice mode (instant feedback) and the mock exam (feedback at the end).
   Every renderer returns { el, max, score(), reveal() }. */
(function () {
  const { h, add, clear, matches, wordCount, tts, speakButton } = window.A1;

  const KEYS = "abc";

  // A single question: options a/b/c (vertical) or Richtig/Falsch (inline).
  function question({ prompt, options, correct, kind, exam, onAnswer }) {
    const isRF = kind === "rf";
    const labels = isRF ? ["Richtig", "Falsch"] : options;
    const correctIdx = isRF ? (correct ? 0 : 1) : correct;
    const feedback = h("div");
    let picked = null;
    let locked = false;

    const buttons = labels.map((text, idx) =>
      h(
        "button",
        {
          class: isRF ? "ghost" : "choice",
          onclick: () => {
            if (locked) return;

            picked = idx;
            buttons.forEach((b, j) => b.classList.toggle("selected", j === idx));

            if (!exam) {
              reveal();

              if (onAnswer) onAnswer(idx === correctIdx);
            }
          },
        },
        isRF ? null : h("span", { class: "key" }, KEYS[idx]),
        text
      )
    );

    function reveal() {
      locked = true;
      buttons.forEach((b, j) => {
        b.disabled = true;
        b.classList.remove("selected");

        if (j === correctIdx) b.classList.add("correct");

        if (j === picked && j !== correctIdx) b.classList.add("wrong");
      });

      if (picked === null) add(feedback, h("div", { class: "feedback bad" }, "No answer given."));
    }

    const el = h(
      "div",
      { class: "stack-sm" },
      prompt ? h("div", { style: { fontSize: "18px", fontWeight: "600" } }, prompt) : null,
      h("div", { class: isRF ? "rf" : "choices" }, buttons),
      feedback
    );

    return { el, max: 1, score: () => (picked === correctIdx ? 1 : 0), reveal, answered: () => picked !== null };
  }

  // Audio player that enforces the exam's play count.
  function player(lines, { plays, exam }) {
    let count = 0;
    let playing = false;
    let unlocked = false;
    const status = h("span", { class: "label" }, exam ? `Plays ${plays}× automatically` : `Exam plays it ${plays}×`);
    const btn = h("button", { class: "primary", type: "button" }, "▶ Play audio");
    const replay = h("button", { class: "ghost", type: "button", hidden: true }, "▶ Replay");
    const slow = h("button", { class: "ghost", type: "button", hidden: true }, "▶ Slower");

    async function playOnce(rate) {
      playing = true;
      btn.disabled = true;

      await tts.speakLines(lines, { rate });
      playing = false;
    }

    btn.addEventListener("click", async () => {
      if (playing) return;

      if (exam) {
        for (let i = 0; i < plays; i++) {
          count += 1;
          status.textContent = `Playing ${count} of ${plays}`;
          await playOnce();

          if (i < plays - 1) await new Promise((r) => setTimeout(r, 2500));
        }

        status.textContent = "Audio finished";

        return;
      }

      count += 1;
      await playOnce();
      status.textContent = `Played ${count}× (exam: ${plays}×)`;
      btn.disabled = !unlocked && count >= plays;

      if (btn.disabled) btn.textContent = "Exam limit reached";
    });

    replay.addEventListener("click", () => playOnce());
    slow.addEventListener("click", () => playOnce(0.65));

    const el = h("div", { class: "row" }, btn, replay, slow, status);

    function unlock() {
      unlocked = true;
      replay.hidden = false;
      slow.hidden = false;
    }

    return { el, unlock };
  }

  function transcript(lines, en) {
    return h(
      "details",
      { class: "transcript" },
      h("summary", null, "Transcript & translation"),
      h(
        "div",
        { class: "stack-sm", style: { marginTop: "10px" } },
        lines.map((l) => h("div", null, lines.length > 1 ? h("span", { class: "who" }, l.voice === "m" ? "M" : "F") : null, l.text)),
        en ? h("div", { class: "muted small" }, en) : null
      )
    );
  }

  function practiceFooter(el, lines, en, extra) {
    add(el, h("div", { class: "stack-sm" }, extra || null, lines ? transcript(lines, en) : en ? h("div", { class: "muted small" }, en) : null));
  }

  // ---------- Hören ----------
  function hoeren(item, teil, opts) {
    const exam = opts.exam;
    const plays = teil === 2 ? 1 : 2;
    let lines;

    if (teil === 1) {
      lines = item.script.map((l) => ({ text: l.text, voice: l.s }));
    } else if (teil === 2) {
      lines = [{ text: item.script, voice: "f" }];
    } else {
      lines = [{ text: item.script, voice: item.s || "f" }];
    }

    const p = player(lines, { plays, exam });
    const after = h("div");
    const q =
      teil === 2
        ? question({ prompt: item.statement, correct: item.answer, kind: "rf", exam, onAnswer: done })
        : question({ prompt: item.intro, options: item.options, correct: item.answer, exam, onAnswer: done });

    function done(ok) {
      p.unlock();
      practiceFooter(after, lines, item.en);

      if (opts.onAnswer) opts.onAnswer(ok);
    }

    const el = h("div", { class: "stack" }, teil === 2 && item.place ? h("span", { class: "label" }, `Ort: ${item.place}`) : null, p.el, q.el, after);

    return {
      el,
      max: 1,
      score: q.score,
      reveal: () => {
        q.reveal();
        p.unlock();
        practiceFooter(after, lines, item.en);
      },
    };
  }

  // ---------- Lesen ----------
  function lesen(item, teil, opts) {
    const exam = opts.exam;
    const after = h("div");
    let qs;
    let body;
    let answeredCount = 0;

    const onEach = (ok) => {
      answeredCount += 1;

      if (opts.onAnswer) opts.onAnswer(ok);

      if (answeredCount === qs.length) practiceFooter(after, null, item.en);
    };

    if (teil === 1) {
      qs = item.statements.map((st) => question({ prompt: st.s, correct: st.answer, kind: "rf", exam, onAnswer: onEach }));
      body = [h("span", { class: "label" }, item.kind || "Text"), h("div", { class: "doc" }, item.text), h("div", { class: "stack" }, qs.map((q) => q.el))];
    } else if (teil === 2) {
      const pickAd = question({ prompt: null, options: ["Anzeige a", "Anzeige b"], correct: item.answer === "a" ? 0 : 1, exam, onAnswer: onEach });

      qs = [pickAd];
      body = [
        h("div", { style: { fontSize: "18px", fontWeight: "600" } }, item.situation),
        h("div", { class: "ads" }, ["a", "b"].map((k) => h("div", { class: "ad" }, h("span", { class: "label" }, k), h("div", { class: "ad-title" }, item[k].title), h("div", null, item[k].text)))),
        pickAd.el,
      ];
    } else {
      const q = question({ prompt: item.statement, correct: item.answer, kind: "rf", exam, onAnswer: onEach });

      qs = [q];
      body = [h("span", { class: "label" }, item.where), h("div", { class: "sign" }, item.sign), q.el];
    }

    const el = h("div", { class: "stack" }, body, after);

    return {
      el,
      max: qs.length,
      score: () => qs.reduce((sum, q) => sum + q.score(), 0),
      reveal: () => {
        qs.forEach((q) => q.reveal());
        practiceFooter(after, null, item.en);
      },
    };
  }

  // ---------- Schreiben Teil 1: form ----------
  function form(item, opts) {
    const rows = [];
    const after = h("div");
    let checked = false;

    const fieldEls = item.fields.map((f, idx) => {
      if (f.given !== undefined) {
        return h("div", { class: "list-row" }, h("div", null, h("div", { class: "label" }, f.label), h("div", { class: "mono" }, f.given)), h("span", { class: "chip" }, "given"));
      }

      const status = h("span", { class: "mono small" });
      let control;
      let value = () => "";

      if (f.choices) {
        let chosen = null;
        const btns = f.choices.map((c) =>
          h(
            "button",
            {
              class: "ghost",
              type: "button",
              onclick: () => {
                if (checked) return;

                chosen = c;
                btns.forEach((b) => b.classList.toggle("selected", b.textContent === c));
              },
            },
            c
          )
        );

        control = h("div", { class: "row" }, btns);
        value = () => chosen || "";
      } else {
        control = h("input", { id: `${item.id}-f${idx}`, type: "text", autocomplete: "off", spellcheck: "false" });
        value = () => control.value;
      }

      rows.push({ f, value, control, status });

      return h("div", { class: "stack-sm", style: { padding: "12px 0", borderBottom: "1px solid var(--rule)" } }, h("div", { class: "row-between" }, h("span", { class: "label" }, f.label), status), control);
    });

    function reveal() {
      checked = true;
      rows.forEach((r) => {
        const ok = matches(r.value(), r.f.answer);

        r.status.textContent = ok ? "✓ richtig" : `✗ ${r.f.answer[0]}`;
        r.status.style.color = ok ? "var(--ok)" : "var(--bad)";

        if (r.control.tagName === "INPUT") {
          r.control.classList.add(ok ? "ok" : "bad");
          r.control.readOnly = true;
        }
      });
      add(clear(after), h("div", { class: "muted small" }, item.en));
    }

    const score = () => rows.reduce((sum, r) => sum + (matches(r.value(), r.f.answer) ? 1 : 0), 0);
    const checkBtn = opts.exam
      ? null
      : h(
          "button",
          {
            class: "primary",
            onclick: () => {
              if (checked) return;

              reveal();
              checkBtn.disabled = true;

              if (opts.onAnswer) opts.onAnswer(score() >= 4, score(), 5);
            },
          },
          "Check form"
        );

    const el = h(
      "div",
      { class: "stack" },
      h("h3", null, item.title),
      h("div", { class: "doc" }, item.situation),
      h("div", { class: "panel" }, h("div", { class: "panel-head" }, h("span", { class: "label" }, "Formular"), h("span", { class: "label" }, "5 gaps")), fieldEls),
      checkBtn ? h("div", { class: "row" }, checkBtn) : null,
      after
    );

    return { el, max: 5, score, reveal };
  }

  // ---------- Schreiben Teil 2: short message, self-scored with the official criteria ----------
  function message(item, opts) {
    const area = h("textarea", { id: `${item.id}-text`, spellcheck: "false", placeholder: item.formal ? "Sehr geehrte Frau ... / Sehr geehrter Herr ..." : "Liebe ... / Lieber ... / Hallo ..." });
    const count = h("span", { class: "label" }, "0 words");
    const after = h("div");
    const pointScores = item.points.map(() => null);
    let formScore = null;
    let revealed = false;

    area.addEventListener("input", () => {
      const n = wordCount(area.value);

      count.textContent = `${n} words${n < 30 ? " · aim for about 30" : ""}`;
    });

    function autoChecks(text) {
      const greet = /^(liebe|lieber|hallo|hi|sehr geehrte|sehr geehrter|guten tag)/im.test(text.trim());
      const close = /(grüße|gruß|grüßen|tschüss|bis bald)/i.test(text);
      const n = wordCount(text);

      return [
        { ok: greet, text: item.formal ? "Formal greeting (Sehr geehrte/r ...)" : "Greeting (Liebe/Lieber/Hallo ...)" },
        { ok: close, text: item.formal ? "Closing (Mit freundlichen Grüßen)" : "Closing (Viele Grüße / Liebe Grüße)" },
        { ok: n >= 25, text: `Length: ${n} words (about 30 expected)` },
        { ok: !item.formal || !/\b(du|dich|dir|dein)\b/i.test(text), text: item.formal ? "Uses Sie, not du" : "Uses du with a friend" },
      ];
    }

    function scoreButtons(options, onPick) {
      const btns = options.map(([label, value]) =>
        h(
          "button",
          {
            class: "ghost",
            type: "button",
            onclick: () => {
              btns.forEach((b) => b.classList.remove("selected"));
              btns[options.findIndex((o) => o[1] === value)].classList.add("selected");
              onPick(value);
            },
          },
          label
        )
      );

      return h("div", { class: "row" }, btns);
    }

    function reveal() {
      if (revealed) return;

      revealed = true;
      area.readOnly = true;

      const checks = autoChecks(area.value);

      add(clear(after), 
        h(
          "div",
          { class: "stack" },
          h("div", { class: "panel stack-sm" }, h("span", { class: "label" }, "Automatic checks"), checks.map((c) => h("div", { style: { color: c.ok ? "var(--ok)" : "var(--bad)" } }, `${c.ok ? "✓" : "✗"} ${c.text}`))),
          h(
            "div",
            { class: "panel stack" },
            h("span", { class: "label" }, "Score yourself like the examiner (10 points)"),
            h("p", { class: "small muted" }, "Each content point: 3 if clearly answered and understandable, 1.5 if partly or hard to understand, 0 if missing. Plus 1 point for greeting, closing and a fitting form of address."),
            item.points.map((pt, idx) => h("div", { class: "stack-sm" }, h("b", null, `${idx + 1}. ${pt}`), scoreButtons([["3", 3], ["1.5", 1.5], ["0", 0]], (v) => (pointScores[idx] = v)))),
            h("div", { class: "stack-sm" }, h("b", null, "Greeting, closing, form of address"), scoreButtons([["1", 1], ["0.5", 0.5], ["0", 0]], (v) => (formScore = v)))
          ),
          h("div", { class: "panel stack-sm" }, h("div", { class: "row-between" }, h("span", { class: "label" }, "Model answer"), speakButton(item.sample)), h("div", { class: "doc" }, item.sample)),
          item.phrases ? h("div", { class: "panel stack-sm" }, h("span", { class: "label" }, "Useful phrases"), h("ul", { style: { margin: 0, paddingLeft: "20px" } }, item.phrases.map((p) => h("li", null, p)))) : null,
          h("div", { class: "muted small" }, item.en)
        )
      );
    }

    const score = () => pointScores.reduce((s, v) => s + (v || 0), 0) + (formScore || 0);
    const doneBtn = opts.exam
      ? null
      : h(
          "button",
          {
            class: "primary",
            onclick: () => {
              if (!revealed) {
                reveal();
                doneBtn.textContent = "Save my score";

                return;
              }

              if (pointScores.includes(null) || formScore === null) {
                doneBtn.textContent = "Score all 4 rows first";

                return;
              }

              doneBtn.disabled = true;
              doneBtn.textContent = `Saved: ${score()}/10`;

              if (opts.onAnswer) opts.onAnswer(score() >= 6, score(), 10);
            },
          },
          "Finish & compare"
        );

    const el = h(
      "div",
      { class: "stack" },
      h("div", { class: "doc" }, item.task),
      h("ol", { style: { margin: 0, paddingLeft: "24px", fontSize: "18px" } }, item.points.map((p) => h("li", null, p))),
      h("p", { class: "muted small" }, "Write about 30 words. Cover all three points, in order. Add a greeting and a closing."),
      area,
      count,
      doneBtn ? h("div", { class: "row" }, doneBtn) : null,
      after
    );

    return { el, max: 10, score, reveal, complete: () => !pointScores.includes(null) && formScore !== null };
  }

  window.A1.items = { question, hoeren, lesen, form, message };
})();
