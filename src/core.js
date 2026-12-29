/* Core helpers: DOM, storage, dates, text-to-speech, routing. */
(function () {
  const STORE_KEY = "goethe-a1-v1";

  // ---------- DOM ----------
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);

    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value === null || value === undefined || value === false) continue;

        if (key === "class") {
          el.className = value;
        } else if (key === "html") {
          el.innerHTML = value;
        } else if (key.startsWith("on") && typeof value === "function") {
          el.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (key === "style" && typeof value === "object") {
          Object.assign(el.style, value);
        } else if (value === true) {
          el.setAttribute(key, "");
        } else {
          el.setAttribute(key, value);
        }
      }
    }

    appendChildren(el, children);

    return el;
  }

  function appendChildren(el, children) {
    for (const child of children.flat(Infinity)) {
      if (child === null || child === undefined || child === false) continue;

      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
  }

  // Append children, skipping null/false (native Element.append would print "null").
  function add(el, ...children) {
    appendChildren(el, children);

    return el;
  }

  function clear(el) {
    el.replaceChildren();

    return el;
  }

  // ---------- Random + text ----------
  function shuffle(list) {
    const copy = list.slice();

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function sample(list, n) {
    return shuffle(list).slice(0, n);
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function normalize(text) {
    return String(text || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[.!?]+$/, "");
  }

  function matches(input, accepted) {
    const given = normalize(input);

    return accepted.some((a) => normalize(a) === given);
  }

  function wordCount(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);

    return words.length;
  }

  // ---------- Dates ----------
  function dayNumber(date) {
    const d = date || new Date();
    const local = new Date(d.getFullYear(), d.getMonth(), d.getDate());

    return Math.round(local.getTime() / 86400000);
  }

  function todayKey() {
    return String(dayNumber());
  }

  function daysUntil(isoDate) {
    if (!isoDate) return null;

    const [y, m, d] = isoDate.split("-").map(Number);

    return dayNumber(new Date(y, m - 1, d)) - dayNumber();
  }

  // ---------- Storage ----------
  function defaultState() {
    return {
      v: 1,
      settings: { examDate: "", newPerDay: 15, dir: "de-en", autoSpeak: true, rate: 0.9 },
      profile: {},
      cards: {},
      newIntro: { day: 0, count: 0 },
      grammar: {},
      skills: {},
      seen: {},
      mocks: [],
      days: {},
    };
  }

  let state = defaultState();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);

      if (raw) {
        const parsed = JSON.parse(raw);

        state = Object.assign(defaultState(), parsed);
        state.settings = Object.assign(defaultState().settings, parsed.settings || {});
      }
    } catch (err) {
      console.warn("Could not read saved progress", err);
    }

    return state;
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Could not save progress", err);
      if (!document.getElementById("storage-warning")) document.body.prepend(h("p", {id:"storage-warning",role:"alert",class:"feedback bad"}, "Could not save progress. Download a backup in Guide before leaving."));
    }
  }

  function getState() {
    return state;
  }

  function replaceState(next) {
    state = Object.assign(defaultState(), next);
    state.settings = Object.assign(defaultState().settings, next.settings || {});
    save();
  }

  function today() {
    const key = todayKey();

    if (!state.days[key]) state.days[key] = { tasks: {}, reviews: 0, answered: 0 };

    return state.days[key];
  }

  function markTask(task) {
    today().tasks[task] = true;
    save();
  }

  // Records an answer for a skill area (hoeren, lesen, schreiben, sprechen, grammatik, zahlen).
  function recordSkill(skill, correct, itemId) {
    const s = state.skills[skill] || { right: 0, total: 0, recent: [] };

    s.right += correct ? 1 : 0;
    s.total += 1;
    s.recent = (s.recent || []).concat(correct ? 1 : 0).slice(-30);
    state.skills[skill] = s;

    if (itemId) state.seen[itemId] = correct ? 1 : 0;

    today().answered += 1;
    save();
  }

  function skillAccuracy(skill) {
    const s = state.skills[skill];

    if (!s || !s.recent || s.recent.length === 0) return null;

    const sum = s.recent.reduce((a, b) => a + b, 0);

    return sum / s.recent.length;
  }

  function streak() {
    let count = 0;
    let day = dayNumber();

    const active = (d) => {
      const entry = state.days[String(d)];

      return entry && (entry.reviews > 0 || entry.answered > 0 || Object.values(entry.routine || {}).some(b => b.done));
    };

    if (!active(day)) day -= 1;

    while (active(day)) {
      count += 1;
      day -= 1;
    }

    return count;
  }

  // ---------- Text to speech ----------
  const tts = (function createTts() {
    let voices = [];
    let token = 0;

    // Natural-sounding German voices. Ranked by quality() first, then by this order.
    const preferred = ["Anna", "Petra", "Helena", "Katja", "Marlene", "Vicki", "Google Deutsch"];
    const preferredMale = ["Markus", "Yannick", "Conrad", "Viktor", "Martin", "Hans", "Stefan"];
    // Apple's novelty/Eloquence voices sound robotic: never pick them automatically.
    const ROBOTIC = ["Eddy", "Flo", "Grandma", "Grandpa", "Reed", "Rocko", "Sandy", "Shelley"];

    function isRobotic(v) {
      return ROBOTIC.some((name) => v.name === name || v.name.startsWith(name + " ("));
    }

    function supported() {
      return typeof window !== "undefined" && "speechSynthesis" in window;
    }

    function refresh() {
      if (!supported()) return;

      voices = window.speechSynthesis.getVoices().filter((v) => /^de/i.test(v.lang));
    }

    if (supported()) {
      refresh();
      window.speechSynthesis.addEventListener("voiceschanged", refresh);
    }

    // Browsers load voices asynchronously. Speaking before they arrive falls back to the
    // system default voice (often English), so wait for German voices first (Chrome needs ~1.5 s; allow 8 s).
    function ensureVoices() {
      if (!supported()) return Promise.resolve();

      refresh();

      if (voices.length > 0) return Promise.resolve();

      return new Promise((resolve) => {
        const started = Date.now();
        const poll = setInterval(() => {
          refresh();

          if (voices.length > 0 || Date.now() - started > 8000) {
            clearInterval(poll);
            resolve();
          }
        }, 100);
      });
    }

    function byName(name) {
      return name ? voices.find((v) => v.name === name) || null : null;
    }


    function natural() {
      return voices.filter((v) => !isRobotic(v));
    }


    // Quality rank: Apple Premium > Enhanced > Google Deutsch (online) > standard voices.
    function quality(v) {
      if (/\(Premium\)/.test(v.name)) return 4;

      if (/\(Enhanced\)/.test(v.name)) return 3;

      if (v.name === "Google Deutsch") return 2;

      return 1;
    }

    function best(list, names) {
      const matching = list.filter((v) => names.some((n) => v.name === n || v.name.startsWith(n + " ")));

      return matching.sort((a, b) => quality(b) - quality(a) || names.findIndex((n) => a.name.startsWith(n)) - names.findIndex((n) => b.name.startsWith(n)))[0] || null;
    }

    function selected(kind) {
      return kind === "m" ? state.settings.voiceM : state.settings.voice;
    }

    function voiceFor(kind) {
      if (selected(kind)) return byName(selected(kind));
      if (kind !== "m") return best(natural(), preferred) || natural()[0] || voices[0] || null;
      const main = voiceFor("f");
      const others = natural().filter((v) => v !== main);
      return best(others, preferredMale) || best(others, preferred) || others[0] || main || natural()[0] || voices[0] || null;
    }

    let cancelPending;

    function speakOne(text, opts, myToken) {
      return new Promise((resolve) => {
        if (!supported() || myToken !== token) return resolve(false);
        const u = new SpeechSynthesisUtterance(text);
        const voice = opts.voice;
        u.lang = voice.lang;
        u.voice = voice;
        u.rate = opts.rate || state.settings.rate || 0.9;
        u.pitch = 1;
        let done = false;
        const finish = (ok) => {
          if (done) return;
          done = true;
          clearTimeout(fallback);
          cancelPending = null;
          resolve(ok);
        };
        cancelPending = () => finish(false);
        const fallback = setTimeout(() => {
          finish(false);
          window.speechSynthesis.cancel();
        }, 4000 + text.length * 180 / u.rate);
        u.onend = () => finish(myToken === token);
        u.onerror = () => finish(false);
        try { window.speechSynthesis.speak(u); } catch { finish(false); }
      });
    }

    function wait(ms, myToken) {
      return new Promise((resolve) => setTimeout(resolve, myToken === token ? ms : 0));
    }

    // lines: [{ text, voice }]. Resolves when finished or stopped.
    async function speakLines(lines, opts = {}) {
      stop();

      const myToken = token;
      const gap = (opts && opts.gap) || 450;

      await ensureVoices();
      if (myToken !== token) return false;
      const fail = (message) => {
        if (myToken !== token) return false;
        if (opts.onError) opts.onError(message);
        else {
          const warning = h("div", { id: "speech-warning", role: "alert", class: "feedback bad" }, message);
          document.querySelector("main")?.prepend(warning);
          warning.scrollIntoView({ block: "nearest" });
        }
        return false;
      };
      // Resolve both roles before starting so a missing speaker never produces half a dialogue.
      const speakers = new Map();
      for (const { voice: kind } of lines) {
        const voice = voiceFor(kind);
        if (!voice) return fail((selected(kind) || "German voice") + " unavailable. Check your voice settings and retry.");
        speakers.set(kind, voice);
      }
      for (const line of lines) {
        const voice = speakers.get(line.voice);
        if (myToken !== token) return false;

        // Speak sentence by sentence: Chrome's online voices cut off long utterances after ~15 s.
        const sentences = line.text.split(/(?<=[.!?])\s+/).filter(Boolean);

        for (const sentence of sentences) {
          if (myToken !== token) return false;

          opts.onVoice?.(voice.name, line.voice);
          if (!await speakOne(sentence, { voice, rate: opts.rate }, myToken)) {
            return fail("Audio interrupted · " + voice.name + ". " +
              (voice.localService ? "" : "Check your connection. ") + "Retry or change voice in Settings.");
          }
        }

        await wait(gap, myToken);
      }

      return myToken === token;
    }

    function speak(text, opts) {
      return speakLines([{ text, voice: (opts && opts.voice) || "f" }], opts);
    }

    function stop() {
      document.getElementById("speech-warning")?.remove();
      token += 1;
      cancelPending?.();

      if (supported()) window.speechSynthesis.cancel();
    }

    return { generation: () => token, supported, speak, speakLines, stop, voiceFor, ensureVoices, isRobotic, listVoices: () => voices.slice().sort((a, b) => isRobotic(a) - isRobotic(b)), hasVoices: () => voices.length > 0 };
  })();

  // Small speaker button.
  function speakButton(text, opts) {
    return h(
      "button",
      {
        class: "speak",
        type: "button",
        title: "Listen",
        "aria-label": "Listen",
        onclick: (e) => {
          e.stopPropagation();
          tts.speak(typeof text === "function" ? text() : text, opts);
        },
      },
      (opts && opts.label) || "▶ hören"
    );
  }

  // ---------- Routing ----------
  const routes = {};

  function route(name, render) {
    routes[name] = render;
  }

  function current() {
    const name = (location.hash || "").replace(/^#/, "");

    return routes[name] ? name : "heute";
  }

  let pendingAction = null;

  // Navigate to a tab; optional action runs with the main element after the tab renders.
  function go(name, action) {
    pendingAction = action || null;

    if (location.hash === "#" + name) {
      render();
    } else {
      location.hash = name;
    }
  }

  let cleanup = [];

  function onLeave(fn) {
    cleanup.push(fn);
  }

  function render() {
    if (window.A1.guardExam && !window.A1.guardExam()) {
      history.replaceState(null, "", "#probe");
      return;
    }
    tts.stop();
    cleanup.forEach((fn) => fn());
    cleanup = [];

    const name = current();
    const section = name === "daily" ? "heute" : name;
    const main = document.getElementById("main");

    document.querySelectorAll(".tabs a, .guide-link").forEach((a) => {
      if (a.getAttribute("href") === "#" + section) {
        a.setAttribute("aria-current", "page");
        a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else {
        a.removeAttribute("aria-current");
      }
    });

    const picker = document.getElementById("section-picker");
    if (picker) {
      picker.value = section;
      picker.onchange = () => { const choice = picker.value; picker.value = section; go(choice); };
    }
    clear(main);
    routes[name](main);

    if (pendingAction) {
      const fn = pendingAction;

      pendingAction = null;
      fn(main);
    }

    window.scrollTo(0, 0);
    renderMeta();
  }

  function renderMeta() {
    const meta = document.getElementById("top-meta");

    if (!meta) return;

    const days = daysUntil(state.settings.examDate);
    const parts = [];

    if (days !== null && days >= 0) parts.push(`${days} Tage bis zur Prüfung`);

    parts.push(`Serie ${streak()}`);
    meta.textContent = parts.join(" · ");
  }

  window.A1 = {
    h,
    add,
    clear,
    shuffle,
    sample,
    pick,
    normalize,
    matches,
    wordCount,
    dayNumber,
    todayKey,
    daysUntil,
    load,
    save,
    getState,
    replaceState,
    today,
    markTask,
    recordSkill,
    skillAccuracy,
    streak,
    tts,
    speakButton,
    route,
    go,
    render,
    renderMeta,
    onLeave,
  };
})();
