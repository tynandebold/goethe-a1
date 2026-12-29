import assert from "node:assert/strict";
import worker from "../worker/index.mjs";

const origin = "https://tynandebold.com";
const code = "coach_" + "a".repeat(64);
const input = {kind:"writing", task:"Eine Nachricht", criteria:["a","b","c","form"], answer:"Hallo!"};
let allowed = true, calls = 0, broken = false;
const env = {
  ANTHROPIC_API_KEY:"test-only", COACH_TOKEN:code,
  LIMIT:{async limit(){ return { success: allowed }; }},
  AI:{async run(model, data) {
    assert.equal(model,"@cf/openai/whisper-large-v3-turbo");
    assert.equal(data.language,"de");
    assert.equal(data.audio,"YWJj");
    return {text:"Hallo"};
  }},
};
async function send(path, data=input, headers={}, config=env, method="POST") {
  const body = JSON.stringify(data);
  const request = new Request("https://example.test/" + path, { method, body,
    headers:{"Content-Length":Buffer.byteLength(body).toString(),"Content-Type":"application/json",
      Origin:origin, Authorization:"Bearer " + code, ...headers} });
  return worker.fetch(request, config);
}
const original = globalThis.fetch;
try {
  globalThis.fetch = async (url, opts) => {
    calls++;
    assert.equal(opts.headers["x-api-key"],env.ANTHROPIC_API_KEY);
    if (url.endsWith("/models/claude-haiku-4-5")) return Response.json({id:"test"});
    assert.equal(url,"https://api.anthropic.com/v1/messages");
    const payload = JSON.parse(opts.body);
    assert.equal(payload.model,"claude-haiku-4-5");
    assert.equal(payload.output_config.format.type,"json_schema");
    assert.equal(payload.max_tokens,2000);
    const task = JSON.parse(payload.messages[0].content);
    assert.ok(!task.profile);
    const keys = Object.keys(task.criteria);
    assert.deepEqual(payload.output_config.format.schema.properties.rows.required, keys);
    const rows = Object.fromEntries(keys.reverse().map(key=>[key,{credit:"partial",reason:key}]));
    if (broken) delete rows.criterion_1;
    const result = {rows,
      corrections:["Hallo","Sie","Ihnen"].map(original=>({original,better:"Guten Tag",why:"Greeting"})),example:"Guten Tag",next:"Check spelling"};
    return Response.json({stop_reason:"end_turn",content:[{text:JSON.stringify(result)}]});
  };
  assert.equal((await send("check",{}, {},env,"OPTIONS")).status,204);
  assert.equal((await send("check",{}, {},{})).status,503);
  assert.equal((await send("check",{}, {Origin:"https://other.example"})).status,403);
  assert.equal((await send("grade",input,{Authorization:"Bearer wrong"})).status,401);
  assert.equal((await send("transcribe",{audio:"YWJj"},{Authorization:""})).status,401);
  allowed = false;
  assert.equal((await send("grade")).status,429);
  allowed = true;
  assert.equal((await send("grade",{...input, answer:"a".repeat(1501)})).status,400);
  assert.equal((await send("grade",{...input, criteria:[]})).status,400);
  assert.equal((await send("transcribe",{audio:"YWJj"},{"Content-Length":"8100001"})).status,413);
  assert.equal(calls,0);
  assert.equal((await send("check")).status,200);
  assert.deepEqual(await (await send("transcribe",{audio:"YWJj"})).json(),{text:"Hallo"});
  const result = await send("grade",{...input,profile:"excluded"});
  assert.equal(result.headers.get("Cache-Control"),"no-store");
  const grade = await result.json();
  assert.equal(grade.rows.length,4);
  assert.deepEqual(grade.corrections.map(c => c.original), ["Hallo"]);
  for (const n of [2,3,7,11]) {
    const response = await send("grade",{...input,kind:"speaking",criteria:Array(n).fill("Answer")});
    const feedback = await response.json();
    assert.deepEqual(feedback.rows.map(r => r.reason), Array.from({length:n}, (_, i) => "criterion_" + (i+1)));
  }
  assert.equal((await send("grade",{...input,kind:"speaking",criteria:["Name"]})).status,200);
  broken=true;
  assert.equal((await send("grade")).status,502);
  globalThis.fetch=async()=>{throw Error("private provider failure");};
  const failed=await send("grade");
  assert.equal(failed.status,502);
  assert.ok(!(await failed.text()).includes("private"));
  console.log("PASS Worker access, limits, German audio, structured grading and failure handling");
} finally { globalThis.fetch = original; }
