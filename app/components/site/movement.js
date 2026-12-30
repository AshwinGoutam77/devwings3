/* eslint-disable */
/* All movement and controls of the website design. start(root) wires one page and returns the function that stops everything again.
   The words and links are in the page without this file; it only opens, moves and highlights. */
import gsap from 'gsap';
import { numbers } from './numbers.js';

export function start(root) {
  const still = root.classList.contains('still'), stop = new AbortController(), ends = [], signal = stop.signal;
  const $ = (q, e = root) => e.querySelector(q), $$ = (q, e = root) => [...e.querySelectorAll(q)];
  const on = (t, n, f, o) => n.split(' ').forEach((k) => t.addEventListener(k, f, { signal, ...o }));
  const watch = (els, f, threshold = 0) => { const o = new IntersectionObserver((es) => es.forEach((e) => f(e.isIntersecting, e.target)), { threshold }); [els].flat().forEach((e) => o.observe(e)); ends.push(() => o.disconnect()); return o; };
  const seen = (el, f, t = .25) => { const o = watch(el, (is) => { if (is) { o.disconnect(); f(); } }, t); };
  const wait = (f, ms) => { const t = setTimeout(f, ms); ends.push(() => clearTimeout(t)); return t; };
  const every = (f, ms) => { const t = setInterval(f, ms); ends.push(() => clearInterval(t)); return t; };
  const resized = (f) => { f(); on(window, 'resize', f); document.fonts.ready.then(() => { if (!signal.aborted) f(); }); };
  const phone = matchMedia('(max-width:1000px)');
  const ctx = { root, still, on, watch, seen, wait, every, resized, phone, $, $$, signal, ends };

  menu(ctx); hero(ctx); enquiry(ctx); quiet(ctx); answer(ctx); lifts(ctx); lists(ctx); doors(ctx); cover(ctx); sheets(ctx); questions(ctx); belt(ctx); ring(ctx); gallery(ctx); founder(ctx);
  $$('.tb').forEach((b) => numbers(b, still, signal, ends));
  return () => { stop.abort(); ends.forEach((f) => f()); };
}

