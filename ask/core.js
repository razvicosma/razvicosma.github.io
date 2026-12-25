// Finds the fact (LEAF), writes a sentence about it (tiny T5), checks the sentence, and falls back to a hand-written one.
export async function create(ort, load) {
  const [data, leafTxt, uni, leafM, encM, decM, table] = await Promise.all([load('data.json', 'json'), load('leaf.txt', 'text'), load('writer.json', 'json'), load('leaf.onnx'), load('enc.onnx'), load('dec.onnx'), load('emb.bin')]);
  const open = (m, externalData) => ort.InferenceSession.create(m, { executionProviders: ['wasm'], graphOptimizationLevel: 'all', externalData });
  const leaf = await open(leafM), words1 = [{ path: 'emb.bin', data: table }], enc = await open(encM, words1), dec = await open(decM, words1);
  const { say, kind, pages, page, use, must, name } = data, K = use.length;
  const T = (type, d, dims) => new ort.Tensor(type, d, dims), ints = (a, dims) => T('int64', BigInt64Array.from(a, BigInt), dims);

  // --- words to numbers: WordPiece for LEAF
  const wp = new Map(leafTxt.split('\n').map((w, i) => [w, i])), UNK = 100;
  function leafIds(q) {
    const clean = q.replace(/[\u0000\ufffd]/g, '').replace(/\s+/g, ' ').toLowerCase().normalize('NFD').replace(/\p{Mn}/gu, '').replace(/([\u4e00-\u9fff\u3400-\u4dbf])/g, ' $1 ');
    const out = [101];
    for (const w of clean.match(/[!-\/:-@\[-`{-~\p{P}]|[^\s!-\/:-@\[-`{-~\p{P}]+/gu) ?? []) {
      const c = [...w]; if (c.length > 100) { out.push(UNK); continue; }
      const ids = []; let i = 0;
      while (i < c.length) {
        let j = c.length, id;
        for (; j > i; j--) if ((id = wp.get((i ? '##' : '') + c.slice(i, j).join(''))) !== undefined) break;
        if (id === undefined) { ids.length = 0; ids.push(UNK); break; }
        ids.push(id); i = j;
      }
      out.push(...ids);
    }
    return [...out.slice(0, 511), 102];
  }
  // --- Unigram for the writer: the most likely split of each word
  const [pieces, scores] = uni, up = new Map(pieces.map((p, i) => [p, i])), unkScore = Math.min(...scores) - 10, longest = Math.max(...pieces.map((p) => [...p].length));
  function writerIds(text) {
    const out = [];
    for (const w of text.normalize('NFKC').replace(/\s+/g, ' ').trim().split(' ')) {
      const c = ['▁', ...w], n = c.length, best = Array(n + 1).fill(-Infinity), from = Array(n + 1).fill(0), id = Array(n + 1).fill(2); best[0] = 0;
      for (let i = 0; i < n; i++) {
        let one = false;
        for (let j = i + 1; j <= Math.min(n, i + longest); j++) {
          const k = up.get(c.slice(i, j).join('')); if (k === undefined || k < 3) continue;
          if (j === i + 1) one = true;
          if (best[i] + scores[k] > best[j]) { best[j] = best[i] + scores[k]; from[j] = i; id[j] = k; }
        }
        if (!one && best[i] + unkScore > best[i + 1]) { best[i + 1] = best[i] + unkScore; from[i + 1] = i; id[i + 1] = 2; }
      }
      const ids = []; for (let j = n; j > 0; j = from[j]) if (!(id[j] === 2 && ids[0] === 2)) ids.unshift(id[j]);
      out.push(...ids);
    }
    return [...out.slice(0, 319), 1];
  }
  const words = (ids) => ids.filter((i) => i > 2).map((i) => pieces[i]).join('').replace(/▁/g, ' ').trim();

  const SURE = 0.15; // below this it says it can't remember
  // --- the checks: an answer may only use words and numbers that belong to its fact
  const pick = (a) => a[Math.floor(Math.random() * a.length)], last = {}, recent = {};
  const vary = (key, opts) => { const o = opts.filter((x) => x !== last[key]); return (last[key] = pick(o.length ? o : opts)); };
  const STOP = new Set('he his him is was the a an and of in at to for with on it its by has that răzvan răzvan’s cosma one'.split(' '));
  const SMALL = "he his him she it its is was are were be been has have had do does did yes no not the a an and or of in at to for with on by that this these those from as but so also both which who where when what one there they their them can you your i me my about into then than now until since during while after before all other more most some only răzvan răzvan’s razvan".split(' ');
  const list = (s) => s.replaceAll('×', 'x').toLowerCase().replace(/[.,:;!?]+(?=\s|$)/g, '').match(/[a-zăâîșț0-9.+@%#’']+/g) ?? [];
  const num = (l) => l.flatMap((w) => w.match(/\d+(?:\.\d+)?/g) ?? []);
  const texts = pages.map(([t, x]) => `${t}. ${x}`.replaceAll('×', 'x'));
  const sets = use.map((x) => x.map((b) => b.map((i) => data.words[i])));
  const bags = sets.map((x) => x.map((b) => new Set(b.filter((w) => !STOP.has(w)))));
  const allowed = sets.map((x, k) => new Set([...x.flat(), ...list(texts[page[k]]), ...SMALL])), nums = sets.map((x) => new Set(num(x.flat())));
  const like = (A, k) => Math.max(...bags[k].map((B) => { let n = 0; for (const w of A) if (B.has(w)) n++; return n / Math.max(1, A.size + B.size - n); }));
  const right = (o, k) => {
    const l = list(o); if (o.length < 9 || /^It\b.*\b(student|developer|intern)\b/.test(o) || o.includes("don't know") || l.some((w) => !allowed[k].has(w)) || num(l).some((n) => !nums[k].has(n))) return false;
    const A = new Set(l.filter((w) => !STOP.has(w))), me = like(A, k); return me >= 0.5 && use.every((_, j) => j === k || me >= like(A, j));
  };
  const thing = (q) => q.match(/\b(?:at|for|by|from|in|know|knows|use|used|uses|with|attend|to)\s+([\p{L}\p{N}_.+#&'\- ]{2,30}?)\s*(?:\?|$|in \d|before|right now)/iu)?.[1].replace(/ (?:now|today|currently)$/i, '').trim() || 'that';

  // "Yes, he knows Java" only if the question names Java, give or take a typo. And a listed skill is never refused.
  const near = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[a.length][b.length] <= (b.length > 5 ? 2 : b.length > 3 ? 1 : 0); };
  const plain = (q) => ` ${q.toLowerCase().replace(/[^\p{L}\p{N}+#./]+/gu, ' ').replace(/[./]+(?= |$)/g, '').trim()} `;
  const names = (q, k) => { const t = plain(q); return must[k].some((n) => t.includes(` ${n} `) || (/^[a-z]+$/.test(n) && (t.match(/[a-z]+/g) ?? []).some((w) => near(w, n)))); };
  const HE = '(?:he|r[aă]zvan|cosma)', DIRECT = new RegExp(`^ (?:does ${HE} (?:know|use|do|write)|can ${HE} (?:use|write|do|code in|program in|work with)|has ${HE} (?:used|worked with)|is ${HE} good (?:at|with)|any|knows?) \\S+(?: \\S+)? $`, 'u');
  const listed = (q) => { const t = plain(q); return Object.keys(must).filter((k) => must[k].some((n) => t.includes(` ${n} `))).sort((a, b) => Math.max(...must[b].filter((n) => t.includes(` ${n} `)).map((n) => n.length)) - Math.max(...must[a].filter((n) => t.includes(` ${n} `)).map((n) => n.length)))[0]; };

  // --- writing: eight tries at once, one word per step
  function sample(row) {
    const top = []; for (let i = 0; i < row.length; i++) { if (top.length < 50 || row[i] > top[49][0]) { top.push([row[i], i]); top.sort((a, b) => b[0] - a[0]); if (top.length > 50) top.pop(); } }
    const e = top.map(([x]) => Math.exp((x - top[0][0]) / 0.9)), sum = e.reduce((a, b) => a + b); let c = 0, n = 0;
    while (n < e.length && c < 0.95 * sum) c += e[n++];
    let r = Math.random() * c; for (let i = 0; i < n; i++) if ((r -= e[i]) <= 0) return top[i][1];
    return top[0][1];
  }
  async function write(q, text, usable, tries) {
    const ids = writerIds(`question: ${q} passage: ${text}`), { cross } = await enc.run({ ids: ints(ids, [1, ids.length]) });
    const seq = Array.from({ length: tries }, () => []), done = Array(tries).fill(false), checked = []; let cur = Array(tries).fill(0), past = T('float32', new Float32Array(0), [4, 2, tries, 4, 0, 64]);
    for (let t = 0; t < 70 && done.includes(false); t++) {
      const { logits, now } = await dec.run({ ids: ints(cur, [tries, 1]), dist: ints(Array.from({ length: t + 1 }, (_, i) => t - i), [t + 1]), past, cross });
      const V = logits.dims[1]; past = now;
      cur = cur.map((_, b) => { if (done[b]) return 0; const w = sample(logits.data.subarray(b * V, (b + 1) * V)); if (w === 1) { done[b] = true; return 0; } seq[b].push(w); return w; });
      // The first finished sentence that passes every check is the answer.
      for (let b = 0; b < tries; b++) if (done[b] && !checked[b]) { checked[b] = true; const a = words(seq[b]); if (usable(a)) return a; }
    }
  }
  async function find(q) {
    const ids = leafIds(q), p = (await leaf.run({ ids: ints(ids, [1, ids.length]) })).p.data; let k = 0; for (let i = 1; i < p.length; i++) if (p[i] > p[k]) k = i;
    return { k, sure: p[k], p };
  }
  async function ask(q, tries = 6) {
    q = q.trim().slice(0, 200);     let { k, sure } = await find(q);
    // A single unclear word reads better as a question: "job" -> "what does he job". A fact is only given up for a refusal that is very sure.
    if (sure < 0.8 && /^[\p{L}-]{3,}\W*$/u.test(q)) for (const p of ['what does he ', 'what are his ']) {
      const r = await find(p + q); if (r.sure > sure && (k >= K || sure < SURE || r.k < K || r.sure >= 0.9)) { ({ k, sure } = r); q = p + q; }
      if (sure >= SURE) break;
    }
    const skill = kind.indexOf('skill') + K;
    if (must[k] && sure >= SURE && !names(q, k)) k = Number(listed(q) ?? skill);
    if ((k === skill || (sure < SURE && DIRECT.test(plain(q)))) && listed(q) !== undefined) { k = Number(listed(q)); sure = 1; }
    if (sure < SURE || k >= K) { const kd = sure < SURE ? 'unsure' : kind[k - K], x = thing(q); return { how: kd, sure, answer: vary(kd, say[kd]).replace('{x}', () => x).replace('{X}', () => x[0].toUpperCase() + x.slice(1)) }; }
    // The model writes every answer. Never the same sentence twice in a row; new drafts if none passes.
    const seen = (recent[k] ??= []); let a = null, round = 0;
    for (; !a && round < 4; round++) a = await write(q, texts[page[k]], (o) => !(round < 3 && seen.includes(o)) && right(o, k), tries);
    if (!a) return { how: 'lost', fact: k, sure, answer: vary('lost', say.lost) };
    recent[k] = [...seen, a].slice(-2); const [title, , url] = pages[page[k]];
    return { how: 'written', fact: k, sure, rounds: round, answer: a.replaceAll(' x muniQuant', ' × muniQuant').replaceAll('CSEE x OpenAI', 'CSEE × OpenAI'), title, url: data.at?.[k] ? `${url}#${data.at[k]}` : url };
  }
  return { ask, find, leafIds, writerIds, pages };
}
