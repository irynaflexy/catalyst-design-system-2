#!/usr/bin/env node
// Before/after screenshots of a section of a docs page.
//
//   node tools/snap.mjs before <page> [selector] [light] [click:<selector>]   e.g. before docs/index.html ".lp-hero" light
//     click:<selector> clicks that first (to open a menu or dialog), e.g. click:"[aria-label='Display settings']"
//   node tools/snap.mjs after [n]                  latest change without an after, or change n
//   node tools/snap.mjs pr <number|url> [n ...]    the PR for finished changes without one, or for changes n
//
// Saves .context/changes/<n>/{before,after}.png and .context/changes/index.html (all changes; Sort by Newest or Oldest).
// No selector = whole page. Serves the repo locally so pages load like on GitHub Pages; headless Chrome, 1440 wide.

import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, readdir, rm, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, dirname, normalize, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.SNAP_OUT ? resolve(process.env.SNAP_OUT) : join(ROOT, '.context/changes'); // SNAP_OUT: somewhere else (checks)
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTH = 1440, HEIGHT = 900;
const prUrl = num => { // PRs live in the upstream repo (origin)
  let repo = ''; try { repo = execSync('git remote get-url origin', { cwd: ROOT }).toString().trim().replace(/\.git$/, '').replace(/^git@github\.com:/, 'https://github.com/'); } catch (e) {}
  return `${repo}/pull/${num}`;
};

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.wasm': 'application/wasm' };
const serve = () => new Promise(ok => {
  const srv = createServer(async (req, res) => {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    if (p.endsWith('/')) p += 'index.html';
    try { const body = await readFile(join(ROOT, p)); res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(body); }
    catch { res.writeHead(404); res.end(); }
  }).listen(0, '127.0.0.1', () => ok(srv));
});

async function launchChrome() {
  const profile = await mkdtemp(join(tmpdir(), 'snap-'));
  const proc = spawn(CHROME, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((ok, fail) => {
    let buf = '';
    const t = setTimeout(() => fail(new Error('Chrome did not start')), 15000);
    proc.stderr.on('data', d => { buf += d; const m = buf.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//); if (m) { clearTimeout(t); ok(m[1]); } });
    proc.on('exit', () => fail(new Error('Chrome exited:\n' + buf)));
  });
  return { port, close: async () => { proc.stderr.destroy(); proc.kill(); await rm(profile, { recursive: true, force: true }).catch(() => {}); } };
}

async function connect(port) {
  const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail; });
  let n = 0; const pending = new Map(); const listeners = [];
  ws.onmessage = e => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { const { ok, fail } = pending.get(msg.id); pending.delete(msg.id); msg.error ? fail(new Error(msg.error.message)) : ok(msg.result); }
    else if (msg.method) listeners.forEach(l => l(msg));
  };
  const send = (method, params = {}) => new Promise((ok, fail) => { const i = ++n; pending.set(i, { ok, fail }); ws.send(JSON.stringify({ id: i, method, params })); });
  const once = method => new Promise(ok => { const l = m => { if (m.method === method) { listeners.splice(listeners.indexOf(l), 1); ok(); } }; listeners.push(l); });
  return { send, once, close: () => ws.close() };
}

