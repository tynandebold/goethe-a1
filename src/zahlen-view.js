/* Zahlen & Zeit: listening drills generated on the fly (numbers, times, prices, phone numbers, spelling, days). */
(function () {
  const { h, add, clear, pick, normalize, recordSkill, markTask, route, tts } = window.A1;

  const ONES = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  const TENS = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];

  function numberWord(n) {
    if (n < 20) return ONES[n];

    if (n < 100) {
      const one = n % 10;
      const ten = TENS[Math.floor(n / 10)];

      if (one === 0) return ten;

      return `${one === 1 ? "ein" : ONES[one]}und${ten}`;
    }

    if (n < 1000) {
      const hundreds = Math.floor(n / 100);
      const rest = n % 100;
      const head = `${hundreds === 1 ? "ein" : ONES[hundreds]}hundert`;

      return rest === 0 ? head : head + numberWord(rest);
    }

    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    const head = `${thousands === 1 ? "ein" : numberWord(thousands)}tausend`;

    return rest === 0 ? head : head + numberWord(rest);
  }

  // Article-agnostic form used for clock times: "ein Uhr" not "eins Uhr".
  function hourWord(n) {
    return n === 1 ? "ein" : numberWord(n);
  }

  function hourColloquial(n) {
    const x = ((n + 11) % 12) + 1;

    return x === 1 ? "eins" : numberWord(x);
  }

  const pad = (n) => String(n).padStart(2, "0");

  const ALPHABET = {
    a: "A", b: "Be", c: "Ze", d: "De", e: "E", f: "Eff", g: "Ge", h: "Ha", i: "I", j: "Jott", k: "Ka", l: "Ell", m: "Emm", n: "Enn", o: "O", p: "Pe", q: "Ku", r: "Err", s: "Ess", t: "Te", u: "U", v: "Fau", w: "We", x: "Iks", y: "Ypsilon", z: "Zett", "ä": "A Umlaut", "ö": "O Umlaut", "ü": "U Umlaut", "ß": "Eszett",
  };

  function spellOut(word) {
    return word
      .toLowerCase()
      .split("")
      .map((ch) => ALPHABET[ch] || ch)
      .join(", ");
  }

  const SPELL_WORDS = ["Schmidt", "Müller", "Becker", "Weber", "Wagner", "Köhler", "Jung", "Fischer", "Vogel", "Schulz", "Hoffmann", "Krüger", "Zimmermann", "Braun", "Wolf", "Kaiser", "Lorenz", "Yilmaz", "Novak", "Quast", "Pankow", "Wedding", "Neukölln", "Spandau", "Köpenick", "Moabit", "Treptow", "Steglitz", "Marzahn", "Lichtenberg"];
  const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
  const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const ORDINAL_DAT = ["", "ersten", "zweiten", "dritten", "vierten", "fünften", "sechsten", "siebten", "achten", "neunten", "zehnten", "elften", "zwölften", "dreizehnten", "vierzehnten", "fünfzehnten", "sechzehnten", "siebzehnten", "achtzehnten", "neunzehnten", "zwanzigsten", "einundzwanzigsten", "zweiundzwanzigsten", "dreiundzwanzigsten", "vierundzwanzigsten", "fünfundzwanzigsten", "sechsundzwanzigsten", "siebenundzwanzigsten", "achtundzwanzigsten", "neunundzwanzigsten", "dreißigsten", "einunddreißigsten"];

  function timeAnswers(hh, mm) {
    const out = [`${hh}:${pad(mm)}`, `${pad(hh)}:${pad(mm)}`];

    return out.concat(out.map((t) => t.replace(":", ".")));
  }

  // Each generator returns { say, answers, shown, hint }.
  const MODES = {
    zahlen: {
      title: "Numbers",
      prompt: "Type the number you hear (digits).",
      gen() {
        const range = pick([[0, 20], [20, 100], [20, 100], [100, 1000], [1000, 2100]]);
        const n = range[0] + Math.floor(Math.random() * (range[1] - range[0]));

        return { say: numberWord(n), answers: [String(n)], shown: `${n} = ${numberWord(n)}`, hint: "German says the ones before the tens: 47 = sieben-und-vierzig." };
      },
    },
    uhrzeit: {
      title: "Clock times",
      prompt: "Use the exact 24-hour time for timetables (14:30). For informal times either half of the day works.",
      gen() {
        const colloquial = Math.random() < 0.5;
        const hh = Math.floor(Math.random() * 24);

        if (!colloquial) {
          const mm = pick([0, 5, 10, 15, 20, 30, 40, 45, 50, 55]);
          const say = mm === 0 ? `Es ist ${hourWord(hh)} Uhr.` : `Es ist ${hourWord(hh)} Uhr ${numberWord(mm)}.`;

          return { say, answers: timeAnswers(hh, mm), shown: `${pad(hh)}:${pad(mm)} · ${say}`, hint: "Official time: hour + Uhr + minutes (24-hour clock, used for trains and appointments)." };
        }

        const kind = pick(["halb", "viertel nach", "viertel vor", "nach", "vor", "voll"]);
        const base = (hh % 12) + 1;
        let say;
        let h;
        let mm;

        if (kind === "halb") {
          h = base - 1;
          mm = 30;
          say = `Es ist halb ${hourColloquial(base)}.`;
        } else if (kind === "viertel nach") {
          h = base;
          mm = 15;
          say = `Es ist Viertel nach ${hourColloquial(base)}.`;
        } else if (kind === "viertel vor") {
          h = base - 1;
          mm = 45;
          say = `Es ist Viertel vor ${hourColloquial(base)}.`;
        } else if (kind === "nach") {
          h = base;
          mm = pick([5, 10, 20]);
          say = `Es ist ${numberWord(mm)} nach ${hourColloquial(base)}.`;
        } else if (kind === "vor") {
          h = base - 1;
          mm = 60 - pick([5, 10, 20]);
          say = `Es ist ${numberWord(60 - mm)} vor ${hourColloquial(base)}.`;
        } else {
          h = base;
          mm = 0;
          say = `Es ist ${hourWord(base)} Uhr.`;
        }

        const hhNorm = ((h % 12) + 12) % 12;
        const answers = timeAnswers(hhNorm, mm).concat(timeAnswers(hhNorm + 12, mm));
        const shownH = hhNorm === 0 ? 12 : hhNorm;

        return { say, answers, shown: `${shownH}:${pad(mm)} · ${say}`, hint: "halb drei = 2:30 (half way TO three). Viertel vor drei = 2:45." };
      },
    },
    preise: {
      title: "Prices",
      prompt: "Type the price you hear, like 3,50.",
      gen() {
        const euros = pick([0, 1, 2, 3, 4, 5, 7, 9, 12, 15, 19, 24, 39, 49, 89, 120]);
        // A price of 0 euros needs cents, or the drill would say "null Cent".
        const cents = euros === 0 ? pick([10, 20, 50, 80, 95, 99, 49, 75]) : pick([0, 0, 10, 20, 50, 80, 95, 99, 49, 75]);
        let say;

        if (euros === 0) {
          say = `${numberWord(cents)} Cent`;
        } else {
          say = `${euros === 1 ? "ein" : numberWord(euros)} Euro${cents ? " " + numberWord(cents) : ""}`;
        }

        const main = `${euros},${pad(cents)}`;
        const answers = [main, main.replace(",", "."), `${euros}`, `${euros}€`, `${main}€`, `${main} €`, `${euros} euro`].filter((a) => cents === 0 || !/^\d+(€| euro)?$/.test(a));

        if (euros === 0) answers.push(`0,${pad(cents)}`, `0.${pad(cents)}`, `${cents}`, `${cents} cent`);

        return { say: `Das kostet ${say}.`, answers, shown: `${main} € · ${say}`, hint: "Euro first, then cents: drei Euro fünfzig = 3,50 €." };
      },
    },
    telefon: {
      title: "Phone numbers",
      prompt: "Type the digits you hear, without spaces.",
      gen() {
        const digits = "0" + Array.from({ length: 6 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 10)).join("");
        const say = digits
          .split("")
          .map((d) => (d === "2" ? "zwo" : numberWord(Number(d))))
          .join(", ");

        return { say: `Meine Nummer ist ${say}.`, answers: [digits], shown: `${digits}`, hint: "On the phone, 2 is often zwo (so it does not sound like drei)." };
      },
      check(input, answers) {
        return answers.includes(input.replace(/[\s\-/]/g, ""));
      },
    },
    buchstabieren: {
      title: "Spelling",
      prompt: "Type the word that is spelled out.",
      gen() {
        const word = pick(SPELL_WORDS);

        return { say: `${spellOut(word)}.`, answers: [word], shown: `${word}: ${spellOut(word)}`, hint: "Tricky letters: J = jott, V = fau, W = we, Z = zett, E = e (not i), I = i (not ai)." };
      },
    },
    datum: {
      title: "Days & dates",
      prompt: "Type the day name, or the date as day.month (like 3.5).",
      gen() {
        if (Math.random() < 0.4) {
          const d = pick(DAYS);

          return { say: `Wir treffen uns am ${d}.`, answers: [d], shown: d, hint: "am + day: am Montag, am Wochenende." };
        }

        const m = Math.floor(Math.random() * 12);
        const day = 1 + Math.floor(Math.random() * new Date(new Date().getFullYear(),m+1,0).getDate());

        return {
          say: `Der Termin ist am ${ORDINAL_DAT[day]} ${MONTHS[m]}.`,
          answers: [`${day}.${m + 1}`, `${day}.${m + 1}.`, `${pad(day)}.${pad(m + 1)}`, `${pad(day)}.${pad(m + 1)}.`, `${day}. ${MONTHS[m]}`, `${day} ${MONTHS[m]}`],
          shown: `${day}. ${MONTHS[m]} · am ${ORDINAL_DAT[day]} ${MONTHS[m]}`,
          hint: "Dates use ordinals: am dritten Mai = on May 3.",
        };
      },
    },
  };

  let mode = "zahlen";

  function renderDrill(main) {
    const ROUND = 10;
    let i = 0;
    let right = 0;
    const panel = h("div", { class: "panel stack" });

    const modeTabs = h(
      "div",
      { class: "row" },
      Object.entries(MODES).map(([key, m]) =>
        h("button", { class: key === mode ? "primary" : "ghost", onclick: () => { mode = key; renderDrill(main); } }, m.title)
      )
    );

    const next = () => {
      if (i >= ROUND) {
        markTask("zahlen");
        add(clear(panel), 
          h("span", { class: "label" }, `${MODES[mode].title} · round complete`),
          h("div", { class: "readout" }, `${right}/${ROUND}`),
          h("p", null, right >= 8 ? "Strong. Hören Teil 1 and 3 often hinge on exactly these details." : "Do another round. Numbers, times and prices are the most common answers in Hören."),
          h("div", { class: "row" }, h("button", { class: "primary", onclick: () => renderDrill(main) }, "Another round"))
        );

        return;
      }

      const item = MODES[mode].gen();
      const input = h("input", { id: "zahlen-input", "aria-label":"Your answer", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", inputmode: mode === "buchstabieren" || mode === "datum" ? "text" : "decimal" });
      const feedback = h("div");
      let answered = false;
      let slow = false;

      const play = () => tts.speak(item.say, { rate: slow ? 0.65 : undefined });

      const check = () => {
        if (answered) {
          i += 1;
          next();

          return;
        }

        if (!input.value.trim()) return;

        answered = true;

        const custom = MODES[mode].check;
        const ok = custom ? custom(input.value, item.answers) : item.answers.some((a) => normalize(a) === normalize(input.value));

        if (ok) right += 1;

        recordSkill("zahlen", ok);
        input.classList.add(ok ? "ok" : "bad");
        input.readOnly = true;
        add(feedback, h("div", { class: `feedback ${ok ? "ok" : "bad"} stack-sm` }, h("b", { class: "mono" }, ok ? "Richtig" : "Falsch"), h("span", { class: "mono" }, item.shown), h("span", { class: "small" }, item.hint)));
        btn.textContent = i + 1 === ROUND ? "See score" : "Next (Enter)";
      };

      const btn = h("button", { class: "primary", onclick: check }, "Check (Enter)");

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          check();
        }
      });

      add(clear(panel), 
        h("div", { class: "row-between" }, h("span", { class: "label" }, `${MODES[mode].title} · ${i + 1}/${ROUND} · ${right} right`)),
        h("p", null, MODES[mode].prompt),
        h("div", { class: "row" }, h("button", { onclick: () => { slow = false; play(); } }, "▶ Play"), h("button", { class: "ghost", onclick: () => { slow = true; play(); } }, "▶ Slower")),
        h("div", { class: "big-answer" }, input),
        h("div", { class: "row" }, btn),
        feedback
      );
      setTimeout(() => {
        input.focus();
        play();
      }, 150);
    };

    add(clear(main), 
      h(
        "div",
        { class: "stack-lg" },
        h(
          "div",
          { class: "section-head" },
          h("span", { class: "label" }, "Zahlen & Zeit · listening drill"),
          h("h1", null, "Catch the numbers"),
          h("p", { class: "muted" }, "Most Hören answers are a time, a price, a day, a number or a name spelled out. Listen and type. Ten per round, endless rounds.")
        ),
        modeTabs,
        panel
      )
    );
    next();
  }

  window.A1.zahlen = { numberWord, spellOut, MODES };
  route("zahlen", renderDrill);
})();
