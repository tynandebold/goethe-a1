/* Exam task renderers shared by practice mode (instant feedback) and the mock exam (feedback at the end).
   Every renderer returns { el, max, score(), reveal() }. */
(function () {
  const { h, add, clear, matches, wordCount, tts, speakButton } = window.A1;

  const KEYS = "abc";

  // A single question: options a/b/c (vertical) or Richtig/Falsch (inline).
  function question({ prompt, options, correct, kind, exam, onAnswer, draft, index=0 }) {
    const isRF = kind === "rf";
    const labels = isRF ? ["Richtig", "Falsch"] : options;
    const correctIdx = isRF ? (correct ? 0 : 1) : correct;
    const feedback = h("div",{role:"status"});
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
            if (draft) (draft.choices ??= [])[index]=idx;
            buttons.forEach((b, j) => {
              b.classList.toggle("selected", j === idx);
              b.setAttribute("aria-pressed", String(j === idx));
            });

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

      if (picked !== null) feedback.textContent = picked===correctIdx ? "Richtig" : "Falsch · "+labels[correctIdx];
      if (picked === null) add(feedback, h("div", { class: "feedback bad" }, "No answer given."));
    }

    const el = h(
      "div",
      { class: "stack-sm" },
      prompt ? h("div", { style: { fontSize: "18px", fontWeight: "600" } }, prompt) : null,
      h("div", { class: isRF ? "rf" : "choices" }, buttons),
      feedback
    );

    if (draft?.choices?.[index] != null) {
      picked=draft.choices[index];
      reveal();
    }
    return { el, max: 1, score: () => (picked === correctIdx ? 1 : 0), reveal, answer: () => ({prompt, chosen: labels[picked] ?? "—", expected: labels[correctIdx]}), answered: () => picked !== null };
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

    const speaker = h("span", { class: "small" });
    status.setAttribute("role", "status");
    async function play(rate, extra = false) {
      if (playing) return;
      playing = true;
      btn.disabled = replay.disabled = slow.disabled = true;
      let failed = false;
      speaker.textContent = "";
      do {
        status.textContent = extra ? "Replaying" : `Playing ` + (count + 1) + " of " + plays;
        const audio = tts.speakLines(lines, {
          rate,
          onVoice: (name) => { speaker.textContent = name; },
          onError: (message) => { speaker.textContent = message; },
        });
        const generation = tts.generation();
        if (!await audio) { failed = true; break; }
        if (extra) break;
        count++;
        if (!exam || count >= plays) break;
        await new Promise(resolve => setTimeout(resolve, 2500));
        if (generation !== tts.generation() || !btn.isConnected) { failed = true; break; }
      } while (true);
      playing = false;
      replay.disabled = slow.disabled = false;
      btn.disabled = count >= plays;
      btn.textContent = btn.disabled ? "Exam limit reached" : "▶ Play audio";
      status.textContent = failed ? "Audio interrupted. Check German voices and retry." :
        exam ? "Audio finished" : `Played ` + count + "× (exam: " + plays + "×)";
    }
    btn.onclick = () => play();
    replay.onclick = () => play(undefined, true);
    slow.onclick = () => play(0.65, true);

    const el = h("div", { class: "row" }, btn, replay, slow, status, speaker);

    function unlock() {
      unlocked = true;
      replay.hidden = false;
      slow.hidden = false;
    }

    return { el, unlock };
  }

  function transcript(lines, en, label) {
    return h(
      "details",
      { class: "transcript" },
      h("summary", null, label || "Transcript & translation"),
      h(
        "div",
        { class: "stack-sm", style: { marginTop: "10px" } },
        lines.map((l) => h("div", null, lines.length > 1 ? h("span", { class: "who" }, l.voice === "m" ? "M" : "F") : null, l.text)),
        en ? h("div", { class: "muted small" }, en) : null
      )
    );
  }

  function practiceFooter(el, lines, en, extra, label) {
    add(el, h("div", { class: "stack-sm" }, extra || null, lines ? transcript(lines, en, label) : en ? h("div", { class: "muted small" }, en) : null));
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
        ? question({ prompt: item.statement, correct: item.answer, kind: "rf", exam, onAnswer: done, draft: opts.draft })
        : question({ prompt: item.intro, options: item.options, correct: item.answer, exam, onAnswer: done, draft: opts.draft });

    if (q.answered()) {
      p.unlock();
      practiceFooter(after, lines, item.en, null, item.family ? "Transcript & listening tip" : null);
    }

    function done(ok) {
      p.unlock();
      practiceFooter(after, lines, item.en, null, item.family ? "Transcript & listening tip" : null);

      if (opts.onAnswer) opts.onAnswer(ok);
    }

    const el = h("div", { class: "stack" }, teil === 2 && item.place ? h("span", { class: "label" }, `Ort: ${item.place}`) : null, opts.strict ? null : p.el, q.el, after);

    return {
      el,
      max: 1,
      lines, plays, answers: () => [q.answer()],
      score: q.score,
      reveal: () => {
        q.reveal();
        p.unlock();
        practiceFooter(after, lines, item.en, null, item.family ? "Transcript & listening tip" : null);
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
      qs = item.statements.map((st,index) => question({ index, prompt: st.s, correct: st.answer, kind: "rf", exam, onAnswer: onEach, draft:opts.draft }));
      body = [h("span", { class: "label" }, item.kind || "Text"), h("div", { class: "doc" }, item.text), h("div", { class: "stack" }, qs.map((q) => q.el))];
    } else if (teil === 2) {
      const pickAd = question({ prompt: null, options: ["Anzeige a", "Anzeige b"], correct: item.answer === "a" ? 0 : 1, exam, onAnswer: onEach, draft:opts.draft });

      qs = [pickAd];
      body = [
        h("div", { style: { fontSize: "18px", fontWeight: "600" } }, item.situation),
        h("div", { class: "ads" }, ["a", "b"].map((k) => h("div", { class: "ad" }, h("span", { class: "label" }, k), h("div", { class: "ad-title" }, item[k].title), h("div", null, item[k].text)))),
        pickAd.el,
      ];
    } else {
      const q = question({ prompt: item.statement, correct: item.answer, kind: "rf", exam, onAnswer: onEach, draft:opts.draft });

      qs = [q];
      body = [h("span", { class: "label" }, item.where), h("div", { class: "sign" }, item.sign), q.el];
    }

    answeredCount=qs.filter(q=>q.answered()).length;
    if (answeredCount===qs.length) practiceFooter(after,null,item.en);
    const el = h("div", { class: "stack" }, body, after);

    return {
      el,
      answers: () => qs.map(q => q.answer()),
      max: qs.length,
      score: () => qs.reduce((sum, q) => sum + q.score(), 0),
      reveal: () => {
        qs.forEach((q) => q.reveal());
        practiceFooter(after, null, item.en);
      },
    };
  }

  // ---------- Schreiben Teil 1: form ----------
  function formMatches(value,field) {
    if (matches(value,field.answer)) return true;
    if (!/Datum|Liefertag|Anreise|Abreise/.test(field.label)) return false;
    const date = s => s.trim().match(/^(\d{1,2})\.\s*(\d{1,2})\.?$/);
    const input=date(value);
    return Boolean(input && field.answer.some(a=>{
      const expected=date(a);
      return expected && +input[1]===+expected[1] && +input[2]===+expected[2];
    }));
  }

  function form(item, opts) {
    const rows = [];
    const after = h("div");
    let checked = false;

    const fieldEls = item.fields.map((f, idx) => {
      if (f.given !== undefined) {
        return h("div", { class: "list-row" }, h("div", null, h("div", { class: "label" }, f.label), h("div", { class: "mono" }, f.given)), h("span", { class: "chip" }, "given"));
      }

      const status = h("span", { class: "mono small", role:"status" });
      let control;
      let value = () => "";

      const initial=opts.draft?.fields?.[idx] || "";
      function storeField(text) {
        if (!opts.draft) return;
        (opts.draft.fields ??= {})[idx]=text;
        window.A1.save();
      }
      if (f.choices) {
        let chosen = initial;
        const btns = f.choices.map((c) =>
          h(
            "button",
            {
              class: initial===c?"ghost selected":"ghost",
              "aria-pressed":String(initial===c),
              type: "button",
              onclick: () => {
                if (checked) return;

                chosen = c;
                storeField(c);
                btns.forEach((b) => {
                  b.classList.toggle("selected", b.textContent === c);
                  b.setAttribute("aria-pressed",String(b.textContent===c));
                });
              },
            },
            c
          )
        );

        control = h("div", { class: "row",role:"group","aria-label":f.label }, btns);
        value = () => chosen || "";
      } else {
        control = h("input", { id: `${item.id}-f${idx}`, type: "text", autocomplete: "off", spellcheck: "false" });
        control.value=initial;
        control.addEventListener("input",()=>storeField(control.value));
        value = () => control.value;
      }

      rows.push({ f, value, control, status });

      return h("div", { class: "stack-sm", style: { padding: "12px 0", borderBottom: "1px solid var(--rule)" } }, h("div", { class: "row-between" }, h(f.choices?"span":"label", { class: "label", for:control.id || null }, f.label), status), control);
    });

    function reveal() {
      checked = true;
      rows.forEach((r) => {
        const ok = formMatches(r.value(), r.f);

        r.status.textContent = ok ? "✓ richtig" : `✗ ${r.f.answer[0]}`;
        r.status.style.color = ok ? "var(--ok)" : "var(--bad)";

        if (r.control.tagName === "INPUT") {
          r.control.classList.add(ok ? "ok" : "bad");
          r.control.readOnly = true;
        }
      });
      add(clear(after), h("div", { class: "muted small" }, item.en));
      if (rows.some(r => !formMatches(r.value(),r.f))) {
        add(after,h("button",{class:"ghost",onclick:e=>{
          const flags=window.A1.getState().flags ??= {};
          flags[item.id]=rows.filter(r=>!formMatches(r.value(),r.f)).map(r=>r.f.label+" · "+r.value()+" / "+r.f.answer[0]);
          window.A1.save();
          e.currentTarget.textContent="Flagged for review in Guide";
        }},"Flag equivalent answer"));
      }
    }

    const score = () => rows.reduce((sum, r) => sum + (formMatches(r.value(), r.f) ? 1 : 0), 0);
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

              if (opts.onAnswer) opts.onAnswer(score() >= 3, score(), 5);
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

    if (opts.draft?.logged) {
      reveal();
      checkBtn.disabled=true;
    }
    return { el, max: 5, score, reveal, answers: () => rows.map(r => ({prompt:r.f.label, chosen:r.value(), expected:r.f.answer[0]})) };
  }

  // ---------- Schreiben Teil 2: short message, self-scored with the official criteria ----------
  function autoChecks(item,text) {
    const formal = item.formal;
    const greeting = formal ? /^(sehr geehrte[rn]?|guten tag)\b/i : /^(liebe[rn]?|hallo|hi)\b/i;
    const closing = formal ? /(mit freundlichen grüßen|freundliche grüße|beste grüße)/i :
      /(grüße|gruß|tschüss|bis (bald|dann|morgen|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag))/i;
    const mismatch = formal ? /\b(du|dich|dir|dein(e|er|em|en|es)?)\b/i : /\b(Sie|Ihnen|Ihr(e|er|em|en|es)?)\b/;
    const n = wordCount(text);
    return [
      {ok:greeting.test(text.trim()),text:formal?"Formal greeting":"Friendly greeting"},
      {ok:closing.test(text),text:formal?"Formal closing":"Friendly closing"},
      {ok:n>=25 && n<=45,text:n+" words including greeting and closing. Aim for about 30."},
      {ok:!mismatch.test(formal ? text : text.replace(/\bSie (ist|hat|liegt|steht|kommt|wohnt|heißt)\b/g,"")),text:formal?"Check formal address (Sie)":"Check informal address (du)"}
    ];
  }

  function message(item, opts) {
    const area = h("textarea", { id: `${item.id}-text`, spellcheck: "false", "aria-label": "Ihre Nachricht", placeholder: opts.strict ? "" : item.formal ? "Sehr geehrte Frau ... / Sehr geehrter Herr ..." : "Liebe ... / Lieber ... / Hallo ..." });
    const count = h("span", { class: "label" }, "0 words");
    const after = h("div");
    const pointScores = opts.draft?.ratings || item.points.map(() => null);
    let formScore = opts.draft?.formScore ?? null;
    let revealed = false;

    area.addEventListener("input", () => {
      if (opts.draft) {
        opts.draft.text=area.value;
        window.A1.save();
      }
      const n = wordCount(area.value);

      count.textContent = `${n} words${n < 30 ? " · aim for about 30" : ""}`;
    });

    function scoreButtons(options, onPick, selected) {
      const btns = options.map(([label, value]) =>
        h(
          "button",
          {
            class: value===selected?"ghost selected":"ghost",
            disabled:opts.draft?.logged,
            type: "button",
            onclick: () => {
              btns.forEach((b) => b.classList.remove("selected"));
              btns[options.findIndex((o) => o[1] === value)].classList.add("selected");
              onPick(value);
              if(opts.draft) {
                opts.draft.ratings=pointScores;
                opts.draft.formScore=formScore;
                window.A1.save();
              }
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
      if (!area.value.trim()) {
        pointScores.fill(0);
        formScore = 0;
      }

      const checks = autoChecks(item,area.value);

      add(clear(after), 
        h(
          "div",
          { class: "stack" },
          h("div", { class: "panel stack-sm",role:"status" }, h("span", { class: "label" }, "Automatic checks · suggestions only. Review each point yourself."), checks.map((c) => h("div", { style: { color: c.ok ? "var(--ok)" : "var(--bad)" } }, `${c.ok ? "✓" : "Review ·"} ${c.text}`))),
          !area.value.trim() ? h("p", null, "Blank message · 0/10") : h(
            "div",
            { class: "panel stack" },
            h("span", { class: "label" }, "Score yourself like the examiner (10 points)"),
            h("p", { class: "small muted" }, "Each content point: 3 if clearly answered and understandable, 1.5 if partly or hard to understand, 0 if missing. Plus 1 point for greeting, closing and a fitting form of address."),
            item.points.map((pt, idx) => h("div", { class: "stack-sm" }, h("b", null, `${idx + 1}. ${pt}`), scoreButtons([["3", 3], ["1.5", 1.5], ["0", 0]], (v) => (pointScores[idx] = v), pointScores[idx]))),
            h("div", { class: "stack-sm" }, h("b", null, "Greeting, closing, form of address"), scoreButtons([["1", 1], ["0.5", 0.5], ["0", 0]], (v) => (formScore = v), formScore))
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
                if(opts.draft) { opts.draft.revealed=true; window.A1.save(); }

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
      opts.exam ? null : window.A1.coach.writing(item, area),
      opts.strict ? null : count,
      doneBtn ? h("div", { class: "row" }, doneBtn) : null,
      after
    );

    if (opts.draft?.text) {
      area.value=opts.draft.text;
      count.textContent=wordCount(area.value)+" words";
    }
    if(opts.draft?.revealed) {
      reveal();
      doneBtn.textContent="Save my score";
    }
    if(opts.draft?.logged) {
      doneBtn.disabled=true;
      doneBtn.textContent="Saved: "+opts.draft.points+"/10";
    }
    return { el, text: () => area.value, max: 10, score, reveal, complete: () => !pointScores.includes(null) && formScore !== null };
  }

  window.A1.items = { autoChecks, formMatches, question, hoeren, lesen, form, message };
})();
