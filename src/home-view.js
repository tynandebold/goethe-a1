/* Heute: daily plan and readiness. Prüfung: exam guide, settings, backup. */
(function () {
  const { h, add, clear, getState, save, replaceState, today, dayNumber, daysUntil, streak, skillAccuracy, route, go, renderMeta } = window.A1;

  const SKILLS = [
    { key: "hoeren", name: "Hören", route: "hoeren", task: "One listening set (Teil 1, 2 or 3)" },
    { key: "lesen", name: "Lesen", route: "lesen", task: "One reading set" },
    { key: "sprechen", name: "Sprechen", route: "sprechen", task: "Say your intro, then one Teil 2 and one Teil 3 card" },
    { key: "schreiben", name: "Schreiben", route: "schreiben", task: "Write one short message or fill one form" },
  ];

  // Today's skill: the weakest measured skill, else rotate by day.
  function skillOfTheDay() {
    const measured = SKILLS.map((s) => ({ s, acc: skillAccuracy(s.key) })).filter((x) => x.acc !== null);
    const rotation = SKILLS[dayNumber() % SKILLS.length];

    if (measured.length < SKILLS.length) {
      const untried = SKILLS.find((s) => skillAccuracy(s.key) === null && s.key === rotation.key);

      return untried || SKILLS.find((s) => skillAccuracy(s.key) === null) || rotation;
    }

    measured.sort((a, b) => a.acc - b.acc);

    return dayNumber() % 2 === 0 ? measured[0].s : rotation;
  }

  function estimate() {
    const mock = window.A1.mock.lastMock();
    const parts = SKILLS.map((s) => {
      const acc = skillAccuracy(s.key);

      return { ...s, acc, points: mock ? window.A1.mock.scaled(mock[s.key]) : acc === null ? null : Math.round(acc * 25) };
    });
    const known = parts.filter((p) => p.points !== null);
    const total = known.length === SKILLS.length ? known.reduce((sum, p) => sum + p.points, 0) : null;

    return { parts, total, fromMock: Boolean(mock) };
  }

  function planItem(done, title, sub, actionLabel, action) {
    return h(
      "li",
      { class: done ? "done" : "" },
      h("span", { class: "tick", "aria-hidden": "true" }, done ? "✓" : ""),
      h("div", { style: { minWidth: 0 } }, h("div", { class: "plan-title" }, h("b", null, title)), h("div", { class: "muted small" }, sub)),
      h("button", { class: done ? "ghost" : "primary", onclick: action }, done ? "Again" : actionLabel)
    );
  }

  function renderToday(main) {
    const s = getState();
    const t = today();
    const v = window.A1.vocab.summary();
    const g = window.A1.grammar.summary();
    const skill = skillOfTheDay();
    const est = estimate();
    const days = daysUntil(s.settings.examDate);
    const mock = window.A1.mock.lastMock();
    const mockFresh = mock && Date.now() - mock.at < 7 * 86400000;
    const reviewCount = v.due + v.newLeft;

    const plan = h(
      "ol",
      { class: "plan" },
      planItem(t.tasks.vocab, reviewCount ? `Wortschatz · ${reviewCount} cards` : "Wortschatz · all caught up", `${v.due} due for review, ${v.newLeft} new. About ${Math.max(5, Math.round(reviewCount * 0.4))} minutes.`, "Review", () => go("wortschatz", (m) => window.A1.vocab.startReview(m))),
      g.next ? planItem(t.tasks.grammar, `Grammatik · ${g.next.title}`, "Read the one-page lesson, then the 10-question drill.", "Open", () => go("grammatik", (m) => window.A1.grammar.renderLesson(m, g.next))) : planItem(true, "Grammatik · all lessons mastered", "Redo any lesson to stay sharp.", "Open", () => go("grammatik")),
      planItem(t.tasks[skill.key], `${skill.name} practice`, skill.task, "Practice", () => go(skill.route)),
      planItem(t.tasks.zahlen, "Zahlen drill · 10 items", "Hear numbers, times or prices and type them. 3 minutes.", "Drill", () => go("zahlen")),
      planItem(mockFresh, "Weekly · full mock exam", mock ? `Last one: ${mock.total}/100 on ${new Date(mock.at).toLocaleDateString("de-DE")}.` : "Take one now for a baseline, then once a week.", "Start", () => go("probe"))
    );

    const doneCount = ["vocab", "grammar", skill.key, "zahlen"].filter((k) => t.tasks[k]).length;
    const score = est.total;

    const readiness = h(
      "div",
      { class: "panel stack" },
      h("div", { class: "panel-head" }, h("h3", null, "Exam readiness"), h("span", { class: "label" }, est.fromMock ? "from last mock" : "estimate from practice")),
      h(
        "div",
        { class: "stack-sm" },
        h("div", { class: "readout" }, score === null ? "--" : String(score), h("small", null, " / 100 · pass at 60")),
        h("div", { class: "meter signal" }, h("i", { style: { width: `${score || 0}%` } }), h("span", { class: "mark", style: { left: "60%" } })),
        score === null ? h("p", { class: "small muted" }, "Practice each of the four parts once (or take a mock exam) to see an estimate.") : null
      ),
      h(
        "div",
        { class: "grid-4", style: { border: "none" } },
        est.parts.map((p) =>
          h(
            "div",
            { style: { border: "none", padding: "8px 0" } },
            h("div", { class: "label" }, p.name),
            h("div", { class: "mono", style: { fontSize: "20px", fontWeight: 600 } }, p.points === null ? "--" : `${p.points}/25`),
            h("div", { class: "meter" }, h("i", { style: { width: `${((p.points || 0) / 25) * 100}%` } }))
          )
        )
      )
    );

    const vocabPct = Math.round(((v.mastered + v.learning * 0.4) / Math.max(1, v.total)) * 100);

    const facts = h(
      "div",
      { class: "grid-4" },
      fact("Exam", days === null ? "set date" : days < 0 ? "done" : `${days} ${days === 1 ? "day" : "days"}`, days === null ? h("a", { href: "#pruefung" }, "Set it in settings") : s.settings.examDate),
      fact("Streak", `${streak()} ${streak() === 1 ? "day" : "days"}`, "any practice counts"),
      fact("Words", `${v.mastered}`, `known of ${v.total} · ${vocabPct}% covered`),
      fact("Grammar", `${g.mastered}/${g.total}`, "lessons mastered")
    );

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "section-head" },
          h("span", { class: "label" }, new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })),
          h("h1", null, doneCount >= 4 ? "Heute erledigt. Gut gemacht!" : "Your session for today"),
          h("p", { class: "muted" }, "About 30 to 40 minutes. Four short blocks every day beat one long session a week. Do them in order.")
        ),
        facts,
        plan,
        readiness
      )
    );
  }

  function fact(label, value, sub) {
    return h("div", null, h("div", { class: "label" }, label), h("div", { class: "mono", style: { fontSize: "22px", fontWeight: 600 } }, value), h("div", { class: "muted small" }, sub));
  }

  // ---------- Prüfung ----------
  function renderGuide(main) {
    const s = getState();
    const backupBox = h("textarea", { id: "backup-text", spellcheck: "false", placeholder: "Paste a backup here to restore it", style: { minHeight: "120px", fontFamily: "var(--font-mono)", fontSize: "13px" } });
    const backupMsg = h("span", { class: "muted small" });

    const dateInput = h("input", {
      id: "exam-date",
      type: "date",
      value: s.settings.examDate || "",
      onchange: (e) => {
        s.settings.examDate = e.target.value;
        save();
        renderMeta();
      },
    });

    const rateSelect = h(
      "select",
      {
        id: "speech-rate",
        onchange: (e) => {
          s.settings.rate = Number(e.target.value);
          save();
        },
      },
      [["0.75", "Slow"], ["0.9", "Normal (exam-like)"], ["1", "Fast"]].map(([v, l]) => h("option", { value: v, selected: String(s.settings.rate) === v }, l))
    );

    const voiceBox = h("div", { class: "grid-2" });

    const voiceSelect = (id, label, settingKey, kind) =>
      h(
        "label",
        { class: "field" },
        h("span", { class: "label" }, label),
        h(
          "select",
          {
            id,
            onchange: (e) => {
              s.settings[settingKey] = e.target.value;
              save();
              window.A1.tts.speak(kind === "m" ? "Hallo, ich bin die zweite Stimme." : "Hallo, ich bin die Hauptstimme.", { voice: kind });
            },
          },
          window.A1.tts.listVoices().map((v) => h("option", { value: v.name, selected: (window.A1.tts.voiceFor(kind) || {}).name === v.name }, `${v.name}${v.localService ? "" : " · online"}${window.A1.tts.isRobotic(v) ? " · robotic" : ""}`))
        )
      );

    const renderVoices = () => {
      if (!window.A1.tts.supported()) {
        add(clear(voiceBox), h("div", { class: "feedback bad" }, "This browser has no speech output. Use Chrome, Safari or Edge."));

        return;
      }

      if (!window.A1.tts.hasVoices()) {
        add(clear(voiceBox), h("div", { class: "feedback bad" }, "No German voice found, so words would be read in English. On a Mac: System Settings › Accessibility › Spoken Content › System voice › Manage Voices › German, install Anna, then reload this page."));

        return;
      }

      const hasMale = window.A1.tts.listVoices().some((v) => /^(Markus|Yannick|Conrad|Viktor|Martin|Hans|Stefan)\b/.test(v.name));

      add(clear(voiceBox),
        voiceSelect("voice-main", "German voice (main)", "voice", "f"),
        voiceSelect("voice-second", "German voice (second speaker in dialogues)", "voiceM", "m"),
        hasMale ? null : h("p", { class: "small muted", style: { gridColumn: "1 / -1" } }, "For a natural male second voice on a Mac: System Settings › Accessibility › Read & Speak (or Spoken Content) › System voice › Manage Voices › German › download Markus or Yannick. Reload this page and it is used automatically.")
      );
    };

    window.A1.tts.ensureVoices().then(renderVoices);

    const copy = async () => {
      const text = JSON.stringify(getState());

      backupBox.value = text;

      try {
        await navigator.clipboard.writeText(text);
        backupMsg.textContent = "Copied to clipboard. Paste it into a note to keep it.";
      } catch (err) {
        backupBox.select();
        backupMsg.textContent = "Selected below. Copy it manually (Cmd+C).";
      }
    };

    const restore = () => {
      try {
        const parsed = JSON.parse(backupBox.value);

        if (!parsed || typeof parsed !== "object" || !parsed.settings) throw new Error("Not a backup");

        replaceState(parsed);
        backupMsg.textContent = "Progress restored.";
        renderMeta();
      } catch (err) {
        backupMsg.textContent = "That text is not a valid backup. Copy the full text from Copy backup.";
      }
    };

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("div", { class: "section-head" }, h("span", { class: "label" }, "Goethe-Zertifikat A1: Start Deutsch 1"), h("h1", null, "How the exam works"), h("p", { class: "muted" }, "Four parts, about 80 minutes for the written exam plus a short group speaking exam. You need 60 of 100 points overall. There is no minimum per part, but you must take all four, and if you fail you retake everything.")),
        h(
          "div",
          { class: "scroll-x" },
          h(
            "table",
            { class: "data" },
            h("tr", null, h("th", null, "Part"), h("th", null, "What you do"), h("th", null, "Time"), h("th", null, "Points")),
            h("tr", null, h("td", null, h("b", null, "Hören")), h("td", null, "Teil 1: 6 short conversations, a/b/c, heard twice. Teil 2: 4 announcements, richtig/falsch, heard once. Teil 3: 5 phone messages, a/b/c, heard twice."), h("td", { class: "mono" }, "~20 min"), h("td", { class: "mono" }, "25")),
            h("tr", null, h("td", null, h("b", null, "Lesen")), h("td", null, "Teil 1: 2 emails or notes, 5 richtig/falsch. Teil 2: 5 situations, choose ad a or b. Teil 3: 5 signs, richtig/falsch."), h("td", { class: "mono" }, "25 min"), h("td", { class: "mono" }, "25")),
            h("tr", null, h("td", null, h("b", null, "Schreiben")), h("td", null, "Teil 1: fill 5 gaps in a form. Teil 2: a message of about 30 words covering 3 points."), h("td", { class: "mono" }, "20 min"), h("td", { class: "mono" }, "25")),
            h("tr", null, h("td", null, h("b", null, "Sprechen")), h("td", null, "In a group of up to 4, no prep time. Teil 1: introduce yourself, spell, say a number. Teil 2: ask and answer with topic cards. Teil 3: make and react to requests with picture cards."), h("td", { class: "mono" }, "~15 min"), h("td", { class: "mono" }, "25"))
          )
        ),
        h(
          "div",
          { class: "grid-2" },
          h("div", { class: "panel stack-sm" }, h("span", { class: "label" }, "Scoring"), h("p", null, "Each part has 15 raw points. Raw × 1.66 = official points, 100 maximum."), h("table", { class: "data" }, [["90-100", "sehr gut"], ["80-89", "gut"], ["70-79", "befriedigend"], ["60-69", "ausreichend"], ["0-59", "nicht bestanden"]].map(([a, b]) => h("tr", null, h("td", { class: "mono" }, a), h("td", null, b)))), h("p", { class: "small muted" }, "Below 35 in the written parts means 60 is out of reach even with a perfect speaking score.")),
          h(
            "div",
            { class: "panel stack-sm" },
            h("span", { class: "label" }, "Exam-day rules of thumb"),
            h(
              "ul",
              { style: { margin: 0, paddingLeft: "20px" } },
              h("li", null, "Never leave an answer blank. A guess is worth 33% or 50%."),
              h("li", null, "Hören: read the questions during the pause before each audio."),
              h("li", null, "Lesen: the statement usually rephrases the text. Match meaning, not words."),
              h("li", null, "Schreiben: all 3 points, greeting, closing. Simple and complete wins."),
              h("li", null, "Sprechen: if you don't understand, say Wie bitte? or Noch einmal, bitte."),
              h("li", null, "Bring your passport or ID. Phones go off and away.")
            )
          )
        ),
        h(
          "div",
          { class: "panel stack-sm" },
          h("span", { class: "label" }, "Official practice material from Goethe-Institut"),
          h("p", null, "Do the official Modellsatz once this app's mock scores are above 60. The audio and examiners sound a bit different from a computer voice, so it is the best final check."),
          h(
            "ul",
            { style: { margin: 0, paddingLeft: "20px" } },
            h("li", null, h("a", { href: "https://www.goethe.de/ins/be/de/spr/prf/gzsd1/ueb.html", target: "_blank", rel: "noopener" }, "Übungsmaterialien (Modellsatz, 2 Übungssätze, audio, speaking video)")),
            h("li", null, h("a", { href: "https://bfu.goethe.de/a1_sd1/", target: "_blank", rel: "noopener" }, "Interactive online Modellsatz")),
            h("li", null, h("a", { href: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf", target: "_blank", rel: "noopener" }, "Modellsatz PDF with answer key and scoring")),
            h("li", null, h("a", { href: "https://www.goethe.de/pro/relaunch/prf/de/Pruefungsziele_Testbeschreibung_A1_SD1.pdf", target: "_blank", rel: "noopener" }, "Prüfungsziele und Testbeschreibung (the official word list and topics)"))
          )
        ),
        h(
          "div",
          { class: "panel stack" },
          h("div", { class: "panel-head" }, h("h3", null, "Settings")),
          h("div", { class: "grid-2" }, h("label", { class: "field" }, h("span", { class: "label" }, "Exam date"), dateInput), h("label", { class: "field" }, h("span", { class: "label" }, "Speech speed"), rateSelect)),
          voiceBox,
          h("div", { class: "row" }, h("button", { class: "ghost", onclick: () => window.A1.tts.speak("Guten Tag! Wie heißen Sie? Ich wohne in Berlin.") }, "▶ Test voice"))
        ),
        h(
          "div",
          { class: "panel stack" },
          h("div", { class: "panel-head" }, h("h3", null, "Backup"), h("span", { class: "label" }, "progress lives in this browser")),
          h("p", { class: "small muted" }, "Progress is saved on this device only. Copy a backup now and then, and paste it here on another device or browser to continue there."),
          h("div", { class: "row" }, h("button", { onclick: copy }, "Copy backup"), h("button", { class: "ghost", onclick: restore }, "Restore from text below")),
          backupMsg,
          backupBox
        )
      )
    );
  }

  route("heute", renderToday);
  route("pruefung", renderGuide);
})();
