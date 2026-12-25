// Runs both models off the page's main thread. Files are fetched once, then kept in the browser's cache.
import * as ort from './ort.wasm.min.mjs';
import { create } from './core.js?v=2';
const V = 'ask-3', BASE = new URL('./', import.meta.url).href;
ort.env.wasm.numThreads = 1;
const WASM = 'ort-wasm-simd-threaded.wasm';
let got = 0, total = 0, ready, files;
const jobs = new Map();
const file = async (name) => { if (!jobs.has(name)) jobs.set(name, get(name)); return (await jobs.get(name)).clone(); };
// 'no-cache' asks the server whether a file changed. Without it an old copy could be stored here for good.
async function get(name) {
  const url = BASE + name + '.gz', cache = await caches.open(V).catch(() => null), hit = await cache?.match(url);
  if (hit) return hit;
  const res = await fetch(url, { cache: 'no-cache' }); if (!res.ok) throw new Error(name);
  const parts = [], reader = res.body.getReader();
  for (let r; !(r = await reader.read()).done; ) { parts.push(r.value); got += r.value.length; postMessage({ got, total }); }
  // Unpacked here, so it is small on any server.
  const out = new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip')));
  await cache?.put(url, out.clone()).catch(() => {});
  return out;
}
const fetchAll = () => (files ??= (async () => {
  const sizes = await (await fetch(BASE + 'sizes.json', { cache: 'no-cache' })).json();
  got = 0; total = Object.values(sizes).reduce((a, b) => a + b);
  for (const k of await caches.keys().catch(() => [])) if (k.startsWith('ask-') && k !== V) caches.delete(k);
  await Promise.all(Object.keys(sizes).map(file));
})());
async function start() {
  await fetchAll();
  ort.env.wasm.wasmBinary = await (await file(WASM)).arrayBuffer();
  ort.env.wasm.wasmPaths = BASE;
  const m = await create(ort, async (n, t) => { const r = await file(n); return t ? r[t]() : new Uint8Array(await r.arrayBuffer()); });
  jobs.clear(); return m;
}
let line = Promise.resolve();
const boot = () => (ready ??= start().catch((e) => { ready = files = undefined; jobs.clear(); throw e; }));
onmessage = ({ data: { id, q, fetch: early, start: open } }) => {
  if (early) return void fetchAll().then(() => { postMessage({ fetched: true }); }).catch(() => { files = undefined; jobs.clear(); });
  if (open) return void boot().catch(() => {});
  line = line.then(async () => {
    try { const m = await boot(); postMessage({ id, r: await m.ask(q) }); }
    catch (e) { console.error(e); postMessage({ id, error: true }); }
  });
};
