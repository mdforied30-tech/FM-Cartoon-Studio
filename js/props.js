/* FM Cartoon Studio - props + themes */
(function (FM) {
  const { rr, ell, circ, poly, rnd, box, limb } = FM.d;
  const PI = Math.PI;
  // props: origin = bottom center, about 120 units tall
  const P = {};
  P.ball = (c) => { circ(c, 0, -34, 34, '#ef4444', 3); c.beginPath(); c.arc(0, -34, 34, -0.6, 0.6); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke(); c.beginPath(); c.arc(0, -34, 34, PI - 0.6, PI + 0.6); c.stroke(); };
  P.balloon = (c) => { ell(c, 0, -92, 32, 40, '#ec4899', 3); poly(c, [[-6, -52], [6, -52], [0, -44]], '#ec4899', 2); c.strokeStyle = '#555'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -44); c.quadraticCurveTo(10, -22, -2, 0); c.stroke(); ell(c, -10, -104, 7, 11, 'rgba(255,255,255,.5)', 0, 0.4); };
  P.flower = (c) => { c.strokeStyle = '#16a34a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); ell(c, 14, -30, 16, 7, '#22c55e', 2, -0.5); for (let i = 0; i < 6; i++) { const a = i * PI / 3; ell(c, Math.cos(a) * 17, -84 + Math.sin(a) * 17, 13, 9, '#f472b6', 2, a); } circ(c, 0, -84, 10, '#fde047', 2); };
  P.tree = (c) => { box(c, -12, -80, 24, 80, '#7c4a21', 5, 3); circ(c, 0, -120, 56, '#22c55e', 3); circ(c, -40, -92, 38, '#16a34a', 3); circ(c, 40, -92, 38, '#16a34a', 3); circ(c, 0, -120, 56, '#22c55e', 0); };
  P.chair = (c) => { box(c, -34, -70, 68, 14, '#a16207', 4, 3); box(c, -34, -150, 14, 82, '#a16207', 4, 3); box(c, -34, -150, 68, 14, '#a16207', 4, 3); box(c, -34, -56, 10, 56, '#7c4a21', 2, 3); box(c, 24, -56, 10, 56, '#7c4a21', 2, 3); };
  P.table = (c) => { box(c, -70, -80, 140, 16, '#b45309', 4, 3); box(c, -60, -64, 14, 64, '#7c4a21', 2, 3); box(c, 46, -64, 14, 64, '#7c4a21', 2, 3); circ(c, 0, -96, 16, '#ef4444', 2); };
  P.tv = (c) => { box(c, -60, -100, 120, 80, '#1f2937', 8, 3); box(c, -52, -92, 104, 64, '#60a5fa', 4, 0); box(c, -20, -20, 40, 10, '#374151', 3, 2); box(c, -34, -12, 68, 12, '#374151', 3, 2); };
  P.car = (c) => { box(c, -80, -56, 160, 36, '#ef4444', 10, 3); poly(c, [[-44, -56], [-26, -92], [32, -92], [54, -56]], '#dc2626', 3); poly(c, [[-34, -58], [-20, -86], [-2, -86], [-2, -58]], '#bae6fd', 2); poly(c, [[6, -58], [6, -86], [28, -86], [44, -58]], '#bae6fd', 2); circ(c, -46, -20, 18, '#1f2937', 3); circ(c, 46, -20, 18, '#1f2937', 3); circ(c, -46, -20, 7, '#d1d5db'); circ(c, 46, -20, 7, '#d1d5db'); };
  P.rickshaw = (c, t) => { const sp = (t || 0) * 6; poly(c, [[-70, -50], [-70, -100], [-20, -110], [-4, -50]], '#f59e0b', 3); poly(c, [[-76, -100], [-20, -150], [10, -100]], '#ef4444', 3); box(c, -64, -62, 60, 12, '#b45309', 3, 2); for (const x of [-48, 52]) { circ(c, x, -28, 28, 'rgba(0,0,0,0)', 0); c.strokeStyle = OUT(); c.lineWidth = 4; c.beginPath(); c.arc(x, -28, 28, 0, PI * 2); c.stroke(); for (let i = 0; i < 6; i++) { c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, -28); c.lineTo(x + Math.cos(sp + i * PI / 3) * 28, -28 + Math.sin(sp + i * PI / 3) * 28); c.stroke(); } } c.strokeStyle = OUT(); c.lineWidth = 4; c.beginPath(); c.moveTo(-4, -50); c.lineTo(52, -28); c.moveTo(52, -28); c.lineTo(42, -92); c.moveTo(30, -94); c.lineTo(60, -90); c.stroke(); };
  function OUT() { return FM.d.OUT; }
  P.boat = (c, t) => { const bob = Math.sin((t || 0) * 2) * 3; c.save(); c.translate(0, bob); poly(c, [[-90, -38], [90, -38], [60, -4], [-60, -4]], '#7c2d12', 3); c.strokeStyle = OUT(); c.lineWidth = 4; c.beginPath(); c.moveTo(0, -38); c.lineTo(0, -140); c.stroke(); poly(c, [[4, -136], [64, -50], [4, -50]], '#fff', 2); c.restore(); };
  P.bicycle = (c, t) => { const sp = (t || 0) * 7; for (const x of [-42, 42]) { c.strokeStyle = OUT(); c.lineWidth = 5; c.beginPath(); c.arc(x, -34, 32, 0, PI * 2); c.stroke(); c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x, -34); c.lineTo(x + Math.cos(sp + i * PI / 3) * 32, -34 + Math.sin(sp + i * PI / 3) * 32); c.stroke(); } } c.strokeStyle = '#3b82f6'; c.lineWidth = 6; c.beginPath(); c.moveTo(-42, -34); c.lineTo(-8, -80); c.lineTo(30, -80); c.lineTo(42, -34); c.moveTo(-8, -80); c.lineTo(0, -34); c.lineTo(-42, -34); c.stroke(); c.strokeStyle = OUT(); c.lineWidth = 5; c.beginPath(); c.moveTo(30, -80); c.lineTo(34, -100); c.lineTo(48, -100); c.moveTo(-14, -84); c.lineTo(-2, -84); c.stroke(); };
  P.cow = (c, t) => { const w = Math.sin((t || 0) * 2) * 0.1; box(c, -62, -100, 110, 56, '#fff', 20, 3); ell(c, -30, -84, 16, 12, '#1f1720', 0); ell(c, 20, -66, 14, 10, '#1f1720', 0); for (const x of [-50, -28, 22, 40]) box(c, x, -48, 12, 48, '#fff', 4, 3); box(c, 40, -128, 52, 46, '#fff', 16, 3); ell(c, 66, -96, 26, 14, '#fbcfe8', 2); circ(c, 62, -110, 4, '#111'); circ(c, 84, -108, 4, '#111'); circ(c, 58, -112, 0.1, '#000'); poly(c, [[44, -128], [40, -146], [54, -130]], '#fde68a', 2); poly(c, [[84, -128], [90, -146], [76, -130]], '#fde68a', 2); c.save(); c.translate(-62, -92); c.rotate(w); limb(c, 0, 0, -16, 40, 5, '#fff'); c.restore(); };
  P.hut = (c) => { box(c, -70, -80, 140, 80, '#d6b98c', 4, 3); poly(c, [[-92, -78], [0, -156], [92, -78]], '#c2a255', 3); box(c, -16, -52, 32, 52, '#6b4423', 4, 2); box(c, 38, -62, 22, 22, '#bae6fd', 2, 2); };
  P.mango = (c) => { ell(c, 0, -30, 26, 32, '#fbbf24', 3, 0.3); ell(c, 8, -38, 12, 16, '#f97316', 0, 0.3); poly(c, [[-2, -62], [4, -74], [14, -60]], '#16a34a', 2); };
  P.book = (c) => { box(c, -36, -70, 72, 70, '#2563eb', 5, 3); box(c, -30, -64, 62, 58, '#fff', 3, 2); c.strokeStyle = '#94a3b8'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-22, -52 + i * 12); c.lineTo(22, -52 + i * 12); c.stroke(); } };
  P.cake = (c, t) => { box(c, -52, -34, 104, 34, '#f9a8d4', 8, 3); box(c, -40, -64, 80, 34, '#fde68a', 8, 3); for (let i = 0; i < 3; i++) { box(c, -22 + i * 22, -88, 6, 24, '#60a5fa', 2, 2); poly(c, [[-19 + i * 22, -104 + Math.sin((t || 0) * 8 + i) * 2], [-25 + i * 22, -88], [-13 + i * 22, -88]], '#f97316', 1.5); } circ(c, -30, -64, 6, '#ef4444'); circ(c, 30, -64, 6, '#ef4444'); };
  P.gift = (c) => { box(c, -42, -64, 84, 64, '#8b5cf6', 6, 3); box(c, -8, -64, 16, 64, '#fde047', 0, 0); box(c, -46, -78, 92, 20, '#7c3aed', 6, 3); circ(c, -14, -90, 14, '#fde047', 2); circ(c, 14, -90, 14, '#fde047', 2); };
  P.lamp = (c) => { box(c, -4, -110, 8, 110, '#374151', 2, 0); box(c, -26, -8, 52, 10, '#374151', 4, 0); poly(c, [[-34, -100], [34, -100], [20, -140], [-20, -140]], '#fde68a', 3); };
  P.star = (c, t) => { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 50, a = -PI / 2 + i * PI / 5; pts.push([Math.cos(a) * r, -54 + Math.sin(a) * r]); } poly(c, pts, '#fde047', 3); };
  P.heart = (c) => { c.beginPath(); c.moveTo(0, -20); c.bezierCurveTo(-56, -70, -22, -110, 0, -80); c.bezierCurveTo(22, -110, 56, -70, 0, -20); FM.d.fs(c, '#ef4444', 3); };
  P.umbrella = (c) => { c.beginPath(); c.arc(0, -90, 56, PI, 0); c.closePath(); FM.d.fs(c, '#f43f5e', 3); c.strokeStyle = OUT(); c.lineWidth = 5; c.beginPath(); c.moveTo(0, -90); c.lineTo(0, -10); c.arc(-9, -10, 9, 0, PI); c.stroke(); };
  P.basket = (c) => { for (const [x, col] of [[-18, '#ef4444'], [8, '#fbbf24'], [-4, '#22c55e'], [22, '#f97316']]) circ(c, x, -50, 15, col, 2); poly(c, [[-44, -40], [44, -40], [34, 0], [-34, 0]], '#b45309', 3); c.strokeStyle = '#78350f'; c.lineWidth = 2; for (let i = -24; i <= 24; i += 12) { c.beginPath(); c.moveTo(i, -38); c.lineTo(i * 0.8, -2); c.stroke(); } };
  P.phone = (c) => { box(c, -24, -88, 48, 88, '#1f2937', 10, 3); box(c, -19, -80, 38, 66, '#38bdf8', 4, 0); circ(c, 0, -8, 3, '#9ca3af'); };
  P.bird = (c, t) => { const f = Math.sin((t || 0) * 12) * 18; ell(c, 0, -50, 22, 15, '#38bdf8', 3); circ(c, 20, -58, 11, '#38bdf8', 3); poly(c, [[30, -58], [42, -54], [30, -52]], '#f59e0b', 2); circ(c, 23, -61, 2.5, '#111'); c.save(); c.translate(-4, -54); c.rotate(-0.2); ell(c, 0, f - 10, 24, 8, '#0ea5e9', 2.5, -0.5); c.restore(); poly(c, [[-22, -50], [-40, -58], [-38, -44]], '#0284c7', 2); };
  P.cloud = (c) => { circ(c, -30, -60, 30, '#fff', 3); circ(c, 4, -78, 38, '#fff', 3); circ(c, 40, -58, 30, '#fff', 3); box(c, -52, -60, 114, 30, '#fff', 15, 0); circ(c, -30, -60, 28, '#fff', 0); circ(c, 40, -58, 28, '#fff', 0); circ(c, 4, -78, 36, '#fff', 0); };
  P.bus = (c) => { box(c, -96, -90, 192, 70, '#facc15', 12, 3); for (let i = 0; i < 4; i++) box(c, -84 + i * 42, -80, 32, 28, '#bae6fd', 4, 2); box(c, 60, -80, 28, 44, '#bae6fd', 4, 2); circ(c, -56, -18, 18, '#1f2937', 3); circ(c, 56, -18, 18, '#1f2937', 3); box(c, -96, -40, 192, 8, '#ef4444', 0, 0); };
  P.sun = (c, t) => { c.save(); c.translate(0, -60); c.rotate((t || 0) * 0.5); c.strokeStyle = '#fbbf24'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(Math.cos(a) * 44, Math.sin(a) * 44); c.lineTo(Math.cos(a) * 62, Math.sin(a) * 62); c.stroke(); } c.restore(); circ(c, 0, -60, 36, '#fde047', 3); };
  P.fish = (c, t) => { const w = Math.sin((t || 0) * 8) * 4; ell(c, 0, -30, 36, 20, '#fb923c', 3); poly(c, [[-32, -30], [-56, -46 + w], [-56, -14 - w]], '#f97316', 3); circ(c, 18, -34, 4, '#111'); };
  P.tree_palm = (c) => { c.strokeStyle = '#8b5a2b'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(16, -60, 4, -120); c.stroke(); for (let i = 0; i < 5; i++) { const a = -PI * 0.1 - i * 0.6; c.strokeStyle = '#16a34a'; c.lineWidth = 9; c.beginPath(); c.moveTo(4, -120); c.quadraticCurveTo(4 + Math.cos(a) * 40, -120 + Math.sin(a) * 36 - 10, 4 + Math.cos(a) * 70, -120 + Math.sin(a) * 20 + 30); c.stroke(); } };

  FM.PROPS = [
    ['ball', 'বল'], ['balloon', 'বেলুন'], ['flower', 'ফুল'], ['tree', 'গাছ'], ['tree_palm', 'নারকেল গাছ'], ['chair', 'চেয়ার'], ['table', 'টেবিল'],
    ['tv', 'টিভি'], ['car', 'গাড়ি'], ['bus', 'বাস'], ['rickshaw', 'রিকশা'], ['boat', 'নৌকা'], ['bicycle', 'সাইকেল'], ['cow', 'গরু'],
    ['hut', 'কুঁড়েঘর'], ['mango', 'আম'], ['book', 'বই'], ['cake', 'কেক'], ['gift', 'উপহার'], ['lamp', 'বাতি'], ['star', 'তারা'],
    ['heart', 'হার্ট'], ['umbrella', 'ছাতা'], ['basket', 'ফলের ঝুড়ি'], ['phone', 'ফোন'], ['bird', 'পাখি'], ['cloud', 'মেঘ'], ['sun', 'সূর্য'], ['fish', 'মাছ'],
  ].map(([id, name]) => ({ id, name }));
  FM.PROP_ANIMS = { none: 'স্থির', float: 'ভাসা', bounce: 'লাফানো', spin: 'ঘোরা', sway: 'দোলা' };

  FM.PROPFN = P;
  FM.drawProp = function (c, p, t) {
    t = t || 0;
    c.save(); c.translate(p.x, p.y);
    let s = p.s || 1, dy = 0, rot = 0;
    if (p.anim === 'float') dy = Math.sin(t * 2) * 12;
    else if (p.anim === 'bounce') dy = -Math.abs(Math.sin(t * 4)) * 60;
    else if (p.anim === 'spin') rot = t * 2;
    else if (p.anim === 'sway') rot = Math.sin(t * 2.5) * 0.15;
    c.translate(0, dy);
    if (rot) { c.translate(0, -50 * s); c.rotate(rot); c.translate(0, 50 * s); }
    c.scale(p.flip ? -s : s, s);
    ell(c, 0, 2 - dy / s, 40, 8, 'rgba(0,0,0,.15)', 0);
    if (FM.customs && FM.customs[p.pr]) FM.drawCustomProp(c, FM.customs[p.pr]); else (P[p.pr] || P.ball)(c, t);
    c.restore();
  };
  FM.propBox = (p) => { const s = p.s || 1; return { x: p.x - 70 * s, y: p.y - 150 * s, w: 140 * s, h: 156 * s }; };

  /* ---------------- Themes ---------------- */
  const THEMES = [
    ['day', 'দিন (স্বাভাবিক)', null, 'none'],
    ['sunrise', 'ভোর', 'rgba(255,170,90,.22)', 'sparkle'],
    ['sunset', 'সন্ধ্যা', 'rgba(255,100,60,.28)', 'none'],
    ['night', 'রাত', 'rgba(10,20,80,.55)', 'stars'],
    ['rain', 'বৃষ্টি', 'rgba(60,80,110,.35)', 'rain'],
    ['storm', 'ঝড়-বৃষ্টি', 'rgba(20,30,50,.5)', 'storm'],
    ['snow', 'তুষারপাত', 'rgba(200,225,255,.2)', 'snow'],
    ['fog', 'কুয়াশা', 'rgba(235,240,245,.45)', 'none'],
    ['autumn', 'শরৎ (পাতা ঝরা)', 'rgba(255,150,40,.18)', 'leaves'],
    ['spring', 'বসন্ত (ফুল)', 'rgba(255,170,210,.15)', 'petals'],
    ['summer', 'গরম দুপুর', 'rgba(255,220,80,.2)', 'none'],
    ['vintage', 'পুরনো (সেপিয়া)', 'rgba(150,100,40,.35)', 'grain'],
    ['bw', 'সাদা-কালো', 'gray', 'none'],
    ['neon', 'নিয়ন', 'rgba(120,0,255,.3)', 'sparkle'],
    ['horror', 'ভুতুড়ে', 'rgba(90,0,0,.4)', 'dark'],
    ['dream', 'স্বপ্নময়', 'rgba(255,190,255,.25)', 'sparkle'],
    ['party', 'উৎসব (কনফেটি)', null, 'confetti'],
    ['underwater', 'জলের নিচে', 'rgba(0,120,160,.3)', 'bubbles'],
    ['firefly', 'জোনাকি রাত', 'rgba(5,40,20,.5)', 'fireflies'],
    ['space', 'মহাকাশ রাত', 'rgba(20,0,60,.45)', 'stars'],
    ['cozy', 'আরামদায়ক', 'rgba(255,190,100,.25)', 'dark'],
    ['cold', 'শীতল', 'rgba(80,140,255,.22)', 'none'],
  ].map(([id, name, tint, fx]) => ({ id, name, tint, fx }));
  FM.THEMES = THEMES;

  FM.drawTheme = function (c, id, t) {
    const th = THEMES.find((x) => x.id === id);
    if (!th || id === 'day') return;
    const W = FM.W, H = FM.Hh;
    c.save();
    if (th.tint === 'gray') { c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
    else if (th.tint) { c.fillStyle = th.tint; c.fillRect(0, 0, W, H); }
    const fx = th.fx;
    if (fx === 'rain' || fx === 'storm') {
      c.strokeStyle = 'rgba(200,220,255,.6)'; c.lineWidth = 2; c.beginPath();
      const n = fx === 'storm' ? 220 : 130;
      for (let i = 0; i < n; i++) { const x = (rnd(i) * (W + 200) - t * 120 + 1000 * 0) % (W + 200); const y = (rnd(i + 99) * H + t * (fx === 'storm' ? 1100 : 800)) % H; c.moveTo(x, y); c.lineTo(x - 10, y + 28); }
      c.stroke();
      if (fx === 'storm' && Math.sin(t * 1.3) > 0.97) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, 0, W, H); }
    } else if (fx === 'snow') {
      c.fillStyle = 'rgba(255,255,255,.9)';
      for (let i = 0; i < 110; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 24 + W) % W, y = (rnd(i + 50) * H + t * (50 + rnd(i + 9) * 60)) % H; c.beginPath(); c.arc(x, y, 2 + rnd(i + 7) * 4, 0, PI * 2); c.fill(); }
    } else if (fx === 'stars') {
      for (let i = 0; i < 60; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); c.fillStyle = 'rgba(255,255,255,' + (0.3 + tw * 0.7) + ')'; c.fillRect(rnd(i + 200) * W, rnd(i + 300) * H * 0.55, 2.5, 2.5); }
    } else if (fx === 'leaves' || fx === 'petals') {
      for (let i = 0; i < 28; i++) { const x = (rnd(i) * W + Math.sin(t * 1.5 + i) * 40 + t * 20 + W) % W, y = (rnd(i + 50) * H + t * (60 + rnd(i + 9) * 50)) % H; c.save(); c.translate(x, y); c.rotate(t * 2 + i); c.fillStyle = fx === 'leaves' ? ['#f97316', '#dc2626', '#eab308'][i % 3] : ['#f9a8d4', '#fbcfe8', '#fff'][i % 3]; c.beginPath(); c.ellipse(0, 0, 9, 5, 0, 0, PI * 2); c.fill(); c.restore(); }
    } else if (fx === 'sparkle') {
      for (let i = 0; i < 26; i++) { const x = rnd(i) * W, y = rnd(i + 40) * H, a = Math.max(0, Math.sin(t * 3 + i * 2)); c.fillStyle = 'rgba(255,255,255,' + a * 0.9 + ')'; const r = 3 + a * 5; c.beginPath(); c.moveTo(x, y - r * 2); c.lineTo(x + r * 0.5, y - r * 0.5); c.lineTo(x + r * 2, y); c.lineTo(x + r * 0.5, y + r * 0.5); c.lineTo(x, y + r * 2); c.lineTo(x - r * 0.5, y + r * 0.5); c.lineTo(x - r * 2, y); c.lineTo(x - r * 0.5, y - r * 0.5); c.closePath(); c.fill(); }
    } else if (fx === 'confetti') {
      const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
      for (let i = 0; i < 70; i++) { const x = (rnd(i) * W + Math.sin(t * 2 + i) * 20 + W) % W, y = (rnd(i + 50) * H + t * (90 + rnd(i + 9) * 80)) % H; c.save(); c.translate(x, y); c.rotate(t * 4 + i); c.fillStyle = cols[i % 6]; c.fillRect(-5, -3, 10, 6); c.restore(); }
    } else if (fx === 'bubbles') {
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2;
      for (let i = 0; i < 24; i++) { const y = H - ((t * (30 + rnd(i) * 50) + rnd(i + 2) * H) % (H + 40)); c.beginPath(); c.arc(40 + rnd(i + 7) * (W - 80) + Math.sin(t + i) * 10, y, 4 + rnd(i) * 9, 0, PI * 2); c.stroke(); }
    } else if (fx === 'fireflies') {
      for (let i = 0; i < 30; i++) { const x = rnd(i) * W + Math.sin(t * 0.8 + i) * 40, y = 250 + rnd(i + 20) * 420 + Math.cos(t * 0.7 + i) * 30, a = 0.5 + 0.5 * Math.sin(t * 3 + i); const g = c.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, 'rgba(253,240,100,' + a + ')'); g.addColorStop(1, 'rgba(253,240,100,0)'); c.fillStyle = g; c.fillRect(x - 16, y - 16, 32, 32); }
    } else if (FM.extraFx && FM.extraFx(c, fx, t)) {
      /* history effects */
    } else if (fx === 'dark' || fx === 'grain') {
      const g = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + (fx === 'dark' ? 0.6 : 0.35) + ')'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      if (fx === 'grain') { c.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 90; i++) c.fillRect(rnd(i + Math.floor(t * 12)) * W, rnd(i + 77 + Math.floor(t * 12)) * H, 2, 2); }
    }
    c.restore();
  };
})(window.FM);