async function shoot(c, file) {
  const { page, selector, theme } = c;
  const srv = await serve();
  const chrome = await launchChrome();
  try {
    const cdp = await connect(chrome.port);
    await cdp.send('Page.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 2, mobile: false });
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); // still animations
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `try { localStorage.${theme === 'light' ? "setItem('catalyst-docs-theme', 'light')" : "removeItem('catalyst-docs-theme')"} } catch (e) {}` });
    if (process.env.SNAP_STORAGE) await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `try { Object.entries(${process.env.SNAP_STORAGE}).forEach(([k, v]) => localStorage.setItem(k, v)) } catch (e) {}` }); // e.g. '{"catalyst-docs-density":"compact"}'
    const loaded = cdp.once('Page.loadEventFired');
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/${page.replace(/^\/+/, '')}` });
    await Promise.race([loaded, new Promise(r => setTimeout(r, 15000).unref())]);
    const { result } = await cdp.send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `
      (async () => {
        await document.fonts.ready;
        await new Promise(r => setTimeout(r, 1200)); // let scripts render
        const click = ${JSON.stringify(c.click || '')};
        if (click) { const b = document.querySelector(click); if (!b) return { error: 'Nothing to click matches ' + click }; b.click(); await new Promise(r => setTimeout(r, 800)); }
        const sel = ${JSON.stringify(selector || '')};
        const el = sel ? document.querySelector(sel) : document.documentElement;
        if (!el) return { error: 'No element matches ' + sel };
        if (sel) document.querySelectorAll('body *').forEach(n => { // sticky header would cover the section
          const p = getComputedStyle(n).position;
          if ((p === 'fixed' || p === 'sticky') && !n.contains(el) && !el.contains(n)) n.style.visibility = 'hidden';
        });
        const r = el.getBoundingClientRect(), pad = sel ? 16 : 0;
        const W = document.documentElement.scrollWidth, H = document.documentElement.scrollHeight;
        const x0 = sel ? Math.max(0, r.left + scrollX - pad) : 0, y0 = sel ? Math.max(0, r.top + scrollY - pad) : 0;
        const x1 = sel ? Math.min(W, r.right + scrollX + pad) : W, y1 = sel ? Math.min(H, r.bottom + scrollY + pad) : H;
        return { x: x0, y: y0, width: Math.ceil(x1 - x0), height: Math.ceil(y1 - y0) };
      })()` });
    const rect = result.value;
    if (!rect || rect.error) throw new Error(rect?.error || 'Could not measure the page');
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...rect, scale: 1 } });
    await writeFile(file, Buffer.from(shot.data, 'base64'));
    cdp.close();
  } finally {
    await chrome.close();
    srv.closeAllConnections(); srv.close();
  }
}

async function changes() {
  if (!existsSync(OUT)) return [];
  const dirs = (await readdir(OUT, { withFileTypes: true })).filter(d => d.isDirectory() && /^\d+$/.test(d.name));
  const list = await Promise.all(dirs.map(async d => JSON.parse(await readFile(join(OUT, d.name, 'meta.json'), 'utf8'))));
  return list.sort((a, b) => b.n - a.n);
}

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
async function viewer() {
  const v = Date.now();
  const rows = (await changes()).map(c => `
<section data-n="${c.n}">
  <h2>${c.pr ? `<a href="${esc(c.pr.url)}" target="_blank">PR #${c.pr.number}</a>` : '<span>No PR yet</span>'} · #${c.n} <code>${esc(c.page)}</code> <code>${esc(c.selector || 'whole page')}</code>${c.theme === 'light' ? ' Light' : ''} <span>${new Date(c.at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</span></h2>
  <div class="pair">
    <figure><figcaption>Before</figcaption><a href="${c.n}/before.png" target="_blank"><img src="${c.n}/before.png?v=${v}" alt="Before"></a></figure>
    <figure><figcaption>After</figcaption>${c.after ? `<a href="${c.n}/after.png" target="_blank"><img src="${c.n}/after.png?v=${v}" alt="After"></a>` : `<p class="wait">node tools/snap.mjs after ${c.n}</p>`}</figure>
  </div>
