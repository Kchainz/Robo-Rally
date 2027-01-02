// Checks the game before a version goes out:  node tools/check.js
//   node tools/check.js airport   runs only the checks with that word in their name
// Needs once:  cd tools && npm install   (and Playwright with Chromium)
// 1. index.html matches src/, and every code file reads as valid JavaScript
// 2. computer-only matches on every arena run to the end, with sane numbers all the way (rules only, no drawing)
// 3. in a real browser, every arena starts from the menus, draws, plays and reaches the results
// 4. an online match connects two browsers and both show the same match; a phone can join a TV match
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http'), cp = require('child_process');
const root = path.join(__dirname, '..'), src = path.join(root, 'src');
const MARK = "/*TUNING-PANEL (the test build puts tools/tune-panel.js here)*/";
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const need = (ok, why) => { if (!ok) throw Error(why); };
let failed = 0;
const only = process.argv.slice(2).join(' ').toLowerCase();
async function check(name, f) {
  if (!name.toLowerCase().includes(only)) return;
  const t = Date.now();
  try { const note = await f(); console.log('ok    ' + name + (note ? ': ' + note : '') + ' (' + ((Date.now() - t) / 1000).toFixed(1) + ' s)'); }
  catch (e) { failed++; console.log('FAIL  ' + name + ': ' + (e.message || e)); }
}
const files = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]);
const ARENAS = ['Factory', 'Ice Rink', 'Junkyard', 'Airport'];

function rules() {
  const list = [...read('src/rules.js').matchAll(/@include (\S+)/g)].map(m => read('src/' + m[1]));
  // the same random numbers every run, so a failure can be repeated
  let seed = 1; const M = Object.create(Math, { random: { value: () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; } } });
  const ctx = vm.createContext({ Math: M });
  vm.runInContext(list.join('') + ';this.api={newGame,step,cpu}', ctx);
  return { ...ctx.api, seed: n => { seed = n; } };
}

// the page under test is the real index.html, plus a small window into its insides where the tuning panel would go
const PROBE = `window.__t={get S(){return S},get mode(){return mode},get net(){return net},get gfx(){return gfx},get done(){return endShown},bomb(){const S=__t.S,b=S.b.find(b=>!b.out);if(!b)return'no ball';b.bc=TN.bombN;for(;b.bc>=0;b.bc--){gfx.draw(.001);let ok=0;gfx.scene.traverse(o=>{if(o.isSprite&&o.visible&&o.parent.visible&&o.material.map)ok=1});if(!ok)return'no number on a bomb at '+b.bc}b.bc=null;return''},
  run(sec){for(let i=0;i<sec*20&&!endShown;i++)frame(last+50,false)}};`;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mp3': 'audio/mpeg' };
function serve() {
  const page = read('index.html'); need(page.split(MARK).length === 2, 'marker missing from index.html');
  const body = page.replace(MARK, () => PROBE);
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      const u = q.url.split('?')[0];
      if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end(body); }
      const f = path.join(root, path.normalize(u));
      if (!/^\/audio\/song\d\.mp3$/.test(u) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
      r.setHeader('content-type', MIME[path.extname(f)]); fs.createReadStream(f).pipe(r);
    }).listen(0, '127.0.0.1', () => res(s));
  });
}
async function newPage(browser, url, { prefs = {}, peerPort, hash = '', phone } = {}) {
  const c = await browser.newContext(phone ? { viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true } : { viewport: { width: 640, height: 400 } });
  const p = await c.newPage(); p.errors = [];
  p.on('pageerror', e => p.errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) p.errors.push(m.text()); });
  await c.route(u => u.hostname !== '127.0.0.1', r => /three/.test(r.request().url())
    ? r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(require.resolve('three/build/three.min.js')) }) : r.abort());
  await p.addInitScript(({ prefs, peerPort }) => {
    if (!localStorage.getItem('beetle-bounce')) localStorage.setItem('beetle-bounce', JSON.stringify(prefs));
    if (peerPort) window.__peerOpts = { host: '127.0.0.1', port: peerPort, path: '/', secure: false, debug: 0, config: { iceServers: [] } };
  }, { prefs, peerPort });
  await p.goto(url + hash);
  await p.waitForFunction(() => window.__t && __t.gfx, null, { timeout: 60000 });
  if (!hash) for (let i = 0; i < 2; i++) { // skip the story, then the title
    await p.waitForTimeout(700); await p.keyboard.press('Enter');
  }
  p.close2 = () => c.close();
  return p;
}
// saved settings: 30-second matches, Low graphics
const PREFS = { np: 1, lv: 1, sv: 1, ru: 1, dr: 1, mx: 2, tl: 30, end: 0, pf: 2, op: 4095, gq: 1, vs: 0, vm: 0, mate: 2, tm: 0, pts: 5, chp: true, ko: 45, def2: true, def3: true, defM3: true, def5: true, def6: true, def7: true, def8: true, defDash: true, defStreak: true, off1: true, puAll: true };
const click = (p, sel) => p.waitForSelector(sel, { timeout: 15000, state: 'attached' }).then(() => p.evaluate(s => document.querySelector(s).click(), sel));
const until = (p, f, arg, what, ms = 30000) => p.waitForFunction(f, arg, { timeout: ms, polling: 100 }).catch(() => { throw Error('waited too long: ' + what); });
const clean = p => need(!p.errors.length, 'page error: ' + p.errors[0]);

