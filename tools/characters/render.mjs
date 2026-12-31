// Draws the course characters and the logo in render.html with Chrome and saves them under src/assets.
//
//   node tools/characters/render.mjs                 all of them (several minutes on a laptop)
//   node tools/characters/render.mjs react python    only these courses
//   node tools/characters/render.mjs logo            the graduate in the header
//
// Needs Google Chrome (set CHROME_PATH if it is somewhere unusual). "sharp" comes with Astro.
// A new course needs a row in CAST here and a colour in src/data/characters.ts.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../../src/assets/characters');
const chromePath = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

// id, colour, body shape, prop, eyes (0 open, 1 happy, 2 wink), mouth (0 smile, 1 open, 2 oh, 3 flat).
// The order matters: it decides the pattern of each one's fur.
const CAST = [
  ['from-html', '#ffc814', 6, 0, 0, 1], ['wordpress', '#1c93c4', 4, 6, 0, 0],
  ['wordpress-acf', '#14b8a0', 9, 7, 0, 0], ['front-end', '#ff6f52', 0, 8, 0, 0],
  ['typescript', '#2f7de0', 7, 1, 0, 0], ['react', '#27d0f0', 2, 2, 0, 1],
  ['nextjs', '#4a5268', 1, 3, 2, 0], ['astro', '#ff7d22', 5, 9, 1, 1],
  ['react-native', '#8257f0', 3, 4, 0, 0], ['threejs', '#4046a8', 6, 21, 0, 2],
  ['shopify-store', '#4cc232', 8, 22, 1, 0], ['webflow', '#4b55ff', 0, 23, 1, 0],
  ['python', '#1fae62', 8, 5, 0, 0], ['full-stack', '#5566ee', 12, 10, 0, 1],
  ['system-design', '#ff9a0d', 11, 11, 0, 3], ['software-engineering', '#c07f4c', 1, 12, 1, 0],
  ['ai-javascript', '#e53bbc', 2, 14, 0, 1], ['ai-engineering', '#9a5cff', 4, 13, 0, 2],
  ['fde-engineering', '#83b32a', 3, 16, 2, 1], ['ui-design', '#2f9bff', 9, 18, 2, 0],
  ['figma-web', '#ff5b36', 12, 17, 0, 0], ['ai-web-design', '#ff6fb0', 10, 15, 1, 1],
  ['brand-design', '#f2265e', 5, 19, 0, 0], ['product-design', '#9ccc12', 7, 20, 0, 1],
  ['english', '#f4f5fb', 10, 24, 0, 1],
].map(([id, colour, shape, prop, eyes, mouth], i) => ({ id, colour, shape, prop, eyes, mouth, seed: i * 1.7 }));

// the logo: the same kind of character in the brand blue, wearing a graduation cap, with no floor shadow
const LOGO = { id: 'logo', colour: '#2f66ff', shape: 6, prop: 25, eyes: 0, mouth: 0, seed: 3.1, noshadow: true };
const brand = path.join(here, '../../src/assets/brand');

const wanted = process.argv.slice(2);
const unknown = wanted.filter((id) => ![...CAST, LOGO].some((c) => c.id === id));
if (unknown.length) throw new Error(`No character called ${unknown.join(', ')}`);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'characters-'));
const chrome = spawn(chromePath, ['--headless=new', `--user-data-dir=${profile}`, '--no-first-run', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--disable-gpu-watchdog', '--remote-debugging-port=0', 'about:blank']);
const port = await new Promise((resolve, reject) => {
  chrome.on('error', reject);
  chrome.stderr.on('data', (data) => { const m = String(data).match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/); if (m) resolve(m[1]); });
  setTimeout(() => reject(new Error('Chrome did not start')), 30000);
});

try {
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const socket = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));
  let count = 0;
  const waiting = new Map();
  socket.onmessage = (event) => { const message = JSON.parse(event.data); waiting.get(message.id)?.(message); };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++count;
    waiting.set(id, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    socket.send(JSON.stringify({ id, method, params }));
  });
  const run = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description?.slice(0, 1500));
    return result.result.value;
  };

  await send('Page.enable');
  await send('Page.navigate', { url: new URL('./render.html', import.meta.url).href });
  for (let i = 0; i < 100; i++) {
    await new Promise((resolve) => setTimeout(resolve, 100));
    if (await run('window.ready === true').catch(() => false)) break;
  }
  fs.mkdirSync(out, { recursive: true });
  const draw = async (spec) => Buffer.from((await run(`render(${JSON.stringify(spec)}, 560, 2)`)).split(',')[1], 'base64');
  const webp = { quality: 90, alphaQuality: 92, effort: 6 };
  for (const character of CAST.filter((c) => !wanted.length || wanted.includes(c.id))) {
    await sharp(await draw(character)).webp(webp).toFile(path.join(out, `${character.id}.webp`));
    console.log(character.id);
  }
  if (!wanted.length || wanted.includes(LOGO.id)) {
    // cut to the drawing and padded back to a square
    const cut = await sharp(await draw(LOGO)).trim({ threshold: 8 }).png().toBuffer();
    fs.mkdirSync(brand, { recursive: true });
    await sharp(cut).resize(384, 384, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp(webp).toFile(path.join(brand, 'logo.webp'));
    console.log(LOGO.id);
  }
  await send('Browser.close').catch(() => {});
} finally {
  chrome.kill();
  // the browser profile made above; Windows can hold it for a moment, so a failure here is fine
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
}
