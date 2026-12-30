// Optional coach. Credentials are tab-scoped and never part of a study backup.
(function () {
  const { h, add, clear, getState, save } = window.A1;
  const key = "a1-coach-session";
  const note = text => h("p", { class: "small muted" }, text);
  const button = (text, onclick) => h("button", { type: "button", class: "ghost", onclick }, text);
  const guide = () => h("a", { href: "#pruefung" }, "Connect in Exam guide & settings → AI coach");
  function connection() {
    try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; }
  }
  async function request(path, data, config = connection()) {
    if (!config || !/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(config.url)
        || !/^coach_[a-f0-9]{64}$/.test(config.code)) throw Error("Use your workers.dev URL and coach_ access code, never an API key.");
    let res;
    try {
      res = await fetch(config.url + "/" + path, {
        method: "POST", redirect: "error", credentials: "omit", referrerPolicy: "no-referrer",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + config.code },
        body: JSON.stringify(data), signal: AbortSignal.timeout(90000),
      });
    } catch { throw Error("Cannot reach the Worker. Check your connection and URL, then retry."); }
    const result = await res.json().catch(() => null);
    if (!res.ok || !result) throw Error(result?.error || "No feedback received. Try again later.");
    return result;
  }

  function usageLine(data) {
    const dollars = n => "$" + (n / 1000000).toFixed(4);
    return data.month + " UTC · " + dollars(data.spent) + " estimated of $2.00 · " +
      data.checks + " checks · " + data.input + " input / " + data.output + " output tokens" +
      (data.held ? " · " + dollars(data.held) + " reserved for pending or unconfirmed checks" : "");
  }

  function settings() {
    const meter = h("p", {class:"small",role:"status"}, "Coach limit · $2 per calendar month (UTC)");
    const refresh = button("Check usage", async () => {
      refresh.disabled = true;
      try { meter.textContent = usageLine(await request("usage", {})); }
      catch (e) { meter.textContent = e.message; }
      finally { refresh.disabled = !connection(); }
    });
    refresh.disabled = !connection();
    const url = h("input", { type: "url", placeholder: "https://goethe-a1-coach.…workers.dev", autocomplete: "off" });
    url.value = connection()?.url || "";
    const code = h("input", { type: "password", placeholder: "coach_…", autocomplete: "off" });
    const status = h("p", { role: "status" }, connection() ? "Connected in this tab" : "Off · self-assessment available");
    const connect = button("Connect coach", async () => {
      const config = { url: url.value.trim().replace(/\/$/, ""), code: code.value.trim() };
      code.value = "";
      connect.disabled = disconnect.disabled = true;
      status.textContent = "Checking access…";
      try {
        sessionStorage.removeItem(key);
        const result = await request("check", {}, config);
        if (!result.ready) throw Error("Worker not ready.");
        sessionStorage.setItem(key, JSON.stringify(config));
        refresh.disabled = false;
        if (result.usage) meter.textContent = usageLine(result.usage);
        status.textContent = "Connected in this tab";
      } catch (e) { status.textContent = e.message; }
      finally { connect.disabled = disconnect.disabled = false; }
    });
    const disconnect = button("Disconnect", () => {
      sessionStorage.removeItem(key);
      refresh.disabled = true;
      meter.textContent = "Coach limit · $2 per calendar month (UTC)";
      code.value = url.value = "";
      status.textContent = "Disconnected";
    });
    const history = h("div", { class: "stack-sm" });
    function renderHistory() {
      const records = getState().coachHistory || [];
      add(clear(history), records.length ? records.slice().reverse().map(record =>
        h("details", null, h("summary", null, new Date(record.at).toLocaleDateString() + " · " + record.kind + " · " + label(record)),
          feedback(record))) : note("No practice checks saved."));
    }
    renderHistory();
    return h("section", { class: "panel stack coach" }, h("h3", null, "AI coach · optional"),
      note("Use only your own Worker on the live site. Your access code stays in this tab. Never enter an Anthropic key here."),
      h("a", { href: "https://github.com/tynandebold/goethe-a1/blob/main/worker/README.md", target: "_blank", rel: "noopener" }, "Set up your Worker ↗"),
      h("div", { class: "grid-2" }, h("label", { class: "field" }, "Worker URL", url), h("label", { class: "field" }, "Coach access code", code)),
      h("div", { class: "row" }, connect, disconnect), status,
      h("div", {class:"row-between"}, meter, refresh),
      note("Each check reserves its maximum cost first. Saved matches are reused for free. Usage covers this Worker from the budget update onward."),
      h("details", null, h("summary", null, "Last 30 practice checks"),
        note("Answers and feedback are included in backups. Clear exam responses separately in exam history."), history,
        button("Clear practice feedback", () => {
          if (!confirm("Remove saved practice checks?")) return;
          delete getState().coachHistory;
          save();
          renderHistory();
        })));
  }

  const label = r => r.points + "/" + r.max;
  function feedback(r) {
    return h("div", { class: "stack-sm" }, h("b", null, "AI estimate · " + label(r)),
      h("p", { class: "doc" }, r.answer),
      r.rows.map(row => h("div", null, h("b", null, row.criterion + " · " + label(row)), h("p", null, row.reason))),
      r.corrections.map(c => h("div", null, h("s", null, c.original), " → ", h("b", null, c.better), note(c.why))),
      h("b", null, "A1 example"), h("p", { class: "doc" }, r.example), h("b", null, "Try next"), r.next);
  }

  function panel({ kind, task, rows, area, recorder, exam, update }) {
    const spoken = kind === "speaking";
    const title = spoken ? "Sprechen" : "Schreiben";
    const prior = exam?.ai?.[kind];
    if (!connection() && !prior) return h("div", { class: "small" }, "Optional AI feedback · ", guide());
    const root = h("details", { class: "panel coach" }, h("summary", null, title + " · AI feedback"));
    const stack = h("div", { class: "stack" });
    add(root, stack);
    if (prior) add(stack, feedback(prior));
    if (!connection()) return add(stack, guide());
    let input = area || h("textarea", { "aria-label": spoken ? "German transcript" : "Message retry", maxlength: spoken ? 6000 : 1500 });
    if (prior) input.value = prior.answer;
    const status = h("p", { role: "status" });
    const output = h("div", { class: "stack-sm" });
    let previous = prior;
    let original = Boolean(exam && !prior);
    const check = button("Check with AI", grade);
    const upload = button("Send recording for transcription", transcribe);
    const busy = value => { check.disabled = upload.disabled = value; };
    const again = button("Try again", () => {
      if (area && !exam && input === area) {
        input = h("textarea", { "aria-label": "Message retry", maxlength: 1500 });
        input.value = previous.answer;
        stack.insertBefore(input, check.parentElement);
      }
      input.readOnly = false;
      input.focus();
      input.select();
      status.textContent = "Revise your answer or record again, then check to compare.";
    });
    again.hidden = !prior;
    if (spoken) add(stack, note("Use invented details. Audio goes to Cloudflare only when you send it. Type or correct the German transcript before grading. Pronunciation isn’t assessed."),
      recorder ? upload : null, exam ? rows.map(([text], i) => note((i + 1) + ". " + text)) : null);
    if (!area || exam) add(stack, h("label", { class: "field" }, spoken ? "Your words only · in task order" : "Submitted message", input));
    add(stack, note("Check sends the prompt and answer via your Worker to Claude. Estimates and answers are saved locally and included in backups. Use fictional details."),
      h("div", { class: "row" }, check, again), status, output);

    async function transcribe() {
      const blob = recorder.recording?.();
      if (!blob?.size || blob.size > 6000000) {
        status.textContent = "Stop recording first. Use a clip under 6 MB or type your answer.";
        return;
      }
      if (!confirm("Send this recording to Cloudflare for German transcription? This replaces the transcript.")) return;
      busy(true);
      input.readOnly = true;
      status.textContent = "Transcribing…";
      try {
        const audio = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onerror = () => reject(Error("Cannot read recording."));
          reader.onload = () => resolve(reader.result.split(",")[1]);
          reader.readAsDataURL(blob);
        });
        const result = await request("transcribe", { audio });
        input.value = result.text;
        status.textContent = "Check the transcript. Remove partner speech and personal details before grading.";
      } catch (e) { status.textContent = e.message; }
      finally { busy(false); input.readOnly = false; }
    }

    async function grade() {
      const answer = input.value.trim();
      if (!answer) { status.textContent = "Add your German answer first."; return; }
      if (answer === previous?.answer) { status.textContent = "Change your answer before checking again."; return; }
      busy(true);
      status.textContent = "Checking your answer…";
      try {
        const criteria = rows.map(([text]) => text);
        const signature = JSON.stringify([kind,task,rows]);
        const s = getState();
        const cached = [...(s.coachHistory || []), ...s.mocks.flatMap(m => Object.values(m.ai || {}))]
          .find(record => record.signature === signature && record.answer === answer);
        const result = cached || await request("grade", { kind, task, criteria, answer });
        if (!root.isConnected || (exam && !exam.review)) return;
        if (result.rows?.length !== rows.length) throw Error("Incomplete grading. Retry.");
        const scored = rows.map(([criterion, max, unseen], i) => {
          if (cached) return cached.rows[i];
          const { credit, reason } = result.rows[i];
          const factor = { full: 1, partial: 0.5, none: 0 }[credit];
          if (!Number.isFinite(factor)) throw Error("Invalid score. Retry.");
          return { criterion, max, points: unseen ? 0 : max * factor, reason: unseen ? "Unseen at hand-in" : reason };
        });
        const sum = key => scored.reduce((n, row) => n + row[key], 0);
        const record = { at: Date.now(), signature, kind, answer, rows: scored, points: sum("points"), max: sum("max"),
          corrections: result.corrections, example: result.example, next: result.next };
        add(clear(output), previous ? h("details", null, h("summary", null, "Previous · " + label(previous)), feedback(previous)) : null, feedback(record));
        status.textContent = previous ? "Compared · " + label(previous) + " → " + label(record) : "Estimate only · self-score unchanged";
        if (cached) status.textContent += " · Reused saved feedback (no charge)";
        else if (result.usage) add(output, note(usageLine(result.usage)));
        if (original) {
          (exam.ai ??= {})[kind] = record;
          original = false;
          update();
        } else if (!cached) {
          const history = (getState().coachHistory ??= []);
          history.push(record);
          if (history.length > 30) history.shift();
        }
        save();
        previous = record;
        again.hidden = false;
      } catch (e) { status.textContent = e.message; }
      finally { busy(false); }
    }
    return root;
  }

  function writing(item, area, exam, update) {
    return panel({ kind: "writing", task: item.task, area, exam, update,
      rows: [...item.points.map(p => [p, 3]), [item.formal ? "Formal greeting, closing and Sie" : "Friendly greeting, closing and du", 1]] });
  }
  function speaking(rows, recorder, exam, update) {
    return panel({ kind: "speaking", task: "Respond to the German A1 prompts in order.", rows, recorder, exam, update });
  }
  function practice(rows) {
    const recorder = window.A1.recorder();
    return [recorder, speaking(rows, recorder)];
  }
  window.A1.coach = { settings, writing, speaking, practice };
})();
