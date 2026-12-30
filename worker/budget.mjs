// One SQLite-backed Durable Object for this single-user app. Never store prompt content.
const LIMIT = 2_000_000; // USD in millionths. Haiku 4.5 standard input $1/M, output $5/M.
const blank = () => ({ spent: 0, held: 0, input: 0, output: 0, checks: 0 });
export class Budget {
  constructor(ctx) { this.ctx = ctx; }

  async fetch(request) {
    const { op, amount, ticket, usage } = await request.json();
    return this.ctx.blockConcurrencyWhile(async () => {
      const storage = this.ctx.storage;
      const month = new Date().toISOString().slice(0, 7);
      const key = op === "settle" ? ticket.month : month;
      const ledger = (await storage.get(key)) || blank();
      const report = () => ({ ...ledger, month: key, limit: LIMIT });
      if (op === "read") return Response.json(report());
      if (op === "reserve") {
        if (!Number.isSafeInteger(amount) || amount <= 0 || ledger.spent + ledger.held + amount > LIMIT)
          return Response.json(report(), { status: 402 });
        const id = crypto.randomUUID();
        ledger.held += amount;
        await storage.put({ [key]: ledger, [id]: amount });
        return Response.json({ id, month });
      }
      const reserved = await storage.get(ticket.id);
      if (!reserved) return Response.json(report());
      const input = usage?.input_tokens, output = usage?.output_tokens;
      if (![input, output].every(n => Number.isSafeInteger(n) && n >= 0)) return Response.json(report());
      ledger.input += input;
      ledger.output += output;
      ledger.checks++;
      ledger.held -= reserved;
      ledger.spent += input + 5 * output;
      await storage.put({ [key]: ledger, [ticket.id]: 0 });
      await storage.delete(ticket.id);
      return Response.json(report());
    });
  }
}

export async function budget(env, data) {
  const stub = env.BUDGET.get(env.BUDGET.idFromName("coach"));
  const res = await stub.fetch("https://ledger.local/", { method: "POST", body: JSON.stringify(data) });
  if (res.status === 402) return null;
  if (!res.ok) throw Error("Budget unavailable");
  return res.json();
}