/* ---- header ---- */
function menu({ root, still, on, ends, $, $$ }) {
  const hd = $('.hd'), veil = $('.veil'), mt = $$('.mt'), mps = $$('.mp'), R = document.documentElement; let mo = -1, tm;
  const tp = () => hd.classList.toggle('tp', scrollY < 30); tp(); on(window, 'scroll', tp, { passive: true });
  const show = (i) => { clearTimeout(tm); mo = i; hd.classList.toggle('open', i >= 0); veil.classList.toggle('on', i >= 0); mt.forEach((b, k) => b.setAttribute('aria-expanded', k == i)); mps.forEach((p, k) => p.classList.toggle('on', k == i)); };
  const later = (f, ms) => { clearTimeout(tm); tm = setTimeout(f, ms); }; ends.push(() => clearTimeout(tm));
  mt.forEach((b, i) => {
    on(b, 'pointerenter', (e) => { if (e.pointerType == 'mouse') later(() => show(i), mo < 0 ? 60 : 90); });
    on(b, 'click', () => show(mo == i && !matchMedia('(hover:hover)').matches ? -1 : i));
    on(b, 'keydown', (e) => { if (e.key == 'ArrowDown') { e.preventDefault(); show(i); setTimeout(() => $('a,button', mps[i]).focus(), 60); } });
  });
  [$('.bar1'), $('.mega')].forEach((e) => on(e, 'pointerenter', () => clearTimeout(tm)));
  on(hd, 'pointerleave', (e) => { if (e.pointerType == 'mouse') later(() => show(-1), 220); });
  on(hd, 'focusout', (e) => { if (mo >= 0 && e.relatedTarget && !hd.contains(e.relatedTarget)) show(-1); });
  on(veil, 'click', () => show(-1));
  const rg = $$('.rg'), gp = $$('.gp'); let rt;
  const rail = (i) => [rg, gp].forEach((l) => l.forEach((x, k) => x.classList.toggle('on', k == i)));
  rg.forEach((x, i) => { on(x, 'pointerenter', () => { clearTimeout(rt); rt = setTimeout(() => rail(i), 90); }); on(x, 'pointerleave', () => clearTimeout(rt)); on(x, 'focus', () => rail(i)); if (x.tagName == 'BUTTON') on(x, 'click', () => rail(i)); });

  /* phone: a panel opens into its own screen, Back returns to all panels */
  const bg = $('.bg'), pls = $$('.pl1 button'), pss = $$('.ps'), l1 = $('.pl1'), pmv = $('.pmv'); let po = -1;
  const sub = (i, key) => {
    const last = po, from = i >= 0 ? $('b', pls[i]) : $('h2', pss[last]), y0 = from.getBoundingClientRect().top; po = i; l1.inert = i >= 0; pmv.classList.toggle('pin2', i >= 0);
    pls.forEach((b, k) => { b.setAttribute('aria-expanded', k == i); b.parentElement.classList.toggle('me', k == (i >= 0 ? i : last)); });
    pss.forEach((s, k) => { s.classList.toggle('on', k == i); s.inert = k != i; });
    if (i >= 0) { $('.psc', pss[i]).scrollTop = 0; $$('details', pss[i]).forEach((d) => (d.open = false)); }
    const to = i >= 0 ? $('h2', pss[i]) : $('b', pls[last]);
    if (!still) gsap.fromTo(to, { y: y0 - to.getBoundingClientRect().top }, { y: 0, duration: .55, ease: 'expo.out', overwrite: true, clearProps: 'transform' });
    (i >= 0 ? $('.pback', pss[i]) : pls[last]).focus({ preventScroll: true, focusVisible: !!key });
  };
  pss.forEach((s) => (s.inert = true)); pls.forEach((b, i) => on(b, 'click', (e) => sub(i, e.detail === 0))); $$('.pback').forEach((b) => on(b, 'click', (e) => sub(-1, e.detail === 0)));
  $$('.psc details').forEach((d) => on(d, 'toggle', () => { if (!d.open || !d.closest('.ps.on')) return; const c = d.closest('.psc'); c.scrollTo({ top: d.offsetTop - c.offsetTop + 1, behavior: still ? 'auto' : 'smooth' }); }));
  const pm = (o) => {
    if (o == hd.classList.contains('phone')) return; hd.classList.toggle('phone', o); bg.setAttribute('aria-expanded', o); bg.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); R.style.overflowY = o ? 'hidden' : '';
    [...document.body.children, ...root.children].forEach((e) => { if (!e.contains(hd)) e.inert = o; });
    if (!o && po >= 0) { po = -1; pmv.classList.remove('pin2'); $$('.pl1 .me').forEach((e) => e.classList.remove('me')); l1.inert = false; pss.forEach((s) => { s.classList.remove('on'); s.inert = true; }); pls.forEach((b) => b.setAttribute('aria-expanded', false)); }
  };
  ends.push(() => pm(false)); on(bg, 'click', () => pm(!hd.classList.contains('phone')));
  on(matchMedia('(min-width:1001px)'), 'change', (e) => { if (e.matches) pm(false); });
  on(window, 'keydown', (e) => { if (e.key != 'Escape') return; if (mo >= 0) { mt[mo].focus(); show(-1); } if (hd.classList.contains('phone')) { if (po >= 0) sub(-1, 1); else { pm(false); bg.focus(); } } });
  /* a link inside the menu closes it, also when it leads to a place on the same page. Capture: before the page jumps */
  on(hd, 'click', (e) => { if (e.target.closest('a')) { show(-1); pm(false); } }, { capture: true });
}

/* ---- first screen: the next section slides over it ---- */
function hero({ resized, still, $ }) {
  const h = $('.opn>.hero'); if (!h) return;
  resized(() => h.style.setProperty('--st', Math.min(0, innerHeight - h.offsetHeight) + 'px'));
  const words = $('.xhr .w>div:first-child'); if (words && !still && scrollY < 80) gsap.from(words.children, { y: 26, duration: 1, stagger: .07, ease: 'expo.out', clearProps: 'transform' });
}