</section>`).join('');
  await writeFile(join(OUT, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Docs changes</title><style>
  :root { color-scheme: light dark; --line: #8884; --muted: #888; }
  body { margin: 0 auto; max-width: 1600px; padding: 24px; font: 14px/1.5 system-ui, sans-serif; }
  h1 { font-size: 20px; } h2 { font-size: 14px; font-weight: 600; display: flex; gap: 12px; align-items: baseline; margin: 0 0 8px; }
  h2 span { color: var(--muted); font-weight: 400; }
  section { padding: 20px 0; border-top: 1px solid var(--line); }
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }
  figure { margin: 0; } figcaption { color: var(--muted); margin-bottom: 4px; }
  img { display: block; max-width: 100%; height: auto; border: 1px solid var(--line); border-radius: 4px; }
  .wait { border: 1px dashed var(--line); border-radius: 4px; padding: 40px; text-align: center; color: var(--muted); font-family: monospace; }
  header { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .sort { display: flex; align-items: center; gap: 8px; color: var(--muted); }
  .seg { display: inline-flex; border: 1px solid var(--line); border-radius: 6px; padding: 2px; }
  .seg button { font: inherit; border: 0; border-radius: 4px; padding: 2px 12px; background: none; color: inherit; cursor: pointer; }
  .seg button[aria-pressed="true"] { background: #8883; font-weight: 600; }
</style></head><body>
<header><h1>Docs changes</h1>${rows ? `<div class="sort" role="group" aria-label="Sort by">Sort by <span class="seg"><button type="button" data-sort="newest">Newest</button><button type="button" data-sort="oldest">Oldest</button></span></div>` : ''}</header>
<div id="list">${rows || '<p>No changes yet.</p>'}</div>
<script>
  const list = document.getElementById('list'), btns = document.querySelectorAll('[data-sort]');
  function sort(by) {
    const secs = [...list.querySelectorAll('section')].sort((a, b) => (b.dataset.n - a.dataset.n) * (by === 'oldest' ? -1 : 1));
    secs.forEach(s => list.append(s));
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.sort === by));
    try { localStorage.setItem('snap-sort', by); } catch (e) {}
  }
  btns.forEach(b => b.addEventListener('click', () => sort(b.dataset.sort)));
  let saved = 'newest'; try { saved = localStorage.getItem('snap-sort') || 'newest'; } catch (e) {}
  if (btns.length) sort(saved);
</script></body></html>`);
}

async function main() {
  const [cmd, a, b] = process.argv.slice(2);
  await mkdir(OUT, { recursive: true });
  let c;
  const rest = process.argv.slice(4), click = rest.find(x => x.startsWith('click:'))?.slice(6) || '';
  const light = rest.includes('light') || b === 'light';
  if (cmd === 'before' && a) {
    if (!existsSync(join(ROOT, a.replace(/[?#].*$/, '')))) throw new Error(`No such page: ${a}`);
    c = { n: ((await changes())[0]?.n || 0) + 1, page: a, selector: b === 'light' || b?.startsWith('click:') ? '' : b || '', theme: light ? 'light' : 'dark', click: click || (b?.startsWith('click:') ? b.slice(6) : ''), at: new Date().toISOString(), after: false };
    await mkdir(join(OUT, String(c.n)));
    await shoot(c, join(OUT, String(c.n), 'before.png')).catch(async e => { await rm(join(OUT, String(c.n)), { recursive: true }); throw e; });
  } else if (cmd === 'after') {
    const all = await changes();
    c = a ? all.find(x => x.n === Number(a)) : all.find(x => !x.after);
    if (!c) throw new Error(a ? `No change #${a}` : 'Nothing waiting for an after. Start with: node tools/snap.mjs before <page> [selector]');
    await shoot(c, join(OUT, String(c.n), 'after.png'));
    c.after = true;
  } else if (cmd === 'pr' && a) {
    const number = Number(a.match(/(\d+)\/?$/)?.[1]);
    if (!number) throw new Error(`Not a PR number or URL: ${a}`);
    const pr = { number, url: /^https?:/.test(a) ? a : prUrl(number) };
    const all = await changes(), ns = process.argv.slice(4).map(Number);
    const tag = ns.length ? all.filter(x => ns.includes(x.n)) : all.filter(x => x.after && !x.pr);
    if (!tag.length) throw new Error(ns.length ? `No change ${ns.join(', ')}` : 'No finished changes without a PR');
    for (const x of tag) { x.pr = pr; await writeFile(join(OUT, String(x.n), 'meta.json'), JSON.stringify(x, null, 2)); }
    await viewer();
    console.log(`PR #${number} on ${tag.map(x => '#' + x.n).join(', ')} · open ${relative(process.cwd(), join(OUT, 'index.html'))}`);
    return;
  } else {
    console.log('node tools/snap.mjs before <page> [selector] [light]\nnode tools/snap.mjs after [n]\nnode tools/snap.mjs pr <number|url> [n ...]'); process.exit(1);
  }
  await writeFile(join(OUT, String(c.n), 'meta.json'), JSON.stringify(c, null, 2));
  await viewer();
  console.log(`#${c.n} ${cmd} saved · open ${relative(process.cwd(), join(OUT, 'index.html'))}`);
}

main().catch(e => { console.error(e.message); process.exit(1); });
