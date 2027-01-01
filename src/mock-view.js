/* Guided practice and a continuous timed exam share tasks, scoring and history. */
(function () {
  const {h, add, clear, sample, shuffle, pick, getState, save, markTask, route, tts, items, onLeave} = window.A1;
  const parts = {hoeren:"Hören", lesen:"Lesen", schreiben:"Schreiben", sprechen:"Sprechen"};
  const scaled = raw => Math.round(raw * 166 / 100);
  const grade = n => n >= 90 ? "sehr gut" : n >= 80 ? "gut" : n >= 70 ? "befriedigend" : n >= 60 ? "ausreichend" : "nicht bestanden";
  const lastMock = () => getState().mocks.at(-1) || null;
  const score = r => scaled(r.hoeren + r.lesen + Math.round(r.schreiben) + Math.round(r.sprechen));
  const button = (label, onclick, style="primary") => h("button",{class:style, onclick},label);
  const box = (...children) => h("div",{class:"panel stack"},children);
  const note = text => h("p",{class:"small muted"},text);
  const heading = text => h("h2",null,text);
  const show = (main,...children) => {
    add(clear(main), h("div",{class:"stack-lg"},children));
    window.scrollTo(0,0);
  };
  const exposed = id => Boolean(getState().exposed?.[id] || getState().seen[id] !== undefined);

  function buildExam(reserve = false) {
    const paper = reserve && window.A1_PAPERS[Number(reserve)-1];
    const hl = paper || window.A1_EXAM_HL;
    const ss = paper || window.A1_EXAM_SS;
    const families = new Set();
    const select = (pool,n) => window.A1.rotation.pick(pool,n,true,families);
    const draw = (pool,n) => shuffle(pool).sort((a,b) => Number(exposed(a.id))-Number(exposed(b.id))).slice(0,n);
    const group = (pool,n,teil) => select(pool,n).map(item => ({it:window.A1.rotation.prepare(item),teil}));
    const letters = shuffle([2,3]).map(n => {
      const [it] = select(hl.lesen1.filter(x=>x.statements.length===n),1);
      return {it:{...it, statements:shuffle(it.statements)},teil:1};
    });
    return {
      hoeren:[...group(hl.hoeren1,6,1), ...group(hl.hoeren2,4,2), ...group(hl.hoeren3,5,3)],
      lesen:[...letters, ...group(hl.lesen2,5,2), ...group(hl.lesen3,5,3)],
      form:draw(ss.schreiben1,1)[0], message:draw(ss.schreiben2,1)[0],
      themes:sample(ss.sprechen2,2), cards:sample(ss.sprechen3,4)
    };
  }

  function start(main,strict,reserve=false) {
    const exam = buildExam(reserve);
    const result = {at:Date.now(), mode:strict ? "Timed" : "Guided", reserve:Boolean(reserve), paper: Number(reserve), ids:[], repeated:0, review:[]};
    let active = true;
    let stage = 0;
    let clock;
    const warnExit = e => { if (active) { e.preventDefault(); e.returnValue = ""; } };
    const cleanup = () => {
      active = false;
      stage++;
      clearInterval(clock);
      window.removeEventListener("beforeunload",warnExit);
      document.body.classList.remove("in-exam");
      window.A1.guardExam = null;
    };
    const leave = () => !active || confirm("Leave this exam? This unfinished attempt will be lost.");
    window.A1.guardExam = leave;
    document.body.classList.add("in-exam");
    window.addEventListener("beforeunload",warnExit);
    onLeave(cleanup);

    function expose(list) {
      const seen = getState().exposed ??= {};
      for (const it of list) {
        if (exposed(it.id)) result.repeated++;
        result.ids.push(it.id);
        window.A1.rotation.show(it, true);
      }
      save();
    }
    function timed(title,minutes,content,label,done,deadline=Date.now()+minutes*60000) {
      const timer = h("span",{class:"timer",role:"timer"});
      const id = ++stage;
      const submit = () => {
        if (!active || stage !== id) return;
        stage++;
        clearInterval(clock);
        tts.stop();
        if (!strict && Date.now()>deadline) result.overtime = true;
        done(deadline);
      };
      const tick = () => {
        const left = Math.ceil((deadline-Date.now())/1000);
        const t = Math.abs(left);
        timer.textContent = (left<0?"+":"") + Math.floor(t/60) + ":" + String(t%60).padStart(2,"0");
        timer.classList.toggle("over",left<=60);
        if (strict && left<=0) submit();
      };
      show(main,h("div",{class:"exam-clock panel row-between"}, h("b",null,title),timer),content,
        label && button(label,submit));
      clock = setInterval(tick,250);
      tick();
      return id;
    }

    const opts = {exam:true,strict};
    const f = items.form(exam.form,opts);
    const m = items.message(exam.message,opts);
    const writing = h("section",{class:"stack",id:"writing"},heading("Schreiben · Teil 1"),box(f.el),heading("Teil 2 · Schreiben Sie circa 30 Wörter."),box(m.el));
    const sections = {};
    for (const key of ["hoeren","lesen"]) {
      const root = h("section",{class:"stack-lg"});
      let index = 1, last = 0;
      const rows = exam[key].map(({teil,it}) => {
        if (last!==teil) {
          const instruction = key==="hoeren" ? ["Sie hören jedes Gespräch zweimal. Kreuzen Sie a, b oder c an.","Sie hören jede Durchsage einmal. Richtig oder falsch?","Sie hören jede Nachricht zweimal. Kreuzen Sie a, b oder c an."] :
            ["Lesen Sie die Texte. Richtig oder falsch?","Welche Anzeige passt? Kreuzen Sie a oder b an.","Lesen Sie die Schilder. Richtig oder falsch?"];
          add(root,heading("Teil "+teil), h("p",{lang:"de"},instruction[teil-1]));
          last=teil;
        }
        const r = items[key](it,teil,opts);
        const label = "Aufgabe " + index + (r.max>1 ? "–"+(index+r.max-1) : "");
        const el = h("div",{class:"panel stack-sm"},h("span",{class:"label"},label),r.el);
        if (key==="lesen" && r.max>1) {
          r.el.querySelectorAll(".rf").forEach((group,i)=>{
            group.parentElement.prepend(h("span",{class:"label"},"Nr. "+(index+i)));
          });
        }
        add(root,el);
        index += r.max;
        return {it,r,el};
      });
      sections[key] = {rows,root};
    }

    function evaluate(key,next) {
      const {rows,root} = sections[key];
      result[key] = rows.reduce((sum,{it,r}) => {
        getState().seen[it.id] = Number(r.score() === r.max);
        result.review.push({id:it.id,swapped:it.swapped,answers:r.answers(),points:r.score(),max:r.max});
        r.reveal();
        return sum+r.score();
      },0);
      if (strict) return next();
      const proceed = () => { tts.stop(); next(); };
      show(main,box(heading(parts[key]),h("div",{class:"readout"},result[key]+"/15"),button("Continue →",proceed)),root,button("Continue →",proceed));
    }

    function reviewWriting() {
      f.reveal();
      m.reveal();
      const warn = h("p",{role:"status"});
      show(main,recording,heading("Schreiben · review"),note("Form "+f.score()+"/5 · Rate each message criterion below."),
        writing, warn, button("Save score & continue to Sprechen",()=>{
          if (!m.complete()) {warn.textContent="Score all four rows of your message first."; return;}
          result.schreiben=f.score()+Math.round(m.score());
          result.review.push({id:exam.form.id,answers:f.answers(),points:f.score(),max:5},
            {id:exam.message.id,text:m.text(),points:m.score(),max:10});
          if (strict) rateSpeaking();
          else speaking();
        }));
    }

    function written(deadline) {
      expose(exam.lesen.map(x=>x.it));
      if (strict) {
        expose([exam.form,exam.message]);
        const jump = (label,target) => button(label,()=>target.scrollIntoView(),"ghost");
        const reading = sections.lesen.root;
        timed("Lesen + Schreiben",45,[
          h("div",{class:"row exam-jump"},jump("Lesen",reading),jump("Schreiben",writing)),
          note("Both sections share this clock. Review both before handing in."),reading,writing,
          jump("Back to Lesen",reading)
        ],"Hand in both sections",()=>evaluate("lesen",speaking),deadline);
      } else {
        timed("Lesen",25,sections.lesen.root,"Finish Lesen",()=>evaluate("lesen",()=>{
          expose([exam.form,exam.message]);
          timed("Schreiben",20,writing,"Hand in Schreiben",reviewWriting);
        }));
      }
    }

    async function stream(id,status) {
      const current = () => active && id===stage;
      const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));
      const rows = sections.hoeren.rows;
      const began = Date.now();
      for (const [i,{r,el}] of rows.entries()) {
        if (!current()) return;
        el.scrollIntoView({block:"start"});
        el.classList.add("listening");
        status.textContent = "Aufgabe "+(i+1)+" · Lesen Sie zuerst die Aufgabe.";
        await pause(9000);
        for (let n=1;n<=r.plays;n++) {
          if (!current()) return;
          status.textContent = "Aufgabe "+(i+1)+" · "+n+"/"+r.plays;
          const progress = status.textContent;
          let problem;
          while (!await tts.speakLines(r.lines, {
            rate: 1,
            onVoice: (name) => { status.textContent = progress + " · " + name; },
            onError: (message) => { problem = message; },
          })) {
            if (!current()) return;
            result.audioIssue=true;
            await new Promise(resolve=>{
              status.textContent = "Audio failed. " + (problem || "") + " The clock is running. ";
              add(status,button("Retry audio",resolve));
            });
            if (!current()) return;
            status.textContent="Retrying audio";
          }
          await pause(3000);
        }
        el.classList.remove("listening");
        // Longer dialogue slots leave five minutes at the end for checking.
        const endSeconds = i<6 ? (i+1)*72 : i<10 ? 432+(i-5)*32 : 560+(i-9)*68;
        await pause(Math.max(6000,began+endSeconds*1000-Date.now()));
      }
      if (current()) status.textContent="Audio complete. Check your answers until time expires.";
    }

    const tasks = [];
    let recording;
    function speaking() {
      const intro = window.A1.practice.introText(getState().profile) || window.A1_EXAM_SS.sprechen1.sample;
      const partner = text => button("▶ Hear partner",async e=>{
        const el=e.currentTarget;
        el.disabled=true;
        const ok=await tts.speak(text,{voice:"m",rate:strict?1:undefined});
        if (!ok) { result.audioIssue=true; el.textContent="Audio failed · retry"; }
        el.disabled=false;
      });
      const task = (title,body,max,example,cue="") => tasks.push({title,body,max,example,cue});
      task("Stellen Sie sich vor.",window.A1_EXAM_SS.sprechen1.keywords.join(" · "),1,intro);
      task("Buchstabieren Sie bitte "+pick(["Ihren Nachnamen","Ihren Wohnort","Ihre Straße"])+".","",1,"Say every letter using German letter names.");
      task("Wie ist Ihre "+pick(["Telefonnummer","Postleitzahl","Hausnummer"])+"?","",1,"Say the requested number clearly.");
      for (const theme of exam.themes) {
        const [mine,other]=shuffle(theme.cards);
        task("Fragen Sie · "+theme.thema,h("div",{class:"topic-card"},mine.word),2,mine.q,mine.word);
        task("Antworten Sie · "+theme.thema,partner(other.q),1,other.q+" · "+other.a,other.q);
      }
      for (let i=0;i<4;i+=2) {
        const [mine,other]=exam.cards.slice(i,i+2);
        task("Formulieren Sie eine Bitte.",h("div",{class:"emoji-card",role:"img","aria-label":mine.label},mine.icon),2,mine.request,mine.label);
        task("Reagieren Sie.",partner(other.request),1,other.request+" · "+other.response,other.request);
      }
      if (!strict) return rateSpeaking();
      let i=0;
      const stageBox=h("div");
      const next=()=>{
        if (i===tasks.length) return;
        tts.stop();
        const task=tasks[i++];
        add(clear(stageBox),box(note("Aufgabe "+i+" / "+tasks.length),heading(task.title),task.body,
          i<tasks.length ? button("Next prompt",next) : note("Finish when you have spoken your response.")));
      };
      next();
      recording=window.A1.recorder();
      timed("Sprechen",15,[note("Answer aloud. You may record locally. Rate yourself after hand-in."),recording,stageBox],
        "Hand in Sprechen",()=>{recording.stopRecording?.(); result.shown=i; reviewWriting();});
    }

    function rateSpeaking() {
      const warn=h("p",{role:"status"});
      const rows=tasks.map((t,i)=>{
        if (strict && i>=result.shown) { t.points=0; return box(t.title,"Unseen · 0"); }
        const choices=h("div",{class:"row"});
        for (const [name,value] of [["Complete and clear",t.max],["Partly fulfilled",t.max/2],["Missing or unclear",0]]) {
          add(choices,button(name,e=>{
            t.points=value;
            for (const b of choices.children) b.setAttribute("aria-pressed",String(b===e.currentTarget));
          },"ghost"));
        }
        return box(heading((i+1)+". "+t.title),t.body,h("details",null,h("summary",null,"Show sample"),t.example),note("Up to "+t.max+" points"),choices);
      });
      const finish=()=>{
        if (tasks.some(t=>t.points==null)) {warn.textContent="Rate all 11 tasks first."; return;}
        clearInterval(clock);
        tts.stop();
        result.sprechen=Math.round(tasks.reduce((s,t)=>s+t.points,0));
        recording.stopRecording?.();
        result.ratings=tasks.map(({title,points,max,example,cue})=>({title,points,max,example,cue}));
        cleanup();
        finishExam(main,result,recording);
      };
      const content=[heading("Sprechen · self-assessment"),note("Give full credit for a complete, intelligible response even with minor errors. These are practice weights. Ask a partner to check."),rows,warn];
      if (strict) show(main,recording,content,button("Finish Sprechen",finish));
      else {
        const end=Date.now()+900000;
        recording=window.A1.recorder();
        show(main,h("div",{class:"exam-clock panel timer"}),recording,content,button("Finish Sprechen",finish));
        const timer=main.querySelector(".timer");
        const tick=()=>{const left=Math.ceil((end-Date.now())/1000);timer.textContent="Sprechen · "+Math.ceil(left/60)+" min remaining"; if(left<0) result.overtime=true;};
        tick(); clock=setInterval(tick,1000);
      }
    }

    expose(exam.hoeren.map(x=>x.it));
    const status=h("p",{role:"status",class:"audio-progress"});
    const id=timed("Hören",20,[status,sections.hoeren.root],strict?null:"Finish Hören",
      deadline=>evaluate("hoeren",()=>written(deadline+45*60000)));
    if (strict) stream(id,status);
  }

  function review(entry,recording) {
    if (!entry.review) return note("No saved responses");
    const detail=h("details",null,h("summary",null,"Review answers"));
    const sources = [...Object.values(window.A1_EXAM_HL), ...window.A1_PAPERS.flatMap(p=>Object.values(p)),
      window.A1_EXAM_SS.schreiben1, window.A1_EXAM_SS.schreiben2].flat();
    const missed = entry.review.filter(row=>row.points<row.max);
    add(detail,note(missed.length+" tasks below full marks · shown first"));
    for (const row of [...missed,...entry.review.filter(row=>row.points===row.max)]) {
      const original=sources.find(x=>x.id===row.id);
      const item=row.swapped && original ? {...original,a:original.b,b:original.a} : original;
      if (!item) continue;
      const script=Array.isArray(item.script)?item.script.map(x=>x.text).join(" "):item.script;
      const info=item.text || script || item.sign || item.task || item.situation;
      const first=getState().firstScores?.[row.id];
      const title=row.id+" · "+row.points+"/"+row.max+(first && first.at<entry.at?" · first "+first.points+"/"+first.max:"");
      add(detail,h("details",{class:"panel"},h("summary",null,title),
        h("p",{class:"doc"},info),item.a? note("a · "+item.a.text+" / b · "+item.b.text):null,
        row.answers?.map(a=>h("p",null,a.prompt || item.intro || item.statement || "", " · You chose ",a.chosen||"—"," · Key ",a.expected)),
        item.points ? [item.points.join(" · "),h("p",{class:"doc"},row.text||"Blank"),note(item.sample)] : null));
    }
    const message = entry.review.find(row => typeof row.text === "string");
    const prompt = sources.find(item => item.id === message?.id && item.points);
    if (prompt && entry.ratings) {
      const comparison = h("p", {role:"status"});
      const update = () => {
        const { writing, speaking } = entry.ai || {};
        const form = entry.review.find(row => row.max === 5 && row.answers)?.points ?? 0;
        const schreiben = writing ? form + Math.round(writing.points) : message.text.trim() ? null : form;
        const sprechen = speaking ? Math.round(speaking.points) : null;
        comparison.textContent = [
          "Original " + entry.total + "/100",
          schreiben !== null && "AI Schreiben " + schreiben + "/15 (including form)",
          speaking && "AI Sprechen " + sprechen + "/15",
          schreiben !== null && speaking && "AI estimate " + score({...entry, schreiben, sprechen}) + "/100",
        ].filter(Boolean).join(" · ");
      };
      update();
      const area = h("textarea", {readonly:true, "aria-label":"Submitted message"});
      area.value = message.text;
      add(detail, heading("Optional AI review"), comparison,
        note("First checks estimate the submitted exam. Retries count as practice. Original scores stay unchanged."),
        message.text.trim() ? window.A1.coach.writing(prompt, area, entry, update) : note("Blank message · 0/10"),
        entry.ratings.every(t=>typeof t.cue==="string") ? window.A1.coach.speaking(
          entry.ratings.map((t,i)=>[t.title+" "+t.cue,t.max,i>=entry.shown]), recording, entry, update, { examples: entry.ratings.map((t,i) => {
            let line=t.example;
            if (i===0) line=window.A1_EXAM_SS.sprechen1.sample;
            if (i===1) line=t.title.includes("Wohnort") ? "B-E-R-L-I-N" : t.title.includes("Straße") ? "P-A-R-K-W-E-G" : "M-I-L-L-E-R";
            if (i===2) line=t.title.includes("Hausnummer") ? "Meine Hausnummer ist zwölf." : t.title.includes("Postleitzahl") ? "Meine Postleitzahl ist eins null eins eins fünf." : "Meine Telefonnummer ist null eins zwei drei vier fünf sechs sieben acht neun.";
            return t.title + "\n" + line;
          }) }) : null);
    }
    add(detail,entry.ratings?.map(t=>h("p",null,t.title," · ",t.points+"/"+t.max," · ",t.example)),
      button("Clear saved responses",()=>{
        if (!confirm("Remove these responses and message? Your score will stay.")) return;
        delete entry.ai;
        delete entry.review;
        delete entry.ratings;
        save();
        detail.replaceWith(note("Responses cleared"));
      },"ghost"));
    return detail;
  }

  function finishExam(main,r,recording) {
    r.total=score(r);
    r.written=scaled(r.hoeren+r.lesen+r.schreiben);
    const first=getState().firstScores ??= {};
    for (const {id,points,max} of r.review) first[id] ??= {points,max,mode:r.mode,at:r.at};
    getState().mocks.push(r);
    save();
    markTask("mock");
    const weak=Object.keys(parts).sort((a,b)=>r[a]-r[b])[0];
    show(main,box(heading("Probeprüfung · "+r.mode),h("div",{class:"readout"},r.total+"/100"),
      h("b",null,r.total>=60?"bestanden · "+grade(r.total):grade(r.total)),
      note("Self-rated estimate · pass at 60 · "+r.repeated+" of "+r.ids.length+" listening, reading and writing tasks previously seen"+(r.overtime?" · overtime":"")+(r.audioIssue?" · audio issue":"")),
      Object.entries(parts).map(([k,name])=>h("div",{class:"row-between"},name,h("b",null,r[k]+"/15 · ≈"+scaled(r[k])+"/25"))),
      h("a",{class:"btn primary",href:"#"+weak},"Practice "+parts[weak]),note("Open Review answers for optional AI checks. Send any recording before leaving this page."),recording,review(r,recording)),
      button("Exam history",()=>renderIntro(main),"ghost"));
  }

  function renderIntro(main) {
    const mocks=getState().mocks;
    const used=window.A1_PAPERS.map(p=>p.hoeren1.some(it=>exposed(it.id)));
    const first = Math.max(0,used.indexOf(false));
    const picker=h("select",{"aria-label":"Reserved exam paper", onchange:()=>{
      timed.textContent=used[picker.selectedIndex]?"Start timed retake":"Start timed exam";
    }},used.map((seen,i)=>h("option",{value:i+1,selected:i===first},"Paper "+(i+1)+(seen?" · opened":" · unseen"))));
    const status=h("p",{role:"status"});
    const timed=button(used[first]?"Start timed retake":"Start timed exam",()=>start(main,true,Number(picker.value)));
    const mixed=button("Timed · mixed bank",()=>start(main,true),"ghost");
    timed.disabled=mixed.disabled=true;
    const check=button("▶ Check both voices",async e=>{
      const b=e.currentTarget;
      b.disabled=true;
      status.textContent="Listening for two German speakers…";
      let problem;
      const ok=await tts.speakLines([{voice:"f",text:"Guten Tag! Wie heißen Sie?"},{voice:"m",text:"Ich heiße Thomas Braun."}],{rate:1,onVoice:name=>{status.textContent=name;},onError:message=>{problem=message;}});
      b.disabled=false;
      timed.disabled=mixed.disabled=!ok;
      const same=tts.voiceFor("m")===tts.voiceFor("f");
      status.textContent=ok?(same?"One voice is used for both speakers. Choose a second voice in Guide if available.":"If you heard both lines clearly, begin."):problem || "Audio failed. Check German voices in Guide and retry.";
    },"ghost");
    show(main,h("h1",null,"Full mock exam"),note("These are unofficial app papers. For the official A1-Modellsatz, see Heute. 65 written minutes and about 15 minutes speaking. Self-rated estimate. Complete all four parts and reach 60/100. Rounded raw scores × 1.66, then round the total."),
      box(heading("Timed exam"),note("20 minutes of continuous audio, then 45 minutes for reading and writing in either order. Sections close automatically. Feedback follows speaking. Leaving loses the attempt."),
        note(used.filter(x=>!x).length+" of 6 reserved papers unseen. Opening a paper marks it as used. Mixed exams draw from practice."), picker,
        check,status,h("div",{class:"row"},timed,mixed)),
      box(heading("Guided practice"),note("Control playback and review each section. Overtime is recorded. Completed responses including your message stay in this browser until cleared."),
        button("Start mock exam",()=>start(main,false))),
      h("table",{class:"data"},Object.values(parts).map((name,i)=>h("tr",null,h("th",null,name),h("td",null,["6 + 4 + 5","5 + 5 + 5","5 + 10","3 + 6 + 6"][i]),h("td",null,[20,25,20,15][i]+" min")))),
      h("a",{href:"https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html",target:"_blank",rel:"noopener"},"Goethe recordings, speaking video and fresh papers ↗"),
      mocks.length ? [heading("Your results"),note("Earlier scores are preserved as recorded. Section scores are raw out of 15."),
        h("div",{class:"scroll-x"},h("table",{class:"data"},h("tr",null,["Date","Total","Mode",...Object.values(parts)].map(x=>h("th",null,x))),
          mocks.slice().reverse().map(m=>h("tr",null,h("td",null,new Date(m.at).toLocaleDateString("de-DE")),h("td",null,h("b",null,m.total+"/100")),
            h("td",null,(m.mode||"Legacy")+(m.reserve?" · Paper "+(m.paper||1):"")+(m.overtime?" · overtime":"")+(m.audioIssue?" · audio issue":"")),
            Object.keys(parts).map(k=>h("td",null,m[k]??"—")))))),
        mocks.slice().reverse().filter(m=>m.review).map(m=>box(note(new Date(m.at).toLocaleString("de-DE")+" · "+m.mode+" · "+m.repeated+" repeats"),review(m)))] : null);
  }

  window.A1.mock={lastMock,scaled,grade,score,buildExam};
  route("probe",renderIntro);
})();
