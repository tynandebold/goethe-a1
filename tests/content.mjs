import assert from "node:assert/strict";
import {banks} from "../src/data/extra.mjs";
import {papers} from "../src/data/reserved.mjs";
globalThis.window = {};
await import("../src/data/exam-hl.js");
await import("../src/data/paper.js");
const practice=window.A1_EXAM_HL;
for (const key of Object.keys(banks)) practice[key].push(...banks[key]);
const allPapers = [window.A1_PAPER,...papers];
assert.equal(allPapers.length,6);
const parts = ["hoeren1","hoeren2","hoeren3","lesen1","lesen2","lesen3"];
const ids = new Set(), material = new Set(), prompts = new Set();
const state = {seen:{}};
window.A1 = {getState:()=>state,shuffle:list=>list.slice().reverse()};
await import("../src/rotation.js");
const {rotation} = window.A1;
const clean = str=>str.toLowerCase().replace(/\s+/g," ").trim();
// Reviewed non-literal keys and the evidence a listener needs to recognize.
// A slot reorder must never silently change the answer to an authored clue.
const clues = {
  "1-1-0":["mit dem Bus","nehme heute den Bus"],
  "1-1-1":["zu Fuß","laufe heute"],
  "1-1-2":["mit der Bahn","Bahn genommen"],
  "1-4-0":["Freitag","Tag nach Donnerstag"],
  "1-4-1":["Dienstag","Tag vor Mittwoch"],
  "1-5-0":["dreißig","fünfzig Euro","zwanzig Euro weniger"],
  "1-5-1":["fünfzig","hundert Euro","die Hälfte"],
  "1-12-0":["sechs","sieben Personen","einen Platz weniger"],
  "1-12-1":["acht","vier Personen","doppelt so viele"],
  "1-14-0":["15","drei Uhr nachmittags"],
  "1-14-1":["10","zehn Uhr"],
  "1-17-0":["42","zweiundvierzig"],
  "1-18-0":["19","20 Uhr","eine Stunde früher"],
  "1-19-0":["sechs","drei Nächte","doppelt so lange"],
  "1-31-0":["kochen","Mittagessen machen"],
  "1-31-1":["telefonieren","Mutter anrufen"],
  "1-31-2":["einkaufen","Brot und Milch kaufen"],
  "1-32-0":["10","11 Uhr","eine Stunde früher"],
  "1-32-1":["12","zwölf Uhr"],
  "3-0-4":["mit dem Rad","nehme das Fahrrad"],
  "3-1-4":["Samstag","Freitag","einen Tag später"],
  "3-2-4":["einen Ausweis","Personalausweis"],
  "3-3-4":["am Eingang","an der Tür"],
  "3-4-4":["11","bis zehn","eine Stunde später"],
  "3-5-4":["30","fünfzig Euro","Zwanzig Euro","den Rest"],
  "3-6-4":["die Uhr","Armbanduhr"],
  "3-7-4":["14","zwei Uhr nachmittags"],
  "3-10-4":["die Küche putzen","in der Küche","sauber machen"],
  "3-11-4":["sechs","beiden Söhne","vier Kinder"],
  "3-12-4":["März","einen Monat vor April"],
  "3-13-4":["am Sportplatz","Fußballtraining","am Platz"],
};
function checkEvidence(x,script){
  const key=x.options[x.answer];
  const clue=clues[x.id.slice(3)];
  if (clue) {
    assert.equal(key,clue[0],x.id);
    for(const word of clue.slice(1))assert.ok(script.includes(word),x.id+" "+word);
  } else if (x.family==="x-h3-9") {
    const digits=[...key].map(n=>({2:"zwei",4:"vier",6:"sechs"})[n]).join(", ");
    assert.ok(script.replace("Durchwahl ist ","Durchwahl ").includes("Durchwahl "+digits),x.id);
    assert.doesNotMatch(script,/\d/);
  } else assert.ok(clean(script).includes(clean(key)),x.id);
}
const itemById=new Map([banks,...papers].flatMap(b=>Object.values(b).flat()).map(x=>[x.id,x]));
assert.equal(itemById.size,642);
for (const [id,[key,clue]] of Object.entries({
  "x-h1-8-1":["20","19 Uhr"],
  "x-h1-0-1":["August","ab August frei"],
  "x-h1-22-1":["ein Käsebrot","Dann bitte ein Käsebrot"],
  "x-h1-25-1":["550","mit Balkon kostet 550"],
  "paper-3-h1-1":["Eine schwarze Tasche","Welche Tasche wird gesucht"],
  "paper-6-h1-2":["11:15","Wann sind die Blumen fertig"],
})){
  const x=itemById.get(id);
  assert.equal(x.options[x.answer],key);
  assert.ok([x.intro,...x.script.map(t=>t.text)].join(" ").includes(clue),id);
}
assert.equal(itemById.get("paper-2-h2-0").answer,false);
assert.match(itemById.get("paper-2-h2-0").script,/dürfen Sie nichts trinken/);
assert.equal(new Set(papers.flatMap(p=>p.sprechen3.map(x=>x.response))).size,20);
assert.equal(new Set(papers.map(p=>p.schreiben1[0].fields.map(f=>f.label).join("|"))).size,5);
for(const b of [banks,...papers]){
  for(const x of Object.values(b).flat())assert.doesNotMatch(JSON.stringify(x),/undefined|[¶^~@%*#]/,x.id);
  for (const x of b.hoeren1) for(const t of x.script)assert.match(t.text,/^[A-ZÄÖÜ0-9]/,x.id);
}
for(const bank of [practice,...allPapers]) {
  const mock = bank!==practice;
  assert.deepEqual(parts.map(k=>bank[k].length),mock?[6,4,5,2,5,5]:[120,80,100,50,100,100]);
  if(mock) {
    assert.equal(bank.lesen1.reduce((n,x)=>n+x.statements.length,0),5);
    assert.deepEqual(["schreiben1","schreiben2","sprechen2","sprechen3"].map(k=>bank[k].length),[1,1,2,4]);
    assert.ok(bank.sprechen2.every(x=>x.cards.length>=2));
    assert.equal(bank.schreiben2[0].points.length,3);
    const form=bank.schreiben1[0];
    assert.equal(form.fields.filter(f=>f.answer).length,5);
    for(const f of form.fields.filter(f=>f.choices))assert.equal(f.choices.filter(c=>f.answer.includes(c)).length,1);
  }
  for(const item of Object.values(bank).flat()) if(item.id){
    assert.ok(!ids.has(item.id),item.id); ids.add(item.id);
  }
  for(const part of parts) for(const x of bank[part]) {
    const script = Array.isArray(x.script)?x.script.map(l=>l.text).join(" "):x.script;
    const source=script||x.text||x.sign||x.situation;
    assert.ok(source.trim() && !material.has(clean(source)),x.id);
    material.add(clean(source));
    const prompt=clean(x.statement||x.situation||x.text||x.intro+" "+x.options.slice().sort().join(" "));
    assert.ok(!prompts.has(prompt),x.id);
    prompts.add(prompt);
    if(x.family) assert.doesNotMatch(JSON.stringify(x),/undefined|[~#@%*]/);
    if(part==="hoeren1")assert.ok(x.script.length>=2 && x.script.every(l=>l.text && ["f","m"].includes(l.s)));
    if(x.options) {
      assert.equal(x.options.length,3);
      assert.equal(new Set(x.options.map(clean)).size,3);
      assert.ok(x.options[x.answer]?.trim());
      if(x.family)checkEvidence(x,script);
      const shuffled=rotation.prepare(x);
      assert.equal(shuffled.options[shuffled.answer],x.options[x.answer]);
      const old={ [x.id]:{choices:[0]} };
      assert.deepEqual(rotation.prepare(x,old).options,x.options);
    } else if(part==="lesen2"){
      assert.notEqual(clean(x.a.text),clean(x.b.text));
      assert.ok(x[x.answer]?.title);
      const swapped=rotation.prepare(x);
      assert.deepEqual(swapped[swapped.answer],x[x.answer]);
    } else if(x.statements){
      assert.ok([2,3].includes(x.statements.length));
      assert.equal(new Set(x.statements.map(s=>s.s)).size,x.statements.length);
      assert.ok(x.statements.every(s=>s.s && typeof s.answer==="boolean"));
    } else assert.ok(x.statement && typeof x.answer==="boolean");
  }
}
assert.equal(material.size,550+6*27);
const day=86400000;
const [newItem,miss,correct,recent]=practice.hoeren1;
for(const item of [miss,correct,recent]){
  rotation.show(item);
  state.seen[item.id]=Number(item!==miss);
  state.encounters[item.id].last -= item===recent ? day : 8*day;
}
const totals = [0,0,0];
for(let slot=0;slot<20;slot++){
  state.rotationIndex=slot;
  const pool = [newItem,miss,correct,recent];
  const chosen=rotation.pick(pool)[0];
  assert.notEqual(chosen,recent);
  totals[pool.indexOf(chosen)]++;
}
assert.deepEqual(totals,[16,3,1]);
assert.equal(rotation.pick([recent,newItem],1,true)[0],newItem);
console.log("PASS 550 practice tasks, 6 separate papers, unique sources, distractors, answer remapping, rotation and cooldown");