/* ---- drawings move only while they are seen; groups come in once ---- */
function quiet({ watch, seen, still, wait, $$ }) {
  const run = (is, e) => e.classList.toggle('run', is);
  watch($$('.xr'), run, .05); watch($$('.sp,.iso,.pq,.pl,.pic'), run, .15); watch($$('.ft'), run, .03);
  $$('.deal,.bsl,.climb,.fbs').forEach((e) => seen(e, () => e.classList.add('in'), .12));
  $$('.iso').forEach((e) => seen(e, () => e.classList.add('in')));
  /* last call: the plan becomes the product, piece by piece */
  $$('.xec .bd,.ask3 .bd').forEach((bd) => { if (bd.closest('.hme')) return; const pc = $$('.pc', bd).sort((a, b) => a.dataset.i - b.dataset.i); if (still) pc.forEach((p) => p.classList.add('on')); else seen(bd, () => pc.forEach((p, i) => wait(() => p.classList.add('on'), 350 + i * 420)), .45); });
}

/* ---- the short answer is read in with the scroll ---- */
function answer({ still, on, $, $$ }) {
  const p = $('.xwh p'); if (!p || still) return;
  if (!$('i', p)) { const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), texts = []; while (walk.nextNode()) texts.push(walk.currentNode);
    texts.forEach((t) => { const f = document.createDocumentFragment(); t.data.split(/(\s+)/).forEach((w) => { if (!w.trim()) return f.append(w); const i = document.createElement('i'); i.textContent = w; f.append(i); }); t.replaceWith(f); }); }
  const w = $$('i', p), lit = () => { const r = p.getBoundingClientRect(), n = (innerHeight * .86 - r.top) / (r.height + innerHeight * .22) * w.length; w.forEach((x, i) => x.classList.toggle('lit', i < n)); };
  lit(); on(window, 'scroll resize', lit, { passive: true });
}

/* ---- a phrase or line and its part of the drawing light up together, one after the other until someone points ---- */
function lifts({ still, on, watch, every, $$ }) {
  $$('[data-lift]').forEach((box) => {
    const view = box.querySelector('.xfv,.bsv'), a = $$('[data-i]:not(.x4):not(.pc)', box), b = $$('.x4', box), n = a.length; if (!view || !n) return; let cur = -1, hold = 0, live = false;
    const lift = (i) => { cur = i; if (b.length) view.classList.add('pick'); a.forEach((x) => x.classList.toggle('on', +x.dataset.i == i)); b.forEach((x) => x.classList.toggle('on', x.dataset.i == i)); };
    [...a, ...b].forEach((x) => { on(x, 'pointerenter', () => { hold = 1; lift(+x.dataset.i); }); on(x, 'pointerleave', () => (hold = 0)); });
    if (still) return; watch(view, (is) => { live = is; if (is && cur < 0) lift(0); }, .3); every(() => { if (live && !hold && !document.hidden) lift((cur + 1) % n); }, 2600);
  });
}

/* ---- list beside a drawing: the drawing follows the row ---- */
function lists({ on, $, $$ }) {
  $$('.xsg').forEach((g) => { const li = $$('.xls>li', g), st = $('.xst', g), sc = $$('.xst>div', g); if (!st) return;
    const go = (i) => { [li, sc].forEach((l) => l.forEach((x, k) => x.classList.toggle('on', k == i))); st.style.setProperty('--b', li[i].dataset.b); };
    li.forEach((l, i) => on(l, 'pointerenter focusin', () => go(i))); });
}

