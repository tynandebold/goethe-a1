/* Practice by exam part: Hören, Lesen, Schreiben, Sprechen. */
(function () {
  const { h, add, clear, shuffle, pick, getState, save, recordSkill, markTask, route, tts, speakButton, items } = window.A1;

  const { rotation } = window.A1;
  const HL = () => window.A1_EXAM_HL || {};
  const SS = () => window.A1_EXAM_SS || {};

  // Unseen first, then previously wrong, then previously right.
  function prioritize(list) {
    const seen = getState().seen;
    const rank = (it) => (seen[it.id] === undefined ? 0 : seen[it.id] === 0 ? 1 : 2);

    return shuffle(list).sort((a, b) => rank(a) - rank(b));
  }

  function progressLine(list) {
    const seen = getState().seen;
    const done = list.filter((it) => seen[it.id] !== undefined).length;
    const right = list.filter((it) => seen[it.id] === 1).length;

    return `${done}/${list.length} done · ${right} right`;
  }

  function header(label, title, intro) {
    return h("div", { class: "section-head" }, h("span", { class: "label" }, label), h("h1", null, title), intro ? h("p", { class: "muted" }, intro) : null);
  }

  function partList(main, parts) {
    return h(
      "div",
      { class: "list" },
      parts.map((p) =>
        h(
          "a",
          { class: "list-row list-link", href: location.hash || "#", onclick: (e) => { e.preventDefault(); p.open(main); } },
          h("div", null, h("div", { class: "list-title" }, h("b", null, p.title)), h("div", { class: "muted small" }, p.desc)),
          h("span", { class: "chip" }, p.meta)
        )
      )
    );
  }

  // Runs items one by one with a Next button.
  function session(main, { skill, title, list, render, back }) {
    const rotating = skill === "hoeren" || skill === "lesen";
    const queue = rotating ? list.slice() : prioritize(list);
    let i = 0;
    let right = 0;
    let total = 0;

    const show = () => {
      tts.stop();

      if (i >= queue.length) {
        add(clear(main), h("div", { class: "panel stack" }, h("span", { class: "label" }, title), h("h2", null, "You have worked through every task here"), h("p", null, `Score this session: ${right}/${total}. Fresh tasks and missed items get priority.`), h("div", { class: "row" }, h("button", { class: "primary", onclick: back }, "Back"))));

        return;
      }

      if (rotating) {
        const chosen = rotation.pick(queue.slice(i))[0];
        const j = queue.indexOf(chosen);
        [queue[i],queue[j]] = [chosen,queue[i]];
        rotation.show(chosen);
      }
      const item = rotating ? rotation.prepare(queue[i]) : queue[i];
      (getState().exposed ??= {})[item.id] = true;
      save();
      const nextBtn = h("button", { class: "primary", hidden: true, onclick: () => { i += 1; show(); } }, "Next task →");
      let answeredParts = 0, earned = 0, possible = 0;

      const r = render(item, {
        exam: false,
        onAnswer: (ok, points = Number(ok), max = 1) => {
          const stats = getState().practice ??= {};
          const row = stats[title] ??= {points:0, max:0, attempts:0};
          earned += points;
          possible += max;
          row.points += points;
          row.max += max;
          row.attempts++;
          answeredParts += 1;
          total += 1;

          if (ok) right += 1;

          recordSkill(skill, ok, r && r.max === answeredParts ? item.id : null);

          if (!r || answeredParts >= r.max) {
            const first = getState().firstScores ??= {};
            first[item.id] ??= {points:earned, max:possible, mode:"Practice", at:Date.now()};
            markTask(skill);
            getState().seen[item.id] = r.score() === r.max ? 1 : 0;
            save();
            nextBtn.hidden = false;
          }
        },
      });

      add(clear(main), 
        h(
          "div",
          { class: "stack" },
          h("div", { class: "row-between" }, h("button", { class: "quiet", onclick: back }, "← Back"), h("span", { class: "label" }, `${title} · ${i + 1}/${queue.length} · ${right}/${total} right`)),
          h("div", { class: "panel" }, r.el),
          h("div", { class: "row" }, nextBtn, h("button", { class: "quiet", onclick: () => { i += 1; show(); } }, "Skip"))
        )
      );
    };

    show();
  }

  // ---------- Hören ----------
  function officialListening() {
    const base="https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/";
    const link=(href,label)=>h("a",{href,target:"_blank",rel:"noopener"},label);
    const recordings=["modellsatz","uebungssatz01","uebungssatz02"].map((file,i)=>{
      const title=["Modellsatz","Übungssatz 01","Übungssatz 02"][i];
      const audio=h("audio",{controls:true,preload:"none","aria-label":title,
        src:"https://goethemp4s.akamaized.net/resources/files/mp430/pruefungstraining_"+(i+1)+"_hoeren_a1_erwachsene.mp4"});
      const status=h("span",{role:"status",class:"small muted"});
      audio.onplay=()=>{
        tts.stop();
        for (const other of document.querySelectorAll("audio")) if(other!==audio) other.pause();
      };
      audio.onerror=()=>{ status.textContent="Recording unavailable here. Use the Goethe link below."; };
      return h("div",{class:"stack-sm"},link(base+"sd_1_"+file+".pdf",title+" · question paper ↗"),audio,status);
    });
    return h("details",{class:"panel stack"},h("summary",null,"Official listening · three Goethe papers"),
      h("p",null,"Open the matching paper first. Play the recording straight through, including the pauses. Save sets 01 and 02 for fresh timed checks. Streaming connects to Goethe’s media host."),
      recordings,link("https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html","Goethe-Institut recordings and speaking video ↗"));
  }

  function renderHoeren(main) {
    const d = HL();
    const back = () => renderHoeren(main);
    const tip = tts.supported() ? null : h("div", { class: "feedback bad" }, "This browser has no speech output. Open the app in Chrome, Safari or Edge for listening practice.");
    const parts = [
      { title: "Teil 1 · Short conversations", desc: "6 in the exam. Heard twice. Pick a, b or c.", meta: progressLine(d.hoeren1 || []) + " · " + rotation.count(d.hoeren1), open: () => session(main, { skill: "hoeren", title: "Hören Teil 1", list: d.hoeren1, render: (it, o) => items.hoeren(it, 1, o), back }) },
      { title: "Teil 2 · Announcements", desc: "4 in the exam. Heard ONCE. Richtig or Falsch.", meta: progressLine(d.hoeren2 || []) + " · " + rotation.count(d.hoeren2), open: () => session(main, { skill: "hoeren", title: "Hören Teil 2", list: d.hoeren2, render: (it, o) => items.hoeren(it, 2, o), back }) },
      { title: "Teil 3 · Phone messages", desc: "5 in the exam. Heard twice. Pick a, b or c.", meta: progressLine(d.hoeren3 || []) + " · " + rotation.count(d.hoeren3), open: () => session(main, { skill: "hoeren", title: "Hören Teil 3", list: d.hoeren3, render: (it, o) => items.hoeren(it, 3, o), back }) },
    ];

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        header("Hören · 15 points · about 20 minutes", "Listening", "Read the question before you press play, so you know what to listen for. Wrong options are usually mentioned in the audio too: listen for the change (\"Nein, nicht um neun, um zehn\")."),
        h("b", null, rotation.summary("hoeren")),
        tip,
        officialListening(),
        partList(main, parts),
        h("div", { class: "panel stack-sm" }, h("span", { class: "label" }, "Warm-up"), h("p", null, "Times, prices and numbers decide most answers. A round of the numbers drill before listening practice helps."), h("div", { class: "row" }, h("a", { class: "btn", href: "#zahlen" }, "Open Zahlen drill")))
      )
    );
  }

  // ---------- Lesen ----------
  function renderLesen(main) {
    const d = HL();
    const back = () => renderLesen(main);
    const parts = [
      { title: "Teil 1 · Emails and notes", desc: "2 texts, 5 statements. Richtig or Falsch.", meta: progressLine(d.lesen1 || []) + " · " + rotation.count(d.lesen1), open: () => session(main, { skill: "lesen", title: "Lesen Teil 1", list: d.lesen1, render: (it, o) => items.lesen({...it,statements:shuffle(it.statements)}, 1, o), back }) },
      { title: "Teil 2 · Ads and websites", desc: "5 situations. Which ad fits, a or b?", meta: progressLine(d.lesen2 || []) + " · " + rotation.count(d.lesen2), open: () => session(main, { skill: "lesen", title: "Lesen Teil 2", list: d.lesen2, render: (it, o) => items.lesen(it, 2, o), back }) },
      { title: "Teil 3 · Signs and notices", desc: "5 signs. Richtig or Falsch.", meta: progressLine(d.lesen3 || []) + " · " + rotation.count(d.lesen3), open: () => session(main, { skill: "lesen", title: "Lesen Teil 3", list: d.lesen3, render: (it, o) => items.lesen(it, 3, o), back }) },
    ];

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        header("Lesen · 15 points · 25 minutes", "Reading", "You don't need every word. Read the statement first, find the matching sentence, then compare details: days, times, who does what. Watch for nicht, kein, nur, schon, noch."),
        h("b", null, rotation.summary("lesen")),
        partList(main, parts)
      )
    );
  }

  // ---------- Schreiben ----------
  function renderSchreiben(main) {
    const d = SS();
    const back = () => renderSchreiben(main);
    const parts = [
      {
        title: "Teil 1 · Fill in a form",
        desc: "Read about a person, fill 5 gaps. 5 points.",
        meta: progressLine(d.schreiben1 || []),
        open: () => session(main, { skill: "schreiben", title: "Schreiben Teil 1", list: d.schreiben1, render: (it, o) => wrapScore(items.form(it, o), o), back }),
      },
      {
        title: "Teil 2 · Write a short message",
        desc: "About 30 words covering 3 points. 10 points.",
        meta: progressLine(d.schreiben2 || []),
        open: () => session(main, { skill: "schreiben", title: "Schreiben Teil 2", list: d.schreiben2, render: (it, o) => wrapScore(items.message(it, o), o), back }),
      },
    ];

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        header("Schreiben · 15 points · 20 minutes", "Writing", "Teil 2 is scored on content: each of the three points earns up to 3 points, so answering all three in simple sentences beats one perfect sentence. Use the same structure every time: greeting, point 1, point 2, point 3, closing."),
        partList(main, parts),
        h(
          "div",
          { class: "panel stack-sm" },
          h("span", { class: "label" }, "Template you can memorize"),
          h("div", { class: "doc" }, "Liebe Anna, / Lieber Tom,\n(1) Es tut mir leid, aber ... / Vielen Dank für ...\n(2) Ich habe ... / Ich muss ...\n(3) Hast du am ... Zeit? / Kannst du ...?\nViele Grüße\n[Name]\n\nFormal: Sehr geehrte Frau Weber, / Sehr geehrter Herr Klein,\n... Mit freundlichen Grüßen")
        )
      )
    );
  }

  // Form and message are scored as one unit, so map their single onAnswer(ok, score, max) to the session.
  function wrapScore(r, o) {
    const wrapped = Object.assign({}, r, { max: 1, score: () => (r.score() >= r.max * 0.6 ? 1 : 0) });

    return wrapped;
  }

  // ---------- Sprechen ----------
  const PROFILE_FIELDS = [
    ["name", "Name?", "Name", "Alex Miller"],
    ["alter", "Alter?", "Age", "34"],
    ["land", "Land?", "Country (with article if needed: den USA, der Türkei, der Schweiz)", "den USA"],
    ["wohnort", "Wohnort?", "City / neighborhood", "Berlin, in Neukölln"],
    ["sprachen", "Sprachen?", "Languages", "Englisch und ein bisschen Deutsch"],
    ["beruf", "Beruf?", "Job (no article: Ingenieur, Designerin)", "Designer"],
    ["hobby", "Hobby?", "Hobby", "Fotografieren"],
  ];

  function introText(profile) {
    const t = (SS().sprechen1 || {}).templates || {};
    const lines = PROFILE_FIELDS.filter(([key]) => profile[key]).map(([key, kw]) => (t[kw] || "{" + key + "}").replace("{" + key + "}", profile[key]));

    return lines.join(" ");
  }

  function renderTeil1(main) {
    const s = getState();
    const profile = s.profile;
    const d = SS().sprechen1 || { keywords: [], followups: [] };
    const out = h("div", { class: "doc" });
    const spellOut = window.A1.zahlen ? window.A1.zahlen.spellOut : (x) => x;

    const update = () => {
      const text = introText(profile);

      out.textContent = text || "Fill in the fields to build your introduction.";
      spellBtn.textContent = `▶ Hear "${familyName()}" spelled in German`;
    };

    const fields = PROFILE_FIELDS.map(([key, kw, label, ph]) => {
      const input = h("input", { id: `profile-${key}`, type: "text", value: profile[key] || "", placeholder: ph });

      input.addEventListener("input", () => {
        profile[key] = input.value.trim();
        save();
        update();
      });

      return h("label", { class: "field" }, h("span", { class: "label" }, `${kw} · ${label}`), input);
    });

    const familyName = () => (profile.name || "Miller").trim().split(/\s+/).pop();
    const spellBtn = h("button", { class: "ghost", id: "spell-name", onclick: () => tts.speak(spellOut(familyName())) });

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("button", { class: "quiet", style: { alignSelf: "flex-start" }, onclick: () => renderSprechen(main) }, "← Sprechen"),
        window.A1.coach.practice([["Introduce yourself · " + d.keywords.join(", "), 1], ["Spell a word", 1], ["Say a number", 1]], { examples: [d.sample, "M-I-L-L-E-R", "Meine Hausnummer ist zwölf."] }),
        header("Sprechen Teil 1 · 3 points", "Introduce yourself", "You get cards with seven keywords. Say one sentence for each. Then the examiner asks you to spell something and say a number. Be ready for a different spelling or number prompt."),
        h("div", { class: "grid-2" }, fields),
        h("div", { class: "panel stack-sm" }, h("div", { class: "row-between" }, h("span", { class: "label" }, "Your introduction"), speakButton(() => introText(profile) || d.sample)), out),
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "Practice with only the keywords"),
          h("div", { class: "row" }, (d.keywords || []).map((k) => h("span", { class: "topic-card", style: { minWidth: "auto", padding: "10px 14px" } }, k))),
          h("p", { class: "small muted" }, "Cover the text above and say your introduction out loud from these cards. Aim for about 30 seconds.")
        ),
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "The examiner's follow-up questions"),
          (d.followups || []).map((f, idx) =>
            h(
              "div",
              { class: "stack-sm", style: { paddingBottom: "12px", borderBottom: "1px solid var(--rule)" } },
              h("div", { class: "row-between" }, h("b", null, f.q), speakButton(f.q, { voice: "m" })),
              h("div", { class: "small muted" }, f.tip),
              idx === 0 ? h("div", { class: "row" }, spellBtn) : null
            )
          )
        )
      )
    );
    update();
  }

  function renderTeil2(main) {
    const themes = SS().sprechen2 || [];
    const theme = pick(themes);
    const [mine, partner] = shuffle(theme.cards);
    const stage = h("div", { class: "stack" });

    const step2 = () => {
      const reveal = h("div");

      add(stage, 
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "Step 2 · Your partner asks you"),
          h("p", {lang:"de"}, partner.q),
          h("div", { class: "row" }, h("button", { class: "primary", onclick: () => tts.speak(partner.q, { voice: "m" }) }, "▶ Hear the question"), null),
          h("p", { class: "small muted" }, "Answer out loud in a full sentence, then compare."),
          h("div", { class: "row" }, h("button", { onclick: (e) => { e.currentTarget.disabled = true; add(reveal, h("div", { class: "feedback stack-sm" }, h("div", null, h("b", null, "Q: "), partner.q), h("div", null, h("b", null, "A: "), partner.a, " ", speakButton(partner.a)), h("div", { class: "small muted" }, partner.en)), rate()); } }, "Show sample answer")),
          reveal
        )
      );
    };

    const rate = () =>
      h(
        "div",
        { class: "row" },
        h("span", { class: "label" }, "Did you manage?"),
        h("button", { class: "ghost", onclick: (e) => { recordSkill("sprechen", true); markTask("sprechen"); e.currentTarget.parentElement.replaceWith(h("span", { class: "chip ok" }, "logged")); } }, "Yes"),
        h("button", { class: "ghost", onclick: (e) => { recordSkill("sprechen", false); markTask("sprechen"); e.currentTarget.parentElement.replaceWith(h("span", { class: "chip bad" }, "logged")); } }, "Not yet")
      );

    step2();
    const firstReveal = h("div");

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("button", { class: "quiet", style: { alignSelf: "flex-start" }, onclick: () => renderSprechen(main) }, "← Sprechen"),
        window.A1.coach.practice([["Ask about " + theme.thema + " using " + mine.word, 2], ["Answer · " + partner.q, 1]], { examples: ["Your question · " + mine.q, "Your answer to „" + partner.q + "“ · " + partner.a] }),
        header("Sprechen Teil 2 · 6 points", "Ask and answer", "Ask one question on the topic using your card. Then answer the different question in step 2. Record only your own two lines."),
        theme.note ? h("p", { class: "small muted" }, theme.note) : null,
        h("div", { class: "row" }, h("div", { class: "topic-card" }, h("span", { class: "label" }, `Thema: ${theme.thema}`), h("div", { class: "w" }, mine.word))),
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "Step 1 · Ask a question with this word"),
          h("p", { class: "small muted" }, "Say it out loud. W-question (Was, Wann, Wo, Wie oft ...) or yes/no question (verb first)."),
          h("div", { class: "row" }, h("button", { class: "primary", onclick: (e) => { e.currentTarget.disabled = true; add(firstReveal, h("div", { class: "feedback stack-sm" }, h("div", null, h("b", null, "Sample: "), mine.q, " ", speakButton(mine.q)), h("div", { class: "small muted" }, mine.en)), rate()); } }, "Show sample question")),
          firstReveal
        ),
        stage,
        h("div", { class: "row" }, h("button", { onclick: () => renderTeil2(main) }, "New card"), h("span", { class: "muted small" }, SS().sprechen2Note || ""))
      )
    );
  }

  function followUp(){
    const reply=pick(["Das geht leider nicht.", "Wie bitte? Noch einmal, bitte.", "Tut mir leid, ich habe gerade keine Zeit.", "Entschuldigung, was genau?"]);
    const fallback=h("span",{role:"status"});
    return h("details",{class:"panel stack-sm"},
      h("summary",null,"Optional · practise a follow-up after recording"),
      h("p",null,"This extra reply is ungraded. Leave it out of your transcript."),
      h("p",{lang:"de"},reply),
      h("button",{class:"ghost",onclick:async e=>{
        const b=e.currentTarget;
        b.disabled=true;
        const ok=await tts.speak(reply,{voice:"m"});
        b.disabled=false;
        fallback.textContent=ok?"Answer politely or repeat your request.":reply;
      }},"Hear partner’s reply"),fallback);
  }

  function renderTeil3(main) {
    const cards = SS().sprechen3 || [];
    const [mine, partner] = shuffle(cards);
    const reveal1 = h("div");
    const reveal2 = h("div");
    const wordHint = h("span", { class: "muted", hidden: true }, mine.label);

    const rate = () =>
      h(
        "div",
        { class: "row" },
        h("span", { class: "label" }, "Did you manage?"),
        h("button", { class: "ghost", onclick: (e) => { recordSkill("sprechen", true); markTask("sprechen"); e.currentTarget.parentElement.replaceWith(h("span", { class: "chip ok" }, "logged")); } }, "Yes"),
        h("button", { class: "ghost", onclick: (e) => { recordSkill("sprechen", false); markTask("sprechen"); e.currentTarget.parentElement.replaceWith(h("span", { class: "chip bad" }, "logged")); } }, "Not yet")
      );

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("button", { class: "quiet", style: { alignSelf: "flex-start" }, onclick: () => renderSprechen(main) }, "← Sprechen"),
        window.A1.coach.practice([["Make a polite request · " + mine.label, 2], ["React to " + partner.request, 1]], { examples: ["Your request · " + mine.request, "Your reaction to „" + partner.request + "“ · " + partner.response] }),
        header("Sprechen Teil 3 · 6 points", "Make a request", "You get a picture card. Ask your partner for something, or to do something, politely. Then react to your partner's request. \"Können Sie bitte ...?\" or \"Ich hätte gern ...\" works for almost every card."),
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "Step 1 · Your card: make a request"),
          h("div", { class: "row" }, h("div", { class: "emoji-card", role: "img", "aria-label": "picture card" }, mine.icon), h("div", { class: "stack-sm" }, h("button", { class: "ghost", onclick: () => (wordHint.hidden = false) }, "Show the word"), wordHint)),
          h("div", { class: "row" }, h("button", { class: "primary", onclick: (e) => { e.currentTarget.disabled = true; add(reveal1, h("div", { class: "feedback stack-sm" }, h("div", null, h("b", null, "Sample: "), mine.request, " ", speakButton(mine.request)), mine.alt ? h("div", null, h("b", null, "du-form: "), mine.alt) : null, h("div", { class: "small muted" }, `${mine.label} · ${mine.en}`)), rate()); } }, "Show sample request")),
          reveal1
        ),
        h(
          "div",
          { class: "panel stack" },
          h("span", { class: "label" }, "Step 2 · Your partner asks you"),
          h("p", {lang:"de"}, partner.request),
          h("div", { class: "row" }, h("button", { class: "primary", onclick: () => tts.speak(partner.request, { voice: "m" }) }, "▶ Hear the request"), null),
          h("p", { class: "small muted" }, "Answer this new request. You can agree, politely refuse or ask for clarification."),
          h("div", { class: "row" }, h("button", { onclick: (e) => { e.currentTarget.disabled = true; add(reveal2, h("div", { class: "feedback stack-sm" }, h("div", null, h("b", null, "Request: "), partner.request), h("div", null, h("b", null, "Reaction: "), partner.response), h("div", { class: "small muted" }, "Saying no is fine too: Nein, tut mir leid, ich habe leider keinen ...")), rate()); } }, "Show sample reaction")),
          reveal2
        ),
        followUp(),
        h("div", { class: "row" }, h("button", { onclick: () => renderTeil3(main) }, "New cards"))
      )
    );
  }

  function renderPhrases(main) {
    const phrases = SS().phrases || [];

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h("button", { class: "quiet", style: { alignSelf: "flex-start" }, onclick: () => renderSprechen(main) }, "← Sprechen"),
        header("Sprechen · survival kit", "Phrases that save you", "If you don't understand in the exam, ask. Asking politely in German is communication, and it does not cost points."),
        h("div", { class: "list" }, phrases.map((p) => h("div", { class: "list-row" }, h("div", null, h("b", null, p.de), h("div", { class: "muted small" }, `${p.en}${p.use ? " · " + p.use : ""}`)), speakButton(p.de))))
      )
    );
  }

  function renderSprechen(main) {
    const parts = [
      { title: "Teil 1 · Introduce yourself", desc: "Build and memorize your personal introduction. Spelling and numbers.", meta: getState().profile.name ? "intro ready" : "start here", open: () => renderTeil1(main) },
      { title: "Teil 2 · Ask and answer", desc: "Topic card + word. Ask a question, answer one.", meta: `${(SS().sprechen2 || []).length} topics`, open: () => renderTeil2(main) },
      { title: "Teil 3 · Make a request", desc: "Picture card. Ask politely, react to a request.", meta: `${(SS().sprechen3 || []).length} cards`, open: () => renderTeil3(main) },
      { title: "Survival phrases", desc: "Wie bitte? Noch einmal, bitte. Langsamer, bitte.", meta: `${(SS().phrases || []).length} phrases`, open: () => renderPhrases(main) },
    ];

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        header("Sprechen · 15 points · about 15 minutes, in a group", "Speaking", "Speak out loud every time, even alone. The exam is in a small group with no preparation time, so the goal is quick, automatic sentences. Living in Berlin helps: try one request a day at the Bäckerei or the Späti."),
        partList(main, parts)
      )
    );
  }

  window.A1.practice = { followUp, renderTeil1, renderTeil2, renderTeil3, introText };
  route("hoeren", renderHoeren);
  route("lesen", renderLesen);
  route("schreiben", renderSchreiben);
  route("sprechen", renderSprechen);
})();
