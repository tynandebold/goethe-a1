/* Grammatik: short lessons with drills. */
(function () {
  const { h, add, clear, shuffle, matches, save, getState, markTask, recordSkill, route, tts } = window.A1;

  function lessons() {
    return window.A1_GRAMMAR || [];
  }

  function progress(id) {
    return getState().grammar[id];
  }

  function nextLesson() {
    const list = lessons();

    return list.find((l) => !progress(l.id) || progress(l.id).best < 0.8) || null;
  }

  function summary() {
    const list = lessons();
    const mastered = list.filter((l) => progress(l.id) && progress(l.id).best >= 0.8).length;

    return { mastered, total: list.length, next: nextLesson() };
  }

  function statusChip(id) {
    const p = progress(id);

    if (!p) return h("span", { class: "chip" }, "not started");

    const pct = Math.round(p.best * 100);

    return h("span", { class: `chip ${p.best >= 0.8 ? "ok" : "signal"}` }, `best ${pct}%`);
  }

  function renderIndex(main) {
    const s = summary();

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "section-head" },
          h("span", { class: "label" }, `Grammatik · ${s.mastered} of ${s.total} mastered`),
          h("h1", null, "Only the grammar A1 asks for"),
          h("p", { class: "muted" }, "Each lesson is a one-page explanation and ten drills. Score 80% or more to mark it mastered. Work top to bottom: later lessons build on earlier ones.")
        ),
        s.next ? h("div", { class: "row" }, h("button", { class: "primary", onclick: () => renderLesson(main, s.next) }, `Continue: ${s.next.title}`)) : null,
        h(
          "div",
          { class: "list" },
          lessons().map((l, i) =>
            h(
              "a",
              { class: "list-row list-link", href: "#grammatik", onclick: (e) => { e.preventDefault(); renderLesson(main, l); } },
              h("div", null, h("div", { class: "list-title" }, h("span", { class: "mono muted" }, String(i + 1).padStart(2, "0") + "  "), h("b", null, l.title)), h("div", { class: "muted small" }, l.why || "")),
              statusChip(l.id)
            )
          )
        )
      )
    );
  }

  function renderLesson(main, lesson) {
    const list = lessons();
    const index = list.indexOf(lesson);

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("button", { class: "quiet", onclick: () => renderIndex(main), style: { alignSelf: "flex-start" } }, "← All lessons"),
        h("div", { class: "section-head" }, h("span", { class: "label" }, `Lesson ${index + 1} of ${list.length}`), h("h1", null, lesson.title), lesson.why ? h("p", { class: "muted" }, lesson.why) : null),
        h("div", { class: "panel lesson scroll-x", html: lesson.html }),
        h("div", { class: "row" }, h("button", { class: "primary", onclick: () => runDrill(main, lesson) }, `Start drill (${lesson.exercises.length})`))
      )
    );

    // Tap any German table cell or bold example to hear it.
    main.querySelectorAll(".lesson td, .lesson li b, .lesson p b").forEach((el) => {
      el.style.cursor = "pointer";
      el.title = "Tap to hear";
      el.addEventListener("click", () => tts.speak(el.textContent));
    });
  }

  function runDrill(main, lesson) {
    const items = shuffle(lesson.exercises);
    let i = 0;
    let right = 0;

    const finish = () => {
      const score = right / items.length;
      const s = getState();
      const prev = s.grammar[lesson.id];

      s.grammar[lesson.id] = { best: Math.max(score, prev ? prev.best : 0), last: score, at: Date.now() };
      save();
      markTask("grammar");

      const list = lessons();
      const next = list[list.indexOf(lesson) + 1];

      add(clear(main), 
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, lesson.title),
          h("div", { class: "readout" }, `${right}/${items.length}`),
          h("p", null, score >= 0.8 ? "Mastered. This pattern will keep showing up in reading and writing practice." : "Not yet at 80%. Reread the lesson table, then try again. Mistakes are where the learning happens."),
          h(
            "div",
            { class: "row" },
            score < 0.8 ? h("button", { class: "primary", onclick: () => renderLesson(main, lesson) }, "Reread lesson") : null,
            h("button", { class: score < 0.8 ? "" : "primary", onclick: () => runDrill(main, lesson) }, "Drill again"),
            next ? h("button", { onclick: () => renderLesson(main, next) }, `Next: ${next.title}`) : null,
            h("button", { class: "quiet", onclick: () => renderIndex(main) }, "All lessons")
          )
        )
      );
    };

    const show = () => {
      if (i >= items.length) {
        finish();

        return;
      }

      const ex = items[i];
      const feedback = h("div",{role:"status"});
      const nextBtn = h("button", { class: "primary", hidden: true, onclick: () => { i += 1; show(); } }, i + 1 === items.length ? "See score" : "Next →");
      let answered = false;

      const resolve = (ok, correctText) => {
        if (answered) return;

        answered = true;

        if (ok) right += 1;

        recordSkill("grammatik", ok);
        add(feedback, 
          h("div", { class: `feedback ${ok ? "ok" : "bad"} stack-sm` }, h("b", null, ok ? "Richtig!" : `Falsch. Answer: ${correctText}`), ex.explain ? h("span", null, ex.explain) : null)
        );

        const full = ex.type === "fill" ? ex.q.replace("___", ex.answer[0]) : null;

        if (full) tts.speak(full);

        nextBtn.hidden = false;
        nextBtn.focus();
      };

      let body;

      if (ex.type === "fill") {
        const [before, after] = ex.q.split("___");
        const input = h("input", { "aria-label": ex.q, id: `fill-${i}`, type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", style: { width: "auto", minWidth: "140px", display: "inline-block", fontFamily: "var(--font-mono)" } });
        const check = () => {
          if (answered) return;

          const ok = matches(input.value, ex.answer);

          input.classList.add(ok ? "ok" : "bad");
          input.disabled = true;
          resolve(ok, ex.answer[0]);
          if (ok && ex.answer[0] === "Ihr" && input.value.trim() !== "Ihr") {
            add(body, h("p", {role:"status"}, "For formal address, capitalize Ihr."));
          }
        };

        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();

            if (answered) {
              nextBtn.click();
            } else {
              check();
            }
          }
        });

        body = h(
          "div",
          { class: "stack" },
          h("div", { style: { fontSize: "22px", lineHeight: "2" } }, before, input, after),
          ex.hint ? h("div", { class: "muted mono small" }, `Hint: ${ex.hint}`) : null,
          h("div", { class: "row" }, h("button", { onclick: check }, "Check (Enter)"))
        );
        setTimeout(() => input.focus(), 30);
      } else {
        const order = shuffle(ex.options.map((_, i) => i));
        const buttons = order.map((original, idx) =>
          h(
            "button",
            {
              class: "choice",
              onclick: () => {
                if (answered) return;

                buttons.forEach((b, j) => {
                  b.disabled = true;

                  if (order[j] === ex.answer) b.classList.add("correct");
                });

                if (original !== ex.answer) buttons[idx].classList.add("wrong");

                resolve(original === ex.answer, ex.options[ex.answer]);
              },
            },
            h("span", { class: "key" }, "abc"[idx]),
            ex.options[original]
          )
        );

        body = h("div", { class: "stack" }, h("div", { style: { fontSize: "22px" } }, ex.q), h("div", { class: "choices" }, buttons));
      }

      add(clear(main), 
        h(
          "div",
          { class: "stack" },
          h("div", { class: "row-between" }, h("button", { class: "quiet", onclick: () => renderLesson(main, lesson) }, "← Lesson"), h("span", { class: "label" }, `${lesson.title} · ${i + 1}/${items.length} · ${right} right`)),
          h("div", { class: "panel stack" }, body, feedback, h("div", { class: "row" }, nextBtn))
        )
      );
    };

    show();
  }

  window.A1.grammar = { summary, renderLesson, renderIndex };
  route("grammatik", renderIndex);
})();