/* ---- homepage: every answer in the form adds one more piece to the drawing beside it ---- */
function enquiry({ on, $, $$ }) {
  const f = $('.hme #enquiry'); if (!f) return;
  const pc = $$('.hme .ask3 .pc'), see = () => ['name', 'email', 'company', 'serviceRequired', 'projectBrief'].forEach((n, i) => { const e = f.elements[n], v = e.value.trim(); pc.filter((p) => p.dataset.i == i).forEach((p) => p.classList.toggle('on', !!v && (e.checkValidity ? e.checkValidity() : true))); });
  on(f, 'input change', see); see();
}

/* ---- homepage: the next section slides over the capabilities; a focused link is never left behind it ---- */
function cover({ on, ends, $ }) {
  const sec = $('.svw>.svc'), next = $('.svw>.up'); if (!sec) return;
  const size = () => sec.style.setProperty('--st', Math.min(0, innerHeight - sec.offsetHeight) + 'px'), o = new ResizeObserver(size); o.observe(sec); ends.push(() => o.disconnect()); on(window, 'resize', size);
  on(sec, 'focusin', (e) => requestAnimationFrame(() => { const d = next.getBoundingClientRect().top - e.target.getBoundingClientRect().bottom; if (d < 20) scrollBy(0, d - 40); }));
}

/* ---- doors that slide over each other ---- */
function doors({ still, on, watch, resized, wait, phone, $, $$ }) {
  $$('.dr').forEach((dr) => {
    const li = [...dr.children], bt = li.map((l) => $('h3 button', l)); let now = 0;
    const set = () => li.forEach((l, k) => { l.classList.toggle('on', k == now); l.classList.toggle('af', k > now); bt[k].setAttribute('aria-expanded', k == now); }); set();
    resized(() => li.forEach((l) => { if (phone.matches) return l.style.removeProperty('--tt'); const w = l.className; dr.classList.add('ms'); l.classList.add('on'); l.style.setProperty('--tt', $('h3', l).offsetHeight + 'px'); l.className = w; void l.offsetHeight; dr.classList.remove('ms'); }));
    /* homepage: all doors share the height of the fullest one */
    if (dr.matches('.fit')) resized(() => { if (phone.matches) return dr.style.removeProperty('--h'); let h = 0; dr.classList.add('ms');
      li.forEach((l) => { const w = l.className; l.classList.add('on'); h = Math.max(h, $('.cb>div', l).offsetHeight, $('.sc', l).offsetHeight + $('.ln', l).offsetHeight + 60); l.className = w; }); dr.style.setProperty('--h', h + 'px'); void dr.offsetHeight; dr.classList.remove('ms'); });
    /* on small screens a second tap closes the open door */
    li.forEach((l, i) => on(l, 'click', (e) => { if (phone.matches && !e.target.closest('h3')) return; if (i == now) { if (phone.matches) { now = -1; set(); } return; } now = i; set();
      if (phone.matches) wait(() => { const y = bt[i].getBoundingClientRect().top; if (y < 96 || y > innerHeight * .45) scrollTo({ top: scrollY + y - 104, behavior: still ? 'auto' : 'smooth' }); }, 620); }));
    /* a menu link can point at one door */
    const aim = () => { const i = li.findIndex((l) => l.id && '#' + l.id == location.hash); if (i >= 0) { now = i; set(); } }; aim(); on(window, 'hashchange popstate', aim);
    watch(dr, (is) => dr.classList.toggle('run', is), .1);
  });
}

