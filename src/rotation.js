// Same item IDs across daily practice, individual drills and mixed mocks.
(function () {
  const { getState, shuffle } = window.A1;
  const week = 7 * 86400000;
  function fresh(item) {
    const s = getState();
    return !s.exposed?.[item.id] && s.seen[item.id] === undefined;
  }
  function count(list) {
    return list.filter(fresh).length + "/" + list.length + " unseen";
  }
  function summary(skill) {
    return count([1,2,3].flatMap(n => window.A1_EXAM_HL[skill + n]));
  }
  function show(item, mixed = false) {
    const s = getState();
    const log = (s.encounters ??= {});
    const row = (log[item.id] ??= { count: fresh(item) ? 0 : 1 });
    row.count++;
    row.last = Date.now();
    (s.exposed ??= {})[item.id] = true;
    if (item.family) (s.lastFamily ??= {})[item.family] = row.last;
    if (!mixed) s.rotationIndex = ((s.rotationIndex || 0) + 1) % 20;
  }
  function pick(list, n = 1, mixed = false, families = new Set()) {
    const s = getState();
    const now = Date.now();
    // In twenty practice draws aim for sixteen new, three mistakes, one older success.
    const slot = s.rotationIndex || 0;
    const goal = mixed ? 0 : [4,10,16].includes(slot) ? 1 : slot === 19 ? 2 : 0;
    const candidates = shuffle(list).map(item => {
      const row = s.encounters?.[item.id];
      const last = row?.last || s.firstScores?.[item.id]?.at || 0;
      const correct = s.seen[item.id] === 1;
      const type = fresh(item) ? 0 : correct ? 2 : 1;
      const recent = now - last < (correct ? week : 86400000);
      const rank = recent ? 4 + type : type === goal ? -1 : type;
      return { item, rank, family: item.family || item.id, last, familyTime: s.lastFamily?.[item.family] || 0 };
    });
    const selection = [];
    while (selection.length < n && candidates.length) {
      candidates.sort((a,b) => a.rank-b.rank || Number(families.has(a.family))-Number(families.has(b.family))
        || a.familyTime-b.familyTime || a.last-b.last);
      const best = candidates.shift();
      families.add(best.family);
      selection.push(best.item);
    }
    return selection;
  }

  // Never mutate canonical keys. Keep an existing draft's original choice order.
  function prepare(item, state) {
    const size = item.options?.length || (item.a && item.b ? 2 : 0);
    if (!size) return item;
    const indexes = Array.from({length:size}, (_,i)=>i);
    const order = state ? ((state.orders ??= {})[item.id] ??= state[item.id]?.choices ? indexes : shuffle(indexes)) : shuffle(indexes);
    if (item.options) return {...item, options:order.map(i=>item.options[i]),answer:order.indexOf(item.answer)};
    return order[0] ? {...item,a:item.b,b:item.a,answer:item.answer==="a"?"b":"a",swapped:true} : item;
  }
  window.A1.rotation = {fresh, count, summary, show, pick, prepare};
})();
