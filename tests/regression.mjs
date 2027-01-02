// Run against the built app in a disposable browser context. Never touch live progress.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const file = process.env.STUDY_URL || new URL("../dist/index.html",import.meta.url).href;
const browser=await chromium.launch({channel:"chrome"});
const page=await browser.newPage({viewport:{width:375,height:800}});
page.setDefaultTimeout(5000);
const errors=[];
page.on("pageerror",error=>errors.push(error.message));
const button=name=>page.getByRole("button",{name,exact:true});
const click=name=>button(name).click();
const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("goethe-a1-v1")));
try {
  if (!file.startsWith("https:")) await page.route("https:**",route=>route.abort());
  const calls = [];
  const code = "coach_" + "b".repeat(64);
  await page.route("https://coach.example.workers.dev/**", async route => {
    const req = route.request();
    assert.equal(req.headers().authorization, "Bearer " + code);
    const data = req.postDataJSON();
    const path = new URL(req.url()).pathname;
    calls.push(path);
    const json = path === "/check" ? { ready:true, usage:{month:"2026-12",spent:5000,held:0,checks:1,input:1000,output:800} } : path === "/transcribe" ? { text:"Ich bin Alex." } : {
      rows:data.criteria.map(() => ({credit:data.answer.includes("retry") ? "partial" : "full", reason:"Clearly answered."})),
      example:"Guten Tag!", corrections:[{original:"<i>hi</i>",better:"Hallo",why:"Greeting"}], next:"Review verbs.",
    };
    await route.fulfill({ json, headers:{"Access-Control-Allow-Origin":"*"} });
  });
  await page.clock.install();
  await page.addInitScript(()=>{
    window.spoken=[];
    Object.defineProperty(window,"speechSynthesis",{value:{
      speak(u){window.spoken.push(u.text); if(window.failAudio) u.onerror({error:"audio-busy"}); else u.onend();},
      cancel(){},getVoices(){return [{lang:"de-DE",name:"Anna",localService:true}];},addEventListener(){}
    }});
    window.SpeechSynthesisUtterance=function(text){this.text=text;};
    window.stops=0;
    Object.defineProperty(navigator,"mediaDevices",{value:{getUserMedia:async()=>({getTracks:()=>[{stop(){window.stops++;}}]})}});
    window.MediaRecorder=class {
      constructor(stream){this.stream=stream;}
      start(){this.state="recording";}
      stop(){this.state="inactive";this.ondataavailable({data:new Blob(["voice"])});this.onstop();}
    };
  });
  await page.goto(file);
  await page.getByText("Official Goethe papers · Start Deutsch 1",{exact:true}).waitFor();
  assert.match(await page.getByRole("link",{name:/Modellsatz · question paper/}).getAttribute("href"),/sd_1_modellsatz[.]pdf$/);
  assert.match(await page.getByRole("link",{name:/Modellsatz · listening recording/}).getAttribute("href"),/pruefungstraining_1_hoeren_a1_erwachsene[.]mp4$/);
  assert.equal(await page.getByText("Take the official baseline now.",{exact:false}).count(),0);
  const old={at:new Date(2026,11,28,12).getTime(),hoeren:10,lesen:10,sprechen:12,schreiben:10,total:70,written:50};
  await page.evaluate(m=>{
    localStorage.setItem("goethe-a1-v1",JSON.stringify({v:1,mocks:[m],settings:{rate:0.75},cards:{name:{box:2,due:1}},profile:{name:"Test"}}));
  },old);
  await page.reload();
  assert.match(await page.locator(".readout").first().innerText(),/^70/);
  const probe=await page.evaluate(()=>{
    const {mock,items,getState,skillOfTheDay}=A1;
    for (const pool of [A1_EXAM_HL,...A1_PAPERS]) {
      for (const skill of ["hoeren","lesen"]) for (const teil of [1,2,3]) {
        for (const item of pool[skill+teil]) {
          const r=items[skill](item,teil,{exam:true});
          const keys=item.statements?.map(s=>s.answer) ?? [item.answer];
          const groups=r.el.querySelectorAll(".rf,.choices");
          if (keys.length!==groups.length) throw Error(item.id);
          keys.forEach((value,i)=>{
            const index=typeof value==="boolean" ? Number(!value) : typeof value==="number" ? value : Number(value==="b");
            const buttons=groups[i].querySelectorAll("button");
            for(let j=0;j<buttons.length;j++) if(j!==index) {
              buttons[j].click();
              if(r.score()!==i) throw Error(item.id+" incorrect choice awarded");
            }
            buttons[index].click();
          });
          r.reveal();
          if(r.score()!==r.max || r.el.querySelectorAll(".correct").length!==keys.length) throw Error(item.id);
        }
      }
    }
    // Score each new form through the rendered controls, including distractors.
    for(const paper of A1_PAPERS.slice(1)){
      const item=paper.schreiben1[0];
      const form=items.form(item,{exam:true});
      if(form.score()!==0) throw Error("Blank form "+item.id);
      for(const [index,field] of item.fields.entries()){
        if(field.given!==undefined) continue;
        if(field.choices){
          const buttons=Array.from(form.el.querySelectorAll('[role="group"]'))
            .find(el=>el.getAttribute("aria-label")===field.label).querySelectorAll("button");
          const before=form.score();
          for(const btn of buttons) if(!field.answer.includes(btn.textContent))btn.click();
          if(form.score()!==before) throw Error("Wrong choice awarded "+item.id);
          Array.from(buttons).find(btn=>field.answer.includes(btn.textContent)).click();
        }else form.el.querySelector("#"+item.id+"-f"+index).value=field.answer[0];
      }
      if(form.score()!==5) throw Error("Incorrect form score "+item.id);
    }
    const original=Math.random;
    function generate(key,sequence) {
      Math.random=()=>sequence.shift() ?? 0;
      try { return A1.zahlen.MODES[key].gen(); } finally { Math.random=original; }
    }
    const train=generate("uhrzeit",[0.9,14/24,0.55]);
    if(!train.answers.includes("14:30") || train.answers.includes("2:30")) throw Error("24-hour drill");
    if(generate("uhrzeit",[0,0,0.99]).say!=="Es ist ein Uhr.") throw Error("ein Uhr");
    if(!generate("datum",[0.9,0,0.999]).say.includes("einunddreißigsten")) throw Error("month end");
    const scores=[[8,8,8,12],[7,8,8.5,12],[0,0,0,0],[15,15,15,15],[10,10,10,12]]
      .map(([hoeren,lesen,schreiben,sprechen])=>mock.score({hoeren,lesen,schreiben,sprechen}));
    const data=getState();
    for(const key of ["hoeren","lesen","schreiben","sprechen"]) data.skills[key]={recent:[Number(key!=="lesen")],total:1,right:0};
    const rotation=new Set(Array.from({length:8},(_,i)=>skillOfTheDay(i).key));
    const patterns=new Set();
    for(let i=0;i<100;i++){
      const exam=mock.buildExam();
      const pattern=exam.lesen.flatMap(x=>x.it.statements||[]).map(s=>Number(s.answer)).join("");
      if(pattern.length!==5 || exam.hoeren.length!==15) throw Error("Wrong task count");
      patterns.add(pattern);
    }
    const checks=[...A1_EXAM_SS.schreiben2,...A1_PAPERS.flatMap(p=>p.schreiben2)].filter(x=>items.autoChecks(x,x.sample).some(y=>!y.ok)).map(x=>x.id);
    const date={label:"Datum",answer:["9.8."]};
    const forms=[items.formMatches("9.08",date),items.formMatches("09.09",date),items.formMatches("1234",{label:"PLZ",answer:["01234"]})];
    const formal=items.autoChecks({formal:true},"Hallo Lena, wann kommst du?");
    const informal=items.autoChecks({formal:false},"Liebe Lena, kommen Sie mit?");
    const ids=A1_VOCAB.map(w=>w.id);
    const bank=Object.values(A1_EXAM_HL).flat();
    for (const [i,paper] of A1_PAPERS.entries()) {
      const exam=mock.buildExam(i+1);
      const ids=new Set(Object.values(paper).flat().map(x=>x.id));
      for (const x of [...exam.hoeren,...exam.lesen]) if(!ids.has(x.it.id)) throw Error("Cross-paper leak");
      if(exam.form.id!==paper.schreiben1[0].id || exam.message.id!==paper.schreiben2[0].id) throw Error("Wrong writing paper");
      if(exam.themes.some(t=>!paper.sprechen2.includes(t)) || exam.cards.some(c=>!paper.sprechen3.includes(c))) throw Error("Wrong speaking paper");
    }
    const paper=A1_PAPERS.flatMap(p=>Object.values(p).flat());
    if (paper.some(x=>x.id && bank.some(y=>y.id===x.id))) throw Error("Reserved question leaked");
    for (const x of [...bank,...paper]) {
      if(x.options && !x.options[x.answer]) throw Error(x.id);
      if(x.fields && x.fields.filter(f=>f.answer).length!==5) throw Error(x.id);
    }
    return {scores,rotation:rotation.size,patterns:patterns.size,checks,forms,register:[formal[0].ok,formal[3].ok,informal[3].ok],
      unique:ids.length===new Set(ids).size,mapped:A1_VOCAB.filter(w=>w.page).length};
  });
  assert.deepEqual(probe.scores,[60,60,0,100,70]);
  assert.equal(probe.rotation,4);
  assert.ok(probe.patterns>5);
  assert.deepEqual(probe.forms,[true,false,false]);
  assert.deepEqual(probe.checks,[]);
  assert.deepEqual(probe.register,[false,false,false]);
  assert.ok(probe.unique && probe.mapped>500);
  console.log("PASS legacy result, rotation, scoring, reading variation, form checks, writing models, deck and reserved IDs");
  await page.evaluate(()=>{
    const s=A1.getState();
    s.mocks=[];
    A1.render();
  });
  assert.match(await page.locator(".readout").first().innerText(),/^--/);
  await page.reload();
  await page.evaluate(()=>{
    const ex=A1_GRAMMAR.flatMap(l=>l.exercises).find(x=>x.type==="mc" && x.answer===0 && x.options.length===3);
    const original=Math.random;
    const main=document.createElement("main");
    try {
      for (const [index,random] of [0.99,0.4,0].entries()) {
        Math.random=()=>random;
        A1.grammar.renderLesson(main,{title:"Test",html:"",exercises:[ex]});
        main.querySelector("button.primary").click();
        const choices=main.querySelectorAll(".choice");
        if (!choices[index].textContent.endsWith(ex.options[ex.answer])) throw Error("Answer position "+index);
        choices[index].click();
        if (!choices[index].classList.contains("correct")) throw Error("Grading position "+index);
      }
    } finally { Math.random=original; }
  });
  await page.selectOption("#section-picker","hoeren");
  await page.getByText("Official listening",{exact:false}).first().waitFor();
  assert.equal(await page.locator("audio[preload=none]").count(),3);
  assert.equal(await page.locator("a[href$='.pdf']").count(),3);
  await page.selectOption("#section-picker","wortschatz");
  await page.getByText("1 of 777 encountered", {exact:true}).waitFor();
  assert.match(await page.locator("main").innerText(),/0 mastered · 1 learning · 776 unseen/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const destination=await page.evaluate(()=>{
    const x=A1_EXAM_HL.hoeren1.find(w=>w.id==="x-h1-15-1");
    return [x.options[x.answer],x.en];
  });
  assert.equal(destination[0],"Bremen");
  assert.match(destination[1],/via Dresden.*until Bremen/);
  await page.selectOption("#vocab-topic","official");
  await page.getByText("1 of 777 encountered", {exact:true}).waitFor();
  console.log("PASS whole-deck coverage, legacy card, mobile layout and Dresden/Bremen listening explanation");
  assert.equal(await page.locator(".list-row").count(),probe.mapped);
  await page.selectOption("#section-picker","pruefung");
  await page.locator(".coach input[type=url]").fill("https://coach.example.workers.dev/");
  const password = page.locator(".coach input[type=password]");
  await password.fill("invalid");
  await click("Connect coach");
  assert.equal(calls.length, 0);
  await password.fill(code);
  await click("Connect coach");
  await page.getByText("Connected in this tab").waitFor();
  await page.getByText(/0.0050 estimated of/).waitFor();
  assert.ok(!JSON.stringify(await state()).includes(code));
  await page.reload();
  await page.getByText("Connected in this tab").waitFor();
  await page.selectOption("#section-picker","probe");
  await page.getByText("70/100",{exact:true}).waitFor();
  await page.evaluate(()=>window.failAudio=true);
  await click("▶ Check both voices");
  assert.ok(await button("Start timed exam").isDisabled());
  await page.evaluate(()=>window.failAudio=false);
  await click("▶ Check both voices");
  await page.clock.runFor(1100);
  await click("Start timed exam");
  assert.equal(await button("▶ Play audio").count(),0);
  await page.evaluate(()=>window.failAudio=true);
  await page.clock.runFor(9500);
  await page.evaluate(()=>window.failAudio=false);
  await click("Retry audio");
  await page.clock.runFor(18000);
  assert.ok((await page.evaluate(()=>window.spoken.length))>6);
  await page.clock.runFor(15*60*1000);
  assert.match(await page.locator(".audio-progress").innerText(),/Audio complete/);
  const plays = await page.evaluate(()=>{
    const counts=pool=>pool.map(item=>{
      const first=Array.isArray(item.script) ? item.script[0].text : item.script;
      return spoken.filter(x=>x===first.split(/(?<=[.!?])\s+/)[0]).length;
    });
    return [counts(A1_PAPER.hoeren1),counts(A1_PAPER.hoeren2),counts(A1_PAPER.hoeren3)];
  });
  assert.equal(plays[0].filter(x=>x===3).length,1); // Failed first line plus successful retry
  assert.equal(plays[0].filter(x=>x===2).length,5);
  assert.deepEqual(plays[1],[1,1,1,1]);
  assert.deepEqual(plays[2],[2,2,2,2,2]);
  await page.clock.fastForward(5*60*1000);
  await page.locator("#writing").waitFor();
  assert.equal(await page.locator(".correct").count(),0);
  assert.equal(await page.locator("textarea").getAttribute("placeholder"),"");
  await page.fill("textarea","Meine Tasche ist grün.");
  await page.locator(".rf button").first().click();
  await page.locator(".rf button").nth(1).click();
  assert.ok(await page.locator(".rf button").nth(1).evaluate(b=>b.classList.contains("selected")));
  await page.clock.fastForward(45*60*1000);
  await button("Next prompt").waitFor();
  assert.equal(await page.locator("summary").count(),0);
  await click("Record yourself");
  await click("Stop recording");
  assert.ok(await page.locator("audio").isVisible());
  await click("Next prompt");
  await page.clock.fastForward(15*60*1000);
  await page.getByText("Schreiben · review").waitFor();
  assert.ok(await page.locator("textarea").evaluate(el=>el.readOnly));
  for (const row of await page.locator("#writing .panel.stack .stack-sm .row").all()) await row.locator("button").last().click();
  await click("Save score & continue to Sprechen");
  for (const b of await button("Complete and clear").all()) await b.click();
  await click("Finish Sprechen");
  assert.deepEqual(calls, ["/check"]);
  const saved=await state();
  assert.equal(saved.mocks.length,2);
  assert.deepEqual(saved.mocks[0],old);
  assert.equal(saved.mocks[1].mode,"Timed");
  assert.equal(saved.mocks[1].sprechen,2);
  assert.equal(saved.mocks[1].review.at(-1).text,"Meine Tasche ist grün.");
  assert.equal(saved.mocks[1].audioIssue,true);
  assert.equal(saved.cards.name.box,2);
  assert.equal(saved.profile.name,"Test");
  await page.locator("summary").first().click();
  const write = page.locator("details.coach").first();
  const speak = page.locator("details.coach").last();
  await write.locator("summary").click();
  await write.getByText("Check with AI").click();
  await write.getByText("AI estimate · 10/10").waitFor();
  assert.equal(await write.locator("i").count(),0);
  await write.getByText("Try again",{exact:true}).click();
  await write.locator("textarea").fill("Meine Tasche ist rot. retry");
  await write.getByText("Check with AI").click();
  await write.getByText("Compared · 10/10 → 5/10").waitFor();
  await write.getByText("Try again",{exact:true}).click();
  await write.locator("textarea").fill("Meine Tasche ist grün.");
  await write.getByText("Check with AI").click();
  await write.getByText(/Reused saved feedback/).waitFor();
  await speak.locator("summary").click();
  page.once("dialog",d=>d.dismiss());
  await click("Send recording for transcription");
  assert.ok(!calls.includes("/transcribe"));
  page.once("dialog",d=>d.accept());
  await click("Send recording for transcription");
  await speak.getByText(/Check the transcript/).waitFor();
  assert.equal(await speak.locator("textarea").inputValue(),"Ich bin Alex.");
  await speak.locator("textarea").fill("Ich bin Tim.");
  await speak.getByText("Check with AI").click();
  await speak.getByText("AI estimate · 2/15").waitFor();
  const graded = (await state()).mocks[1];
  assert.equal(graded.total,saved.mocks[1].total);
  assert.equal(graded.ai.speaking.answer,"Ich bin Tim.");
  assert.equal(graded.ai.writing.points,10);
  assert.equal((await state()).coachHistory[0].points,5);
  assert.deepEqual(calls, ["/check","/grade","/grade","/transcribe","/grade"]);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  page.once("dialog",d=>d.accept());
  await click("Clear saved responses");
  assert.equal((await state()).mocks[1].ai,undefined);
  console.log("PASS coach access, mock gating, transcription consent, correction, retry and original scores");
  assert.equal((await state()).mocks[1].review,undefined);
  await page.reload();
  assert.deepEqual((await state()).mocks[0],old);
  await button("Start timed exam").waitFor();
  const picker = page.getByLabel("Reserved exam paper");
  assert.equal(await picker.inputValue(),"2");
  await picker.selectOption("1");
  await button("Start timed retake").waitFor();
  await page.selectOption("#section-picker","pruefung");
  await page.selectOption("#section-picker","heute");
  await page.locator(".routine button").nth(3).click();
  await page.locator('[aria-label="Ihre Nachricht"]').fill("Liebe Maria, danke!");
  await page.locator("details.coach summary").click();
  await click("Check with AI");
  await page.getByText("AI estimate · 10/10").waitFor();
  await click("Finish & compare");
  await click("Try again");
  await page.locator('[aria-label="Message retry"]').fill("Hallo Maria, retry");
  await click("Check with AI");
  await page.getByText("Compared · 10/10 → 5/10").waitFor();
  assert.equal(await page.locator('[aria-label="Ihre Nachricht"]').inputValue(),"Liebe Maria, danke!");
  await click("Back to Heute");
  if(await page.evaluate(()=>A1.dayNumber()%2===0)) await page.clock.fastForward(86400000);
  await page.evaluate(()=>{
    const routine=A1.today().routine ??= {};
    routine.sprechen={left:420000,...routine.sprechen,theme:"Gesundheit",words:["Gemüse","Arzt"],cards:["sp3-30","sp3-23"],spell:"Schöneberg",number:"Telefonnummer"};
    A1.save();
  });
  await page.locator(".routine button").nth(4).click();
  await button("Hear question").waitFor();
  const shown=await page.locator("main").innerText();
  for(const cue of ["Gesundheit using „Gemüse“ (du)", "Wann warst du zum letzten Mal beim Arzt?", "Apfel (du)", "Gib mir bitte die Milch!"]) assert.ok(shown.includes(cue),cue);
  assert.ok(!shown.includes("Ich war im März beim Arzt."));
  await page.locator("details.coach summary").click();
  const transcript=page.getByLabel("German transcript");
  await transcript.fill("Ich bin Alex. S-C-H-Ö-N-E-B-I-R-G.");
  await page.getByText(/Letter 8 in the transcript is I/).waitFor();
  await click("Check with AI");
  await page.getByText("AI estimate · 8.5/9").waitFor();
  const feedback=(await state()).coachHistory.at(-1);
  assert.equal(feedback.examples.length,7);
  for(const [i,line] of ["S-C-H-Ö-N-E-B-E-R-G","Meine Telefonnummer","Gemüse","Ich war im März beim Arzt.","Gib mir bitte einen Apfel!","Ja, gern. Hier, bitte."].entries()) assert.ok(feedback.examples[i+1].split("\n").at(-1).includes(line),line);
  assert.equal(feedback.rows[1].points,0.5);
  await click("Try again");
  await transcript.fill("Ich bin Alex. S-C-H-Ö-N-E-B-E-R-G.");
  assert.equal(await page.locator("p[role=status]").filter({hasText:"Letter 8"}).count(),0);
  await click("Check with AI");
  await page.getByText("AI estimate · 9/9").waitFor();
  await click("Back to Heute");
  await page.selectOption("#section-picker","pruefung");
  assert.ok(!(await state()).coachHistory.some(r=>JSON.stringify(r).includes(code)));
  console.log("PASS connected daily writing, locked draft retry, speaking and local history");
  await click("Disconnect");
  assert.equal(await page.evaluate(()=>sessionStorage.getItem("a1-coach-session")),null);
  const downloaded=page.waitForEvent("download");
  await click("Download backup");
  const backup=await downloaded;
  const {readFile}=await import("node:fs/promises");
  assert.deepEqual(JSON.parse(await readFile(await backup.path(),"utf8")).mocks[0],old);
  await page.selectOption("#section-picker","probe");
  await click("Start mock exam");
  const players=button("▶ Play audio");
  await players.first().click();
  await page.clock.runFor(2400);
  await players.nth(1).click();
  await page.clock.runFor(3000);
  assert.match(await page.locator(".panel.stack-sm").first().innerText(),/interrupted/i);
  page.once("dialog",d=>d.dismiss());
  await page.selectOption("#section-picker","heute");
  await page.waitForFunction(()=>location.hash==="#probe");
  assert.equal(await page.locator(".timer").count(),1);
  page.once("dialog",d=>d.accept());
  await page.selectOption("#section-picker","heute");
  await page.locator(".plan.routine").waitFor();
  const stopped=await page.evaluate(()=>spoken.length);
  await page.clock.runFor(6000);
  assert.equal(await page.evaluate(()=>spoken.length),stopped);
  assert.deepEqual(errors,[]);
  console.log("PASS timed deadlines, audio retry, mobile navigation, recording, history, clearing and backup");
} finally {
  await browser.close();
}