/* ---- six cards; the one you pick changes places with the large one and opens its answer ---- */
function sheets({ still, on, watch, wait, ends, $, $$ }) {
  $$('.stage').forEach((stg) => {
    const scs = $$('.sheet', stg), wide = matchMedia('(min-width:1001px)'); let busy = 0;
    const pick = (i, key, demo) => { const a = scs[i], b = scs.find((s) => s.dataset.s == '0'); if (a == b || busy) return; if (!demo) stg.classList.add('used');
      const parts = (s) => [$('.bk', s), $('.sp', s)], old = [a, b].map((s) => parts(s).map((e) => e.getBoundingClientRect()));
      b.dataset.s = a.dataset.s; a.dataset.s = 0; b.classList.remove('on'); a.classList.add('on'); if (key) ($('a', a) ?? $('h3', a)).focus({ preventScroll: true }); if (still) return; busy = 1; stg.classList.add('mv'); a.style.zIndex = 4; b.style.zIndex = 3;
      [a, b].forEach((s, n) => { parts(s).forEach((e, m) => { const o = old[n][m], r = e.getBoundingClientRect(); gsap.fromTo(e, { x: o.left - r.left, y: o.top - r.top, scaleX: o.width / r.width, scaleY: o.height / r.height, transformOrigin: '0 0' }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: .85, ease: 'expo.inOut', clearProps: 'transform,transformOrigin' }); }); gsap.fromTo([$('div', s), $('.pl i', s)], { opacity: 0, y: n ? 0 : 16 }, { opacity: 1, y: 0, duration: .45, delay: n ? .6 : .55, ease: 'power2.out', clearProps: 'all' }); });
      const c = gsap.delayedCall(1.1, () => { busy = 0; stg.classList.remove('mv'); a.style.zIndex = b.style.zIndex = ''; }); ends.push(() => c.kill()); };
    scs.forEach((s, i) => on($('.pl', s), 'click', (e) => pick(i, e.detail === 0)));
    /* the first time the section is seen, one card changes by itself so visitors see how it works */
    let shown = still || !wide.matches; on(stg, 'pointerover focusin', () => (shown = 1));
    const o = watch(stg, (is) => { if (is) { o.disconnect(); wait(() => { if (!shown) { shown = 1; pick(3, 0, 1); } }, 1500); } }, .75);
    if (!wide.matches) watch(scs, (is, s) => s.classList.toggle('on', is), .6);
    watch(stg, (is) => stg.classList.toggle('see', is), .3);
  });
}

/* ---- questions: the drawer belongs to the question ---- */
function questions({ on, $, $$ }) {
  $$('.xfa2').forEach((s) => { const qa = $$('.xqa>div', s), qd = $$('.xask .q', s).reverse(); if (!qa.length) return;
    qa.forEach((q, i) => on($('button', q), 'click', () => { const n = q.classList.contains('on') ? -1 : i; qa.forEach((x, k) => { x.classList.toggle('on', k == n); $('button', x).setAttribute('aria-expanded', k == n); }); qd.forEach((x, k) => x.classList.toggle('on', n >= 0 && k == n % qd.length)); })); });
}

