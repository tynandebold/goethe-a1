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
      if(x.family)assert.ok(script.includes(x.options[x.answer]),x.id);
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