(async () => {
  await check('index.html matches src/', () => { const r = cp.spawnSync('python3', [path.join(__dirname, 'build.py'), '--check'], { encoding: 'utf8' }); need(r.status === 0, (r.stderr || r.error + '').trim()); });
  await check('every code file is valid', () => {
    const js = files(src).filter(f => f.endsWith('.js') && !/@include/.test(fs.readFileSync(f, 'utf8')));
    for (const f of js) try { new Function('return async()=>{' + fs.readFileSync(f, 'utf8') + '\n}'); } catch (e) { throw Error(path.relative(root, f) + ': ' + e.message); }
    return js.length + ' files';
  });
  for (const [v, name] of ARENAS.entries()) await check('rules, ' + name, () => {
    const g = rules(), DT = 1 / 120; let goals = 0;
    for (let n = 1; n <= 6; n++) {
      g.seed(n * 7919 + v); const lm = n === 6 ? 30 : 0;
      const S = g.newGame({ len: lm ? 0 : 60, goal: 0, lm, op: 4095, lv: v, sv: n % 4, ru: n % 3, dr: n % 4, chp: 1, tp: n === 5 ? 2 : 0 }), mem = [{}, {}, {}, {}];
      let i = 0; for (; i < 120 * 400 && S.ph !== 'over'; i++) {
        g.step(S, DT, [0, 1, 2, 3].map(s => g.cpu(S, s, n % 4, mem[s], DT)), true, []);
        for (const b of S.b) need([b.x, b.z, b.vx, b.vz].every(Number.isFinite) && Math.hypot(b.x, b.z) < 40, 'match ' + n + ': a ball left the arena');
        for (const p of S.p) need(Number.isFinite(p.x), 'match ' + n + ': a robot has no position');
      }
      need(S.ph === 'over', 'match ' + n + ' never finished'); need(S.win.length, 'match ' + n + ' has no winner'); goals += S.g.n;
    }
    need(goals > 0, 'no goals in six matches'); return '6 matches, ' + goals + ' goals';
  });

  const { chromium } = require('playwright'), { PeerServer } = require('peer');
  const web = await serve(), url = 'http://127.0.0.1:' + web.address().port + '/';
  const browser = await chromium.launch({ args: ['--disable-features=WebRtcHideLocalIpsWithMdns'] });
  const jobs = ARENAS.map((name, v) => () => check('browser, ' + name, async () => {
    const p = await newPage(browser, url, { prefs: { ...PREFS, lvl: 0 } });
    try {
      await click(p, '#start'); await until(p, () => !document.querySelector('#cs3').hidden, null, 'robot select');
      await p.waitForTimeout(300); await p.keyboard.press('Space'); await click(p, '#csAll:not([hidden])');
      await until(p, () => !document.querySelector('#lvs').hidden, null, 'arena select'); await p.waitForTimeout(600);
      await p.evaluate(v => document.querySelectorAll('#lvsCards button')[v].click(), v); await click(p, '#lvsGo:not([hidden])');
      await until(p, () => __t.mode === 'local', null, 'the match'); need(await p.evaluate(() => __t.S.lv) === v, 'the wrong arena opened');
      await p.evaluate(() => __t.run(20)); const m = await p.evaluate(() => ({ ph: __t.S.ph, el: __t.S.el, calls: __t.gfx.renderer.info.render.calls }));
      need(m.el > 5, 'the match did not start'); need(m.calls > 20, 'almost nothing was drawn');
      if (v === 0) { const b = await p.evaluate(() => { for (let i = 0; i < 40 && !__t.S.b.some(b => !b.out); i++) __t.run(.1); return __t.bomb(); }); need(!b, b); }
      for (let i = 0; i < 20 && !await p.evaluate(() => __t.done); i++) await p.evaluate(() => __t.run(10));
      need(await p.evaluate(() => __t.done), 'the match never finished');
      await until(p, () => !document.querySelector('#pEnd').hidden, null, 'the results'); clean(p);
      return (await p.textContent('#endT')).trim();
    } finally { await p.close2(); }
  }));

  const peerPort = await new Promise(r => { const s = http.createServer().listen(0, '127.0.0.1', () => { const n = s.address().port; s.close(() => r(n)); }); });
  const hub = await new Promise(r => { let h; PeerServer({ port: peerPort, host: '127.0.0.1', path: '/' }, s => r(h = s)); });
  const host = async btn => { const p = await newPage(browser, url, { prefs: { ...PREFS, lvl: 3 }, peerPort }); await until(p, () => !document.querySelector('#netOn').hidden, null, 'online play to be ready'); await click(p, btn); await until(p, () => __t.net && __t.net.code, null, 'a match code'); return [p, await p.evaluate(() => __t.net.code)]; };
  jobs.push(() => check('online match, two browsers', async () => {
    const [a, code] = await host('#host'); let b;
    try {
      b = await newPage(browser, url, { prefs: PREFS, peerPort, hash: '#join-' + code.toLowerCase() });
      await until(a, () => __t.net.seat[1], null, 'the friend to join'); await until(b, () => __t.mode === 'client' && __t.net.hostId, null, 'the friend to see the host');
      await click(a, '#startNet'); for (const p of [a, b]) { await until(p, () => !document.querySelector('#cs3').hidden, null, 'robot select on both screens'); await p.waitForTimeout(400); await p.keyboard.press('Space'); }
      await until(a, () => !document.querySelector('#lvs').hidden, null, 'arena select'); await a.waitForTimeout(600);
      await a.evaluate(() => document.querySelectorAll('#lvsCards button')[3].click()); await click(a, '#lvsGo:not([hidden])');
      for (const p of [a, b]) await until(p, () => __t.S.ph === 'play' && __t.S.el > 1, null, 'the match on both screens', 90000);
      need(await b.evaluate(() => __t.S.lv) === 3, 'the friend sees another arena');
      const x0 = await a.evaluate(() => __t.S.p[1].x); await b.keyboard.down('ArrowLeft'); await until(a, x => Math.abs(__t.S.p[1].x - x) > 1, x0, 'the friend’s robot to move on the host’s screen'); await b.keyboard.up('ArrowLeft');
      for (let i = 0; i < 40 && !await a.evaluate(() => __t.done); i++) { await a.evaluate(() => __t.run(3)); await a.waitForTimeout(100); }
      for (const p of [a, b]) await until(p, () => __t.S.ph === 'over', null, 'the end on both screens');
      const [sa, sb] = await Promise.all([a, b].map(p => p.evaluate(() => __t.S.sc.join(' ')))); need(sa === sb, 'scores differ: ' + sa + ' and ' + sb);
      clean(a); clean(b); return 'both ended on ' + sa;
    } finally { await a.close2(); b && await b.close2(); }
  }));
  jobs.push(() => check('TV match, phone joins', async () => {
    const [a, code] = await host('#tvHost'); let b;
    try {
      b = await newPage(browser, url, { prefs: PREFS, peerPort, hash: '#join-' + code.toLowerCase(), phone: true });
      await until(a, () => __t.net.seat[0], null, 'the phone to join'); await until(b, () => document.body.classList.contains('ctl'), null, 'the controller on the phone'); clean(a); clean(b);
    } finally { await a.close2(); b && await b.close2(); }
  }));
  // three at a time
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
  await browser.close(); web.close(); hub.close && hub.close();
  console.log(failed ? failed + ' checks failed' : 'All checks passed'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