/* ---- client logos: automatic movement, stops under the mouse, drag, swipe, trackpad and arrow keys ---- */
function belt({ still, on, watch, ends, $ }) {
  const bt = $('.belt'); if (!bt) return; const ul = $('ul', bt); let x = 0, v = 0, half = 1, over = 0, foc = 0, down = 0, see = false, sx = 0, lx = 0, lt = 0;
  const n = ul.children.length / 2, set = [...ul.children].slice(n), size = () => { half = ul.children[n].offsetLeft - ul.children[0].offsetLeft || 1; while (half > 200 && ul.children.length / n < 9 && half * (ul.children.length / n - 1) < bt.clientWidth) ul.append(...set.map((e) => { const c = e.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; })); }, put = () => { x = ((x % half) - half) % half; ul.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`; };
  size(); put(); const ro = new ResizeObserver(() => { size(); put(); }); ro.observe(ul); watch(bt, (is) => (see = is));
  const tick = (t, d) => { if (!see || down) return; const s = Math.min(d, 50) / 1000; if (Math.abs(v) > 4) { x += v * s; v *= Math.exp(-3.2 * s); put(); } else { v = 0; if (!still && !over && !foc) { x -= half / 46 * s; put(); } } };
  gsap.ticker.add(tick); ends.push(() => { gsap.ticker.remove(tick); ro.disconnect(); });
  on(bt, 'pointerenter', (e) => { if (e.pointerType == 'mouse') over = 1; }); on(bt, 'pointerleave', () => (over = 0));
  on(bt, 'focus', () => (foc = bt.matches(':focus-visible'))); on(bt, 'blur', () => (foc = 0));
  on(bt, 'pointerdown', (e) => { if (e.button || !e.isPrimary) return; down = 1; v = 0; sx = x; lx = e.clientX; lt = e.timeStamp; bt.setPointerCapture(e.pointerId); bt.classList.add('drag'); });
  on(bt, 'pointermove', (e) => { if (!down) return; const dx = e.clientX - lx, dt = Math.max(e.timeStamp - lt, 1); if (!dx) return; x += dx; v = v * .4 + dx / dt * 600; lx = e.clientX; lt = e.timeStamp; put(); });
  on(bt, 'pointerup pointercancel', (e) => { if (!down) return; down = 0; bt.classList.remove('drag'); v = still || e.timeStamp - lt > 90 ? 0 : Math.max(-2200, Math.min(2200, v)); });
  on(bt, 'wheel', (e) => { const d = e.deltaX || (e.shiftKey ? e.deltaY : 0); if (Math.abs(d) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return; e.preventDefault(); v = 0; x -= d; put(); }, { passive: false });
  on(bt, 'keydown', (e) => { const k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!k) return; e.preventDefault(); if (still) { x += k * 160; put(); } else v = k * 520; });
  on(bt, 'dragstart', (e) => e.preventDefault());
}

/* ---- home, first screen: client work on glass, standing on the inside of a wide ring ---- */
function ring({ still, on, resized, ends, $, $$ }) {
  const c = $('.hwall'); if (!c) return; const h = $('.rg3', c), hero = $('.hero'), dots = $$('.dots button'), n = dots.length;
  if (h.children.length == n) [...h.children].forEach((a) => { const d = a.cloneNode(true); d.tabIndex = -1; d.setAttribute('aria-hidden', 'true'); h.append(d); });
  const cd = [...h.children], N = cd.length, dv = cd.map((a) => $('.dv', a)), gl = cd.map((a) => $('.gl', a)), A = 24, first = 3; let pos = still ? first : first - 1.6, goal = first, vel = 0, W = 0, run = 0, x0 = null, mv = 0, rest = 0, hold = 0, cur = -1, pv = 0;
  const draw = () => { const R = W * 2.56; cd.forEach((a, i) => { let d = ((i - pos) % N + N) % N; if (d > N / 2) d -= N; const t = d * A, vis = Math.abs(t) < 78, k = Math.max(0, 1 - Math.abs(d)), e = k * k * (3 - 2 * k); a.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; a.style.transform = `translateZ(${(R * .966).toFixed(1)}px) rotateY(${(-t).toFixed(3)}deg) translateZ(${(-R).toFixed(1)}px)`; a.style.zIndex = Math.round(20 - Math.abs(d) * 3); dv[i].style.transform = `translateZ(${(W * (.05 + .2 * e)).toFixed(1)}px) scale(${(1 + .1 * e).toFixed(4)})`; gl[i].style.setProperty('--f', Math.min(.62, Math.max(0, Math.abs(d) - 1) * .42).toFixed(3)); });
    const k = ((Math.round(pos) % n) + n) % n; if (k != cur) { cur = k; dots.forEach((b, i) => b.setAttribute('aria-pressed', i == k)); } };
  resized(() => { W = cd[0].offsetWidth; draw(); });
  let last = 0; const tick = (t) => { if (!run) return; const dt = Math.min((t - last) / 1000, .05); last = t; if (x0 === null) { vel += ((goal - pos) * 26 - vel * 9.6) * dt; pos += vel * dt; if (!hold && !document.hidden && (rest += dt) > 3.4) { rest = 0; goal++; } } draw(); requestAnimationFrame(tick); };
  /* the first screen stays behind the next section, so it rests once it is covered */
  const over = $('.over'), see = () => { const o = !still && over.getBoundingClientRect().top > 0; if (o && !run) { run = 1; last = performance.now(); requestAnimationFrame(tick); } else if (!o) run = 0; }; see(); on(window, 'scroll', see, { passive: true }); ends.push(() => (run = 0));
  const to = (g) => { goal = g; rest = 0; if (still) { pos = g; draw(); } };
  dots.forEach((b, i) => on(b, 'click', () => { let d = ((i - Math.round(goal)) % n + n) % n; if (d > n / 2) d -= n; to(Math.round(goal) + d); }));
  on(c, 'pointerover', (e) => { if (e.pointerType === 'mouse') hold = 1; }); on(c, 'pointerout', () => (hold = 0));
  on(c, 'pointerdown', (e) => { x0 = e.clientX; mv = 0; pv = 0; });
  on(window, 'pointermove', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = e.clientX; mv += Math.abs(d); if (mv > 4) c.classList.add('dg'); pv = pv * .6 - d / (W * 1.04) * .4; pos -= d / (W * 1.04); if (still) draw(); });
  on(window, 'pointerup pointercancel', () => { if (x0 === null) return; x0 = null; c.classList.remove('dg'); vel = 0; if (mv > 6) to(Math.round(pos + Math.max(-1, Math.min(1, pv * 14)))); });
  on(c, 'click', (e) => { if (mv > 6) { e.preventDefault(); e.stopPropagation(); } else { const a = e.target.closest('a[aria-hidden]'); if (a) { e.preventDefault(); cd[cd.indexOf(a) % n].click(); } } }, { capture: true });
  on(c, 'focusin', (e) => { const i = cd.indexOf(e.target); if (i >= 0 && e.target.matches(':focus-visible')) { hold = 1; let d = ((i - Math.round(goal)) % N + N) % N; if (d > N / 2) d -= N; to(Math.round(goal) + d); c.scrollLeft = 0; } }); on(c, 'focusout', () => (hold = 0));
}

/* ---- client work: a turning gallery; the project in front opens its details like a door ---- */
function gallery({ still, on, watch, every, resized, ends, phone, $, $$ }) {
  $$('.cfs').forEach((box) => {
    const cw0 = box.closest('.cw'), cf = $$('.cf', box), inf = cf.map((c) => $('.inf', c)), dt = $$('.cdt button', cw0), N = cf.length; let cp = 0, cg = 0, cs = null, cw = 0, pw = 0, cc = -1, run = 0, last = 0;
    const cur = () => ((Math.round(cg) % N) + N) % N, set = () => { const k = cur(); if (k == cc) return; cc = k; cf.forEach((x, i) => x.classList.toggle('on', i == k)); dt.forEach((x, i) => x.setAttribute('aria-pressed', i == k)); };
    const draw = () => { const side = phone.matches ? 0 : pw; cf.forEach((c, i) => { let d = ((i - cp) % N + N) % N; if (d > N / 2) d -= N; const a = Math.abs(d), s = Math.sign(d), k = Math.min(a, 1), o = Math.max(0, 1 - a * 1.7), e = o * o * (3 - 2 * o);
      c.style.transform = `translate3d(${(s * (k * (cw * .6 + side * .5) + Math.max(0, a - 1) * cw * .36) - side * .5 * e).toFixed(1)}px,0,${(-k * 250 - Math.max(0, a - 1) * 200).toFixed(1)}px) rotateY(${(-s * k * 38).toFixed(2)}deg)`; c.style.zIndex = Math.round(100 - a * 10); c.style.setProperty('--s', Math.min(.86, a * .62).toFixed(3)); c.style.opacity = a > 2.1 ? Math.max(0, 1 - (a - 2.1) * 2.6) : 1;
      const q = inf[i].style; q.visibility = e > .03 ? 'visible' : 'hidden'; q.transform = phone.matches ? `translateZ(-1px) rotateX(${((e - 1) * 88).toFixed(2)}deg)` : `translateZ(-1px) rotateY(${((1 - e) * 88).toFixed(2)}deg)`; }); };
    resized(() => { cw = cf[0].offsetWidth; pw = inf[0].offsetWidth - 28; if (phone.matches) { const h = Math.max(...inf.map((x) => ((x.style.height = 'auto'), x.offsetHeight))); inf.forEach((x) => (x.style.height = h + 'px')); box.style.height = cf[0].offsetHeight + h + 10 + 'px'; } else { inf.forEach((x) => (x.style.height = '')); box.style.height = ''; } draw(); });
    const tick = (n) => { if (!run) return; const d = Math.min(.05, (n - last) / 1000); last = n; if (cs) set(); if (Math.abs(cp - cg) > .0004) { cp += (cg - cp) * (1 - Math.exp(-d * 5.5)); draw(); } requestAnimationFrame(tick); };
    watch(box, (is) => { if (still) return; if (is && !run) { run = 1; last = performance.now(); requestAnimationFrame(tick); } else if (!is) run = 0; }); ends.push(() => (run = 0));
    const jump = () => { if (still) { cp = cg; draw(); } }, live = $('.cft', cw0), turn = (d) => { cg = Math.round(cg) + d; set(); jump(); }; let rest = 0, busy = 0, rt;
    on(box, 'keydown', (e) => { if (e.key != 'ArrowRight' && e.key != 'ArrowLeft') return; e.preventDefault(); rest = 1; turn(e.key == 'ArrowRight' ? 1 : -1); live.textContent = $('h3', inf[cur()]).textContent; });
    dt.forEach((b, i) => on(b, 'click', () => { let d = i - cur(); if (d > N / 2) d -= N; if (d < -N / 2) d += N; turn(d); }));
    /* the projects move on by themselves; they wait while someone points at them, reads or drags */
    on(box, 'pointerenter', (e) => { if (e.pointerType == 'mouse') busy = 1; }); on(box, 'pointerleave', () => (busy = 0)); on(cw0, 'focusin', () => (rest = 1)); on(cw0, 'focusout', () => (rest = 0)); on(box, 'pointerdown', (e) => { rest = 1; clearTimeout(rt); rt = setTimeout(() => (rest = 0), 9000); cs = { x: e.clientX, g: cg, m: 0 }; });
    if (!still) every(() => { if (run && !busy && !rest && !cs && !document.hidden) turn(1); }, 5200);
    on(window, 'pointermove', (e) => { if (cs) { const d = e.clientX - cs.x; cs.m = Math.max(cs.m, Math.abs(d)); cg = cs.g - d / (cw * (phone.matches ? .62 : 1)); jump(); } }); let mv = 0;
    on(window, 'pointerup pointercancel', (e) => { if (!cs) return; const m = (mv = cs.m), w = cg - cs.g; cg = Math.round(cg); if (m > 50 && cg == cs.g) cg += Math.sign(w); if (m < 6 && e.type == 'pointerup' && !e.target.closest?.('a')) { const r = box.getBoundingClientRect(), d = e.clientX - r.left - r.width / 2, hit = e.target.closest?.('.cf'); if (hit && !hit.classList.contains('on')) cg += Math.sign(d); else if (hit) $('h3 a', inf[cur()])?.click(); } cs = null; set(); jump(); });
    on(box, 'click', (e) => { if (mv >= 6 && e.isTrusted) { e.preventDefault(); e.stopPropagation(); } }, { capture: true }); on(box, 'dragstart', (e) => e.preventDefault()); set();
  });
}

/* ---- founder points: always open on a computer, one after the other on a phone ---- */
function founder({ on, resized, phone, $, $$ }) {
  const li = $$('.boss li'), bt = li.map((l) => $('h3 button', l)); if (!li.length || !bt[0]) return;
  resized(() => bt.forEach((b, i) => { if (phone.matches) { b.setAttribute('aria-expanded', li[i].classList.contains('on')); b.tabIndex = 0; } else { b.removeAttribute('aria-expanded'); b.tabIndex = -1; } }));
  bt.forEach((b, i) => on(b, 'click', () => { if (!phone.matches) return; const o = !li[i].classList.contains('on'); li.forEach((l, k) => { l.classList.toggle('on', o && k == i); bt[k].setAttribute('aria-expanded', o && k == i); }); }));
}
