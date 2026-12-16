#!/usr/bin/env node
// Share cards (owner Dec 15): one 1200 × 630 image per docs page (logo top left; the page title and description bottom left, on the
// Bloom background), and the Open Graph / Twitter tags that point to it.
//   node tools/gen-share.mjs            render every card into docs/assets/share/ and write the tags into each page
//   node tools/gen-share.mjs --tags     only (re)write the tags
// Template: tools/share/template.html (+ bg.jpg). Pages = every docs page with a description (redirect stubs have none).
// Tags go right after the page's <meta name="description">, between <!-- share --> markers, so a re-run replaces them.
import { readFile, writeFile, mkdir, readdir, rm, mkdtemp } from 'node:fs/promises';
import { join, relative, dirname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs'), OUT = join(DOCS, 'assets/share');
const SITE = 'https://shinyc01.github.io/catalyst-design-system-2/docs/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tagsOnly = process.argv.includes('--tags');

const walk = async d => (await Promise.all((await readdir(d, { withFileTypes: true })).map(e => {
  const p = join(d, e.name);
  return e.isDirectory() ? (/^(kit|data|pagefind|assets)$/.test(e.name) && d === DOCS ? [] : walk(p)) : e.name.endsWith('.html') ? [p] : [];
}))).flat();
const unesc = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function pages() {
  const files = [...await walk(DOCS), ...(await walk(join(DOCS, 'kit/guide')).catch(() => []))];
  const out = [];
  for (const f of files) {
    const html = await readFile(f, 'utf8');
    const desc = html.match(/<meta name="description" content="([^"]*)">/);
    const title = html.match(/<title>([^<]*)<\/title>/);
    if (!desc || !title || /http-equiv="refresh"/.test(html)) continue;
    const rel = relative(DOCS, f).split(sep).join('/');
    let t = unesc(title[1]).split(' – ')[0].trim();
    if (rel === 'index.html') t = 'Design with clarity';
    let d = unesc(desc[1]).trim();
    if (d.startsWith(t + ': ')) d = d.slice(t.length + 2); // "Button: Starts an action…" → "Starts an action…"
    d = d.charAt(0).toUpperCase() + d.slice(1);
    out.push({ f, rel, html, t, d, img: 'assets/share/' + rel.replace(/\.html$/, '').replace(/\//g, '--') + '.jpg' });
  }
  return out;
}

async function render(list) {
  const profile = await mkdtemp(join(tmpdir(), 'share-'));
  const proc = spawn(CHROME, ['--headless=new', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--allow-file-access-from-files', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((ok, fail) => { let b = ''; proc.stderr.on('data', x => { b += x; const m = b.match(/ws:\/\/[^:]+:(\d+)\//); if (m) ok(m[1]); }); setTimeout(() => fail(new Error('Chrome did not start')), 15000).unref(); });
  const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
  let n = 0; const pend = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise((ok, fail) => { pend.set(++n, m => m.error ? fail(new Error(m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await mkdir(OUT, { recursive: true });
  const tpl = pathToFileURL(join(ROOT, 'tools/share/template.html')).href;
  for (const p of list) {
    await send('Page.navigate', { url: `${tpl}?title=${encodeURIComponent(p.t)}&desc=${encodeURIComponent(p.d)}` });
    await send('Runtime.evaluate', { awaitPromise: true, expression: 'new Promise(r => (document.readyState === "complete" ? r() : addEventListener("load", r))).then(() => document.fonts.ready)' });
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 });
    await writeFile(join(DOCS, p.img), Buffer.from(shot.data, 'base64'));
  }
  ws.close(); proc.stderr.destroy(); proc.kill(); await rm(profile, { recursive: true, force: true });
}

async function tag(list) {
  for (const p of list) {
    const block = ['<!-- share -->',
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="Alloy Design System">`,
      `<meta property="og:title" content="${esc(p.t === 'Design with clarity' ? 'Alloy Design System' : p.t + ' – Alloy Design System')}">`,
      `<meta property="og:description" content="${esc(p.d)}">`,
      `<meta property="og:url" content="${SITE}${p.rel}">`,
      `<meta property="og:image" content="${SITE}${p.img}">`,
      `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      '<!-- /share -->'].join('\n');
    let html = p.html.replace(/\n?<!-- share -->[\s\S]*?<!-- \/share -->/, '');
    html = html.replace(/(<meta name="description" content="[^"]*">)/, `$1\n${block}`);
    await writeFile(p.f, html);
  }
}

const list = await pages();
if (!tagsOnly) await render(list);
await tag(list);
console.log(`${list.length} pages${tagsOnly ? '' : ', cards in docs/assets/share/'}`);
