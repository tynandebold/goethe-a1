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
  function skillOfTheDay(day = dayNumber()) {
    const measured = SKILLS.map((s) => ({ s, acc: skillAccuracy(s.key) })).filter((x) => x.acc !== null);
    const rotation = SKILLS[Math.floor(day / 2) % SKILLS.length];

    if (measured.length < SKILLS.length) {
      const untried = SKILLS.find((s) => skillAccuracy(s.key) === null && s.key === rotation.key);

      return untried || SKILLS.find((s) => skillAccuracy(s.key) === null) || rotation;
    }

    measured.sort((a, b) => a.acc - b.acc);

    return day % 2 === 0 ? measured[0].s : rotation;
  }

  function estimate() {
    const mock = window.A1.mock.lastMock();
    const parts = SKILLS.map((s) => {
      const acc = skillAccuracy(s.key);

      return { ...s, acc, points: mock ? window.A1.mock.scaled(mock[s.key]) : null };
    });
    const total = mock?.total ?? null;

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
    const skill = SKILLS.find(x=>x.key===t.focus) || skillOfTheDay();
    t.focus=skill.key;
    const est = estimate();
    const days = daysUntil(s.settings.examDate);
    const mock = window.A1.mock.lastMock();
    const mockFresh = mock && Date.now() - mock.at < 7 * 86400000;
    const papers = h("div",{class:"panel stack-sm"},
      h("b",null,"Official Goethe papers · Start Deutsch 1"),
      h("p",null,"For your baseline, take the adult A1-Modellsatz under exam conditions. Play the recording once, including its pauses. Check the key afterwards."),
      h("a",{href:"https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf",target:"_blank",rel:"noopener"},"A1-Modellsatz · question paper and key ↗"),
      h("a",{href:"https://goethemp4s.akamaized.net/resources/files/mp430/pruefungstraining_1_hoeren_a1_erwachsene.mp4",target:"_blank",rel:"noopener"},"A1-Modellsatz · listening recording (17:08) ↗"),
      h("p",null,"Save these two papers for fresh timed checks 14 and 7 days before your exam."),
      [14,7].map((offset,i)=>{
        const date=days === null || days < 0 ? null : new Date(s.settings.examDate+"T12:00:00");
        date?.setDate(date.getDate()-offset);
        return h("a",{href:"https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz0"+(i+1)+".pdf",target:"_blank",rel:"noopener"},
          "Übungssatz 0"+(i+1)+(date?" · "+date.toLocaleDateString("de-DE")+(days===offset?" · today":days<offset?" · use if still unseen":""):""));
      }),
      h("a",{href:"#hoeren"},"Open Hören for the matching recordings"));
    const extras = h("ul", {class:"plan extras"},
      planItem(mockFresh, "Weekly · full mock exam (unofficial)", mock ? `Last one: ${mock.total}/100 on ${new Date(mock.at).toLocaleDateString("de-DE")}.` : "Practise once a week with an unofficial app paper.", "Start", () => go("probe")),
      g.next ? planItem(t.tasks.grammar, `Grammatik · ${g.next.title}`, "Read the one-page lesson, then the 10-question drill.", "Open", () => go("grammatik", (m) => window.A1.grammar.renderLesson(m, g.next))) : planItem(true, "Grammatik · all lessons mastered", "Redo any lesson to stay sharp.", "Open", () => go("grammatik")),
      planItem(t.tasks.zahlen, "Zahlen drill · 10 items", "Hear numbers, times or prices and type them. 3 minutes.", "Drill", () => go("zahlen")),
      planItem(false, "Extra practice · "+skill.name,skill.task,"Open",()=>go(skill.route))
    );
    const score = est.total;

    const readiness = h(
      "div",
      { class: "panel stack" },
      h("div", { class: "panel-head" }, h("h3", null, "Exam readiness"), h("span", { class: "label" }, est.fromMock ? (mock.mode || "Legacy")+" · self-rated" : "practice only")),
      h(
        "div",
        { class: "stack-sm" },
        h("div", { class: "readout" }, score === null ? "--" : String(score), h("small", null, " / 100 · pass at 60")),
        h("div", { class: "meter signal" }, h("i", { style: { width: `${score || 0}%` } }), h("span", { class: "mark", style: { left: "60%" } })),
        score === null ? h("p", { class: "small muted" }, "Complete a mock for a score estimate. Drills are tracked separately.") : null
      ),
      h(
        "div",
        { class: "grid-4", style: { border: "none" } },
        est.parts.map((p) =>
          h(
            "div",
            { style: { border: "none", padding: "8px 0" } },
            h("div", { class: "label" }, p.name),
            h("div", { class: "mono", style: { fontSize: "20px", fontWeight: 600 } }, p.points === null ? "—" : `≈${p.points}/25`),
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
        window.A1.daily.dashboard(),
        h("h2",null,"Weekly mock & extras"),
        extras,
        papers,
        facts,
        readiness,
        h("details", {class:"panel"}, h("summary", null, "Practice by task · separate from mocks"),
          SKILLS.map(({key,name}) => h("p", null, name + " · " + (s.skills[key]?.total || 0) + " responses")),
          ["Timed","Guided","Practice"].map(mode=>{
            const scores=Object.values(s.firstScores||{}).filter(x=>x.mode===mode);
            if (!scores.length) return null;
            return h("p",null,mode+" · first attempts on written tasks · "+scores.reduce((a,x)=>a+x.points,0)+"/"+scores.reduce((a,x)=>a+x.max,0)+" raw points");
          }),
          Object.entries(s.practice || {}).map(([title, r]) => h("p", null, title + " · " + r.points + "/" + r.max + " points in " + r.attempts + " attempts"))),
        days !== null && days >= 0 ? h("p",{class:"panel"}, v.fresh + " new cards left · " + (s.settings.newPerDay ? "about " + Math.ceil(v.fresh / s.settings.newPerDay) + " study days at your current pace. " : "new cards paused. ") +
          (days > 14 ? "Use the A1-Modellsatz above for your first timed check." : days > 7 ? "Use the first official practice set this week." : "Use your last fresh set under time, then review missed items.")) : null
      )
    );
  }

  function fact(label, value, sub) {
    return h("div", null, h("div", { class: "label" }, label), h("div", { class: "mono", style: { fontSize: "22px", fontWeight: 600 } }, value), h("div", { class: "muted small" }, sub));
  }

  // ---------- Prüfung ----------
  function renderGuide(main) {
    const s = getState();
    const backupBox = h("textarea", { id: "backup-text", "aria-label":"Progress backup", spellcheck: "false", placeholder: "Paste a backup here to restore it", style: { minHeight: "120px", fontFamily: "var(--font-mono)", fontSize: "13px" } });
    const backupMsg = h("span", { class: "muted small",role:"status" });
    function download() {
      const file = new Blob([JSON.stringify(getState())],{type:"application/json"});
      const url = URL.createObjectURL(file);
      h("a",{href:url,download:"goethe-a1-"+new Date().toISOString().slice(0,10)+".json"}).click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    }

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

    const { tts } = window.A1;
    const voiceStatus = h("span", { role: "status", class: "small" });
    const sample = [
      { voice: "f", text: "Guten Tag! Wie heißen Sie?" },
      { voice: "m", text: "Ich heiße Markus. Und Sie?" },
    ];
    function preview(kind) {
      voiceStatus.textContent = "Loading voices…";
      tts.speakLines(sample.filter((line) => !kind || line.voice === kind), {
        onVoice: (name) => { voiceStatus.textContent = name; },
        onError: (message) => { voiceStatus.textContent = message; },
      });
    }
    function voiceSelect(id, label, key, kind) {
      const current = getState().settings[key];
      const resolved = tts.voiceFor(kind);
      const missing = current && !resolved;
      return h("label", { class: "field" },
        h("span", { class: "label" }, label),
        h("select", {
          id,
          onchange: (e) => {
            getState().settings[key] = e.target.value;
            save();
            renderVoices();
            preview(kind);
          },
        },
          h("option", { value: "", selected: !current }, "Automatic" + (!current && resolved ? " · " + resolved.name : "")),
          missing ? h("option", { value: current, selected: true }, current + " · unavailable") : null,
          tts.listVoices().map((v) => h("option", { value: v.name, selected: current === v.name },
            v.name + (v.localService ? "" : " · online") + (tts.isRobotic(v) ? " · robotic" : "")))),
        missing ? h("span", { role: "alert", class: "feedback bad" },
          current + " unavailable. Reinstall it or choose another voice. Your selection is saved.") : null);
    }

    function renderVoices() {
      add(clear(voiceBox),
        voiceSelect("voice-main", "German voice (main)", "voice", "f"),
        voiceSelect("voice-second", "German voice (second speaker in dialogues)", "voiceM", "m"),
        !tts.hasVoices() ? h("p", { class: "feedback bad" }, "No German voice available. Install a German system voice or try another browser.") :
          tts.voiceFor("f") === tts.voiceFor("m") && tts.voiceFor("f") ?
            h("p", { class: "small" }, "Both speakers use the same voice.") : null);
    }
    tts.ensureVoices().then(renderVoices);
    if (tts.supported()) {
      window.speechSynthesis.addEventListener("voiceschanged", renderVoices);
      window.A1.onLeave(() => window.speechSynthesis.removeEventListener?.("voiceschanged", renderVoices));
    }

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

        if (!parsed || typeof parsed !== "object" || !parsed.settings || !Array.isArray(parsed.mocks) || !parsed.mocks.every(m=>m && Number.isFinite(m.total) && Number.isFinite(m.at)) || !parsed.cards || !parsed.days) throw new Error("Not a backup");

        if (getState().mocks.length && localStorage.getItem("goethe-a1-v1") && !confirm("Replace saved progress with this backup? Download your current backup first.")) return;
        replaceState(parsed);
        renderVoices();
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
        h("div", { class: "section-head" }, h("span", { class: "label" }, "Goethe-Zertifikat A1: Start Deutsch 1"), h("h1", null, "How the exam works"), h("p", { class: "muted" }, "Four parts, 65 minutes without breaks for the written exam plus about 15 minutes for group speaking. After listening, use 45 minutes for reading and writing in either order. On paper reserve about five minutes within listening and five within the remaining time to transfer answers. You need 60 of 100 points overall. There is no minimum per part, but you must take all four, and if you fail you retake everything.")),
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
          h("p", null, "Take the official Modellsatz now. Save the two practice sets for timed checks. Aim for 75 twice as a personal buffer. The audio and examiners sound a bit different from a computer voice, so it is the best final check."),
          h(
            "ul",
            { style: { margin: 0, paddingLeft: "20px" } },
            h("li", null, h("a", { href: "https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html", target: "_blank", rel: "noopener" }, "Übungsmaterialien (Modellsatz, 2 Übungssätze, audio, speaking video)")),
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
          h("div", { class: "row" },
            h("button", { class: "ghost", onclick: () => preview("f") }, "▶ Test main voice"),
            h("button", { class: "ghost", onclick: () => preview("m") }, "▶ Test second voice"),
            h("button", { class: "ghost", onclick: () => preview() }, "▶ Test dialogue"),
            voiceStatus)
        ),
        window.A1.coach.settings(),
        h(
          "div",
          { class: "panel stack" },
          h("div", { class: "panel-head" }, h("h3", null, "Backup"), h("span", { class: "label" }, "progress lives in this browser")),
          h("p", { class: "small muted" }, "Progress is saved for this browser and site only. Backups include your profile, scores and saved written responses. Copy a backup now and then, and paste it here on another device or browser to continue there."),
          h("div", { class: "row" }, h("button", { onclick: copy }, "Copy backup"), h("button", { class: "ghost", onclick: restore }, "Restore from text below")),
          h("button",{onclick:download},"Download backup"),
          h("label",{class:"field"},"Load backup into text box",h("input",{type:"file",accept:".json",onchange:async e=>{
            const file=e.target.files[0];
            if (file) backupBox.value=await file.text();
          }})),
          backupMsg,
          backupBox,
          Object.entries(s.flags||{}).map(([id,rows])=>h("div", {class:"panel"},
            h("b",null,"Flagged form "+id),rows.map(line=>h("p",null,line)),
            h("button",{onclick:e=>{delete s.flags[id];save();e.currentTarget.parentElement.remove();}},"Dismiss")))
        )
      )
    );
  }

  window.A1.skillOfTheDay = skillOfTheDay;
  route("heute", renderToday);
  route("pruefung", renderGuide);
})();
