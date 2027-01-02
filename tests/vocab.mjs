import assert from "node:assert/strict";
import {banks} from "../src/data/extra.mjs";

let day=50, days=10;
const state={settings:{newPerDay:15},newIntro:{day,count:0},cards:{}};
const today={reviews:0};
globalThis.window={A1:{
  getState:()=>state,dayNumber:()=>day,daysUntil:()=>days,today:()=>today,
  shuffle:list=>list.slice().reverse(),route(){},save(){}
}};
await import("../src/data/vocab.js");
await import("../src/vocab-view.js");
const deck=window.A1_VOCAB;
const {schedule,summary,grade,pace,introduce}=window.A1.vocab;
assert.equal(deck.length,777);
assert.equal(summary().fresh,deck.length);
assert.equal(schedule(deck).length,15);
assert.ok(new Set(schedule(deck).map(w=>w.t)).size>=10);
const official=deck.find(w=>w.page);
const other=deck.find(w=>!w.page && w.t===official.t);
assert.equal(schedule([official,other])[0],official);
assert.match(pace(),/78 new words/);
assert.match(pace(),/627 would remain unseen/);
const words=deck.slice(0,100);
for (const [i,w] of words.entries()) {
  if(i<20)continue;
  state.cards[w.id]={box:i>=80?4:i>=60?1:2,due:i<40?51:50,reps:5,lapses:i<80?1:0};
}
const original=JSON.stringify(state.cards);
const runs=schedule(words,20);
assert.equal(JSON.stringify(state.cards),original);
assert.equal(new Set(runs).size,20);
assert.deepEqual([0,2,1,4].map(box=>runs.filter(w=>(state.cards[w.id]?.box??0)===box).length),[8,7,3,2]);
assert.ok(schedule(words).every(w=>!state.cards[w.id] || state.cards[w.id].due<=day));
assert.equal(schedule(words).length,75);
const missed=words[60];
grade(missed,"good");
assert.equal(state.cards[missed.id].pendingMiss,false);
assert.equal(state.cards[missed.id].lapses,1);
assert.ok(!schedule(words).includes(missed));
const fresh=words[0];
assert.ok(introduce(fresh));
assert.ok(introduce(fresh));
assert.equal(state.newIntro.count,1);
grade(fresh,"good");
assert.equal(state.cards[fresh.id].due,day+1);
assert.equal(summary().newLeft,14);
state.settings.newPerDay=0;
assert.equal(schedule(words.slice(1,20)).length,0);
assert.equal(introduce(words[1]),false);
assert.ok(schedule(words).length>0);
day++;
state.settings.newPerDay=60;
assert.equal(summary().newLeft,60);
assert.ok(schedule(words).includes(fresh));
assert.equal(schedule(deck,20).length,20);
assert.ok(!pace().includes("NaN"));
days=0;
assert.match(pace(),/available today/);
const trip=banks.hoeren1.find(x=>x.id==="x-h1-15-1");
assert.equal(trip.options[trip.answer],"Bremen");
assert.match(trip.en,/via Dresden.*until Bremen/);
console.log("PASS mixed vocabulary, topic variety, Goethe priority, recovery, caps, cooldown, pacing and Bremen clue");
