/* eslint-disable */
/* The large drawing beside each page title. One line per page at the bottom: a layout and what stands in it. */
import * as t from './things.js';
import { at, P, f1, svg, K, DG, M, Y, W, S, T, cyl, slab, wall, m, R, C, ln, light, shade } from './kit.js';
import { TOPICS } from './topics.js';

const by = Object.fromEntries(TOPICS.map((x) => [x[0], x]));
const A = (k) => by[k][3], B = (k) => by[k][4], F = (k) => by[k][2];
const big = (f, u, v, k, c = W) => wall(u, v, -8, 190 * k, 150 * k, 16, 14 * k, c, `<g transform="scale(${k})">${t.F[f]}</g>`);
const zoom = (s, u, v, k) => { const [x, y] = P(u, v, -8); return `<g transform="translate(${f1(x * (1 - k))} ${f1(y * (1 - k))}) scale(${k})">${s}</g>`; };
const lift = (s, h) => `<g transform="translate(0 ${-h})">${s}</g>`;
const ground = (w, d) => shade(-w / 2 - 6, -d / 2 + 26, -46, w + 12, d + 12, 50, .34) + slab(-w / 2, -d / 2, -34, w, d, 26, 46, M, R(16, 16, w - 32, d - 32, 34, 'none', `stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
const plate = (u, v, c = DG, s = 128) => slab(u - s / 2, v - s / 2, -8, s, s, 10, 26, c);
const on = (f, u, v, c, i) => plate(u, v, c) + lift(i === undefined ? f(u, v) : t.bob(f(u, v), i, 7), 10);
const run = (a, b, i, T = 6) => m('xb', cyl(a[0], a[1], -8, 13, 13, W), [b[0] - a[0], b[1] - a[1], 0], i, T);
const out = (s, vb) => svg(0, 0, s, 'xhero', 'xMidYMid meet', vb);

const L = {
  /* one large screen, a phone and three things in front of it */
  device(f, pf, a, b, c) {
    at(0, 0);
    return out(ground(560, 440) + big(f, -250, -168, 1.62) + (pf ? zoom(t.phone(t.PF[pf], 176, -84, K), 176, -84, 1.2) : on(c, 176, -96, DG)) + t.dot([-150, 124, -7], [pf ? 186 : 130, 124, -7]) + run([-150, 124], [pf ? 186 : 130, 124], 0) + run([-150, 124], [pf ? 186 : 130, 124], 3) + on(a, pf ? -170 : -150, 124, DG) + on(b, pf ? 8 : 130, 124, K) + (pf ? on(c, 186, 124, DG) : ''), '-440 -372 880 640');
  },
  /* one thing in the middle; four things around it are connected */
  hub(mid, k, ...o) {
    at(0, 0);
    const q = [[-190, -140], [190, -140], [-190, 140], [190, 140]], d = q.map(([u, v]) => t.dot([0, 0, -7], [u, v, -7])).join(''), r = q.map((p, i) => run(i % 2 ? [0, 0] : p, i % 2 ? p : [0, 0], i * 1.5)).join('');
    return out(ground(540, 440) + d + on(o[0], ...q[0]) + on(o[1], ...q[1]) + r + cyl(0, 0, -8, 104, 14, K) + cyl(0, 0, 6, 86, 8, DG) + lift(zoom(mid(0, 0), 0, 0, k), 22) + on(o[2], ...q[2]) + on(o[3], ...q[3]), '-430 -330 860 620');
  },
  /* four blocks, each one higher */
  path(f, ...o) {
    at(0, 26);
    const c = [DG, M, S, Y];
    return out(shade(-300, -180, -60, 600, 420, 60, .2) + big(f, -205, -262, 1.3) + o.map((x, i) => { const u = -152 + i * 101, v = 152 - i * 101, h = 26 + i * 44; return slab(u - 48, v - 48, -40, 96, 96, h + 32, 20, c[i]) + lift(t.bob(zoom(x(u, v), u, v, .82), i, 6), h); }).join(''), '-420 -400 840 600');
  },
  /* the old one on the left, the new one on the right, work crosses the bridge */
  swap(a, b, x, y) {
    at(0, 0);
    return out(ground(580, 420) + wall(-262, -70, -8, 190, 150, 14, 14, '#a9bfae', `<g opacity=".72">${t.F[a]}</g>`) + big(b, 6, -150, 1.42) + slab(-226, 78, -8, 452, 84, 12, 24, DG, [...Array(11)].map((_, i) => ln(`M${30 + i * 38} 32l10 10-10 10`, '#4c8a6d', 5)).join('')) + lift([0, 1, 2].map((i) => m('xb', t.box(-190, 120, i % 2 ? W : Y, 48, 38), [380, 0, 0], i * 2.4, 7.2)).join(''), 12) + on(x, -196, -4, K) + on(y, 214, 8, DG), '-450 -350 900 620');
  },
  /* a map with places on it */
  map(...o) {
    at(0, 0);
    const q = [[-170, -110], [30, -140], [190, -30], [-150, 110], [60, 110]];
    return out(shade(-280, -190, -46, 580, 460, 50, .3) + slab(-280, -220, -34, 560, 440, 26, 46, M) + slab(-256, -196, -8, 512, 392, 8, 34, T, ln('M10 250L160 150 330 270 502 130M140 10L160 150 110 382M360 10L330 270 390 382', W, 16) + `<path d="M20 330q70-60 110 0t90 40H40q-20-10-20-40z" fill="${S}"/>`) + lift(q.map((p, i) => (o[i] ? (i > 2 ? t.bob(o[i](...p), i, 5) : o[i](...p)) : '')).join(''), 8), '-440 -350 880 620');
  },
};
const tw = (h, c) => (u, v) => t.tower(u, v, 78, 74, h, c), pin = (c = Y, k = 1.2) => (u, v) => t.pin(u, v, c, k), th = (n, ...a) => (u, v) => t[n](u, v, ...a), sg = (g, c) => (u, v) => t.sign(g, u, v, c, 100), tl = (g, c = W) => (u, v) => t.tile(g, u, v, c), sq = (f) => (u, v) => t.scr(f, u - 95, v - 7), ph = (f, c) => (u, v) => t.phone(t.PF[f], u, v, c);

export const HEROES = {
  '/about': () => L.hub(th('steps3', 4, 40), 1.05, A('meeting'), A('design'), A('code'), A('support')),
  '/agencies-studios': () => L.swap('type', 'code', A('team'), sg('Handshake', Y)),
  '/ai-automation': () => L.hub(th('chip', 1), 1.25, th('mail'), A('invoice'), A('data'), A('approval')),
  '/businesses-brands': () => L.device('bars', 'user', A('store'), A('team'), sg('Handshake', Y)),
  '/careers': () => L.device('code', null, A('team'), sg('PenTool', Y), A('growth')),
  '/contact': () => L.device('chat', 'chat', th('mail'), tl('Phone'), pin()),
  '/digital-experience': () => L.device('web', 'shop', A('design'), th('shop'), A('usability')),
  '/engagement-models': () => L.path('board', A('contract'), th('clock', W), A('team'), sg('Handshake', W)),
  '/faq': () => L.device('chat', null, (u, v) => t.bubble(u, v, Y, -8, 2), th('docs'), A('price')),
  '/industries/education': () => L.device('cal', 'user', A('training'), tl('BookOpen'), A('team')),
  '/industries/healthcare': () => L.device('cal', 'user', th('cross', .8), sg('HeartPulse', Y), th('lock', W, .9)),
  '/industries/industrial': () => L.device('table', null, th('chimney', 116), A('stock'), sg('Cog', Y)),
  '/industries/travel-transport': () => L.map(tw(96, W), tw(70, S), pin(), th('truck'), A('travel')),
  '/industries': () => L.map(th('cross', .9), th('chimney', 130), th('shop'), th('truck'), sg('GraduationCap', Y)),
  '/insights/how-to-compare-software-development-quotes': () => L.hub((u, v) => t.scale(u, v, '', ''), .82, th('docs'), th('doc', Y), th('coins', 3), A('contract')),
  '/insights': () => L.device('text', null, sg('Lightbulb', Y), th('docs'), tl('BookOpen')),
  '/intelligence/ai-opportunity': () => L.path('net', th('mail', W), tl('ListChecks'), th('chip', .62), sg('Check', W)),
  '/intelligence/digital-presence': () => L.device('results', 'map', A('seo'), sg('Eye', Y), tl('Globe')),
  '/intelligence/digital-transformation': () => L.path('board', th('docs'), th('data', 2, W), th('srv', 2, W), sg('Rocket', W)),
  '/intelligence/ecommerce-growth': () => L.device('shop', null, A('cart'), th('funnel'), th('coins', 4)),
  '/intelligence/product-investment': () => L.path('money', sg('Lightbulb', Y), th('box', W), th('coins', 3), sg('Rocket', W)),
  '/intelligence/technical-due-diligence': () => L.device('code', null, A('audit'), th('srv', 2), th('lock')),
  '/intelligence': () => L.device('dial', null, sg('Compass', Y), A('audit'), A('growth')),
  '/pricing': () => L.device('money', null, th('coins', 4), th('box', W), th('clock', Y)),
  '/privacy-policy': () => L.device('user', null, th('lock'), th('docs'), tl('ShieldCheck')),
  '/process': () => L.path('board', (u, v) => t.bubble(u, v, W, -8, 3), sg('PencilRuler', Y), th('srv', 2, W), sg('Rocket', W)),
  '/resources': () => L.device('checks', null, th('docs'), sg('ListChecks', Y), tl('Archive')),
  '/scale-ups-enterprise': () => L.swap('table', 'line', th('srv', 2), tw(110, W)),
  '/seo-performance-growth': () => L.device('line', null, A('seo'), sg('Megaphone', Y), th('funnel')),
  '/services/ai-agents': () => L.hub(sg('Bot', Y), 1.5, th('mail'), tl('ListChecks'), th('doc'), A('approval')),
  '/services/ai-development': () => L.path('net', sg('Lightbulb', Y), tl('FlaskConical'), th('chip', .62), sg('Rocket', W)),
  '/services/branding-design': () => L.device('type', null, tl('Palette', Y), sg('PenTool', W), th('card', W)),
  '/services/business-automation': () => L.hub(sg('Workflow', Y), 1.5, th('mail'), A('invoice'), th('data', 2), tl('Check', W)),
  '/services/conversion-optimization': () => L.device('form', null, A('team'), th('funnel'), sg('Mail', Y)),
  '/services/custom-software': () => L.hub(th('srv', 3), 1.15, A('stock'), A('team'), tl('CalendarClock'), A('dashboard')),
  '/services/dedicated-teams': () => L.device('board', null, A('team'), sg('CodeXml', Y), (u, v) => t.one(u - 26, v - 20, Y) + t.one(u + 28, v + 18, W)),
  '/services/ecommerce': () => L.device('shop', 'shop', A('cart'), A('product'), th('truck')),
  '/services/framer': () => L.device('play', null, sg('Rocket', Y), th('cal'), tl('Sparkles')),
  '/services/headless-wordpress': () => L.hub(A('content'), 1.4, sq('web'), ph('user'), th('srv', 2), tl('Layers', Y)),
  '/services/llm-rag-integration': () => L.device('chat', null, th('docs'), th('chip', .84), tl('Quote', Y)),
  '/services/maintenance-support': () => L.device('dial', null, sg('Wrench', Y), th('srv', 2), tl('ShieldCheck', Y)),
  '/services/mobile-apps': () => L.hub(ph('list'), 1.35, tl('Bell'), tl('Store', Y), pin(), sg('Star', W)),
  '/services/mvp-development': () => L.path('web', sg('Lightbulb', Y), tl('PencilRuler'), ph('list'), (u, v) => t.one(u - 20, v - 16, W) + t.one(u + 24, v + 18, K)),
  '/services/paid-ads': () => L.device('results', null, sg('Megaphone', Y), th('coins', 3), th('target')),
  '/services/project-recovery': () => L.swap('split', 'checks', tl('TriangleAlert', Y), sg('LifeBuoy', Y)),
  '/services/saas-development': () => L.hub(A('saas'), 1.25, (u, v) => t.one(u, v, Y), th('card'), sq('bars'), tl('Layers', Y)),
  '/services/sanity': () => L.hub(tl('LayoutGrid', Y), 1.35, sq('web'), ph('user'), sq('image'), th('docs')),
  '/services/seo-ai-search': () => L.device('results', 'chat', A('seo'), th('steps3', 4, 34), tl('Globe')),
  '/services/shopify': () => L.device('shop', 'shop', tl('ShoppingBag', Y), sg('Zap', W), th('box', Y)),
  '/services/social-media': () => L.device('image', 'chat', A('social'), sg('Heart', Y), th('cal')),
  '/services/strapi': () => L.hub(th('data', 3), 1.3, th('docs'), sq('web'), tl('Plug', Y), ph('user')),
  '/services/ui-ux-design': () => L.device('type', 'wire', sg('PenTool', Y), tl('Layers'), A('team')),
  '/services/video-content': () => L.device('play', null, th('camera'), tl('Pencil', W), sg('Play', Y)),
  '/services/web-applications': () => L.device('table', null, th('lock'), A('team'), A('dashboard')),
  '/services/webflow': () => L.device('web', null, tl('LayoutGrid', Y), A('team'), sg('Pencil', Y)),
  '/services/website-redesign': () => L.swap('text', 'web', tl('Search', Y), sg('RefreshCw', Y)),
  '/services/websites': () => L.device('web', 'user', sg('MousePointerClick', Y), th('mail', W), A('seo')),
  '/services/woocommerce': () => L.device('shop', null, th('docs'), A('cart'), th('box', W)),
  '/services/wordpress': () => L.device('web', null, sg('Pencil', Y), tl('Puzzle', W), tl('ShieldCheck', Y)),
  '/services': () => L.hub(th('srv', 3), 1.1, sg('CodeXml', Y), sg('PenTool', W), A('seo'), th('chip', .8)),
  '/sitemap': () => L.hub(tl('Map', Y), 1.35, sq('web'), sq('text'), sq('cards'), sq('chat')),
  '/solutions/data-dashboards': () => L.device('bars', null, th('data', 3), th('docs'), tl('ChartColumn', Y)),
  '/solutions/legacy-modernization': () => L.swap('table', 'cards', th('data', 2, S, W), th('srv', 2)),
  '/solutions/marketplace-development': () => L.hub(sq('shop'), 1.1, th('shop'), th('shop', S, K), A('cart'), A('team')),
  '/solutions/system-integration': () => L.hub(sg('Plug', Y), 1.5, A('crm'), A('invoice'), A('store'), th('data', 3)),
  '/solutions': () => L.hub(sg('Puzzle', Y), 1.5, th('docs'), th('data', 3), A('team'), th('clock')),
  '/startups-founders': () => L.path('line', sg('Lightbulb', Y), tl('PencilRuler'), ph('shop'), sg('Rocket', W)),
  '/technology/laravel': () => L.device('table', null, th('srv', 2), th('data', 3), sg('Workflow', Y)),
  '/technology/nextjs': () => L.device('web', null, sg('Zap', Y), A('seo'), th('srv', 2)),
  '/technology/nodejs': () => L.hub(th('srv', 3), 1.1, tl('Bell', Y), (u, v) => t.bubble(u, v, W, -8, 3), th('data', 2), tl('Activity')),
  '/technology/python-ai': () => L.device('code', null, th('chip', .88), th('data', 3), tl('Clock', Y)),
  '/technology/react-native': () => L.hub((u, v) => t.phone(t.PF.list, u - 38, v + 24) + t.phone(t.PF.user, u + 62, v - 10, W), 1.1, tl('Bell'), pin(), tl('Store', Y), sg('CodeXml', W)),
  '/technology/react': () => L.device('cards', null, tl('Puzzle', Y), tl('LayoutGrid'), A('dashboard')),
  '/technology': () => L.hub(th('srv', 3, DG), 1.1, sg('CodeXml', Y), th('data', 3), th('chip', .8), tl('Cloud')),
  '/terms-and-conditions': () => L.device('text', null, sg('Signature', Y), th('docs'), tl('Scale')),
  '/testimonials': () => L.device('chat', null, (u, v) => t.bubble(u, v, Y, -8, 1), A('team'), sg('Star', W)),
  '/trust-security': () => L.hub(th('lock'), 1.35, sg('Key', W), th('docs'), sq('code'), tl('ShieldCheck', Y)),
  '/where-we-work': () => L.map(tw(70, W), pin(W, 1), pin(Y, 1.3), th('clock', W), sg('Globe', Y)),
  '/work': () => L.device('cards', 'shop', sg('Star', Y), tl('Briefcase'), A('growth')),
  other: () => L.device('web', null, sg('Search', Y), tl('Map'), tl('Globe', Y)),
};
