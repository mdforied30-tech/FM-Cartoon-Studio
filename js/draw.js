/* FM Cartoon Studio - drawing helpers + characters (সব code দিয়ে আঁকা, কোনো copyright image নেই) */
window.FM = window.FM || {};
(function (FM) {
  const OUT = '#2b2430';
  const PI = Math.PI;

  function rr(c, x, y, w, h, r) {
    r = Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function fs(c, fill, lw) {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (lw !== 0) { c.lineWidth = lw || 3; c.strokeStyle = OUT; c.lineJoin = 'round'; c.stroke(); }
  }
  function ell(c, x, y, rx, ry, fill, lw, rot) {
    c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, PI * 2); fs(c, fill, lw);
  }
  function circ(c, x, y, r, fill, lw) { ell(c, x, y, r, r, fill, lw === undefined ? 0 : lw); }
  function box(c, x, y, w, h, fill, r, lw) { rr(c, x, y, w, h, r || 0); fs(c, fill, lw === undefined ? 0 : lw); }
  function poly(c, pts, fill, lw) {
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
    c.closePath(); fs(c, fill, lw === undefined ? 3 : lw);
  }
  function limb(c, x1, y1, x2, y2, w, col) {
    c.lineCap = 'round';
    c.strokeStyle = OUT; c.lineWidth = w + 6;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.strokeStyle = col; c.lineWidth = w; c.stroke();
  }
  function rnd(i) { const v = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return v - Math.floor(v); }
  FM.d = { rr, fs, ell, circ, box, poly, limb, rnd, OUT };

  /* ---------------- Characters ---------------- */
  const H = (o) => Object.assign({ kind: 'human', skin: '#f1c27d', shirt: '#3b82f6', pants: '#1f2937', hair: 'short', hc: '#2b1b12', cat: 'মানুষ' }, o);
  const AN = (o) => Object.assign({ kind: 'animal', cat: 'প্রাণী', brow: '#2b1b12' }, o);

  FM.CHARS = [
    H({ id: 'boy', name: 'রহিম (ছেলে)', shirt: '#3b82f6', pants: '#1f2937' }),
    H({ id: 'girl', name: 'রিয়া (মেয়ে)', skin: '#e8b98a', shirt: '#ec4899', dress: true, hair: 'pigtails', hc: '#1b1210' }),
    H({ id: 'dad', name: 'বাবা', skin: '#d9a066', shirt: '#0f766e', pants: '#374151', extra: ['mustache'], hc: '#1d1d1d' }),
    H({ id: 'mom', name: 'মা', skin: '#e0ac80', shirt: '#db2777', dress: true, hair: 'bun', hc: '#151010' }),
    H({ id: 'grandpa', name: 'দাদু', skin: '#d9a066', shirt: '#e5e7eb', pants: '#6b7280', hair: 'bald', hc: '#e5e7eb', hat: 'topi', extra: ['beard', 'glasses'], brow: '#9ca3af' }),
    H({ id: 'grandma', name: 'দাদি', skin: '#e0ac80', shirt: '#8b5cf6', dress: true, hair: 'bun', hc: '#d1d5db', extra: ['glasses'], brow: '#9ca3af' }),
    H({ id: 'baby', name: 'খোকা (শিশু)', sc: 0.62, skin: '#f6cfa0', shirt: '#fde047', pants: '#60a5fa', hair: 'tuft', eyes: 'big' }),
    H({ id: 'teacher', name: 'স্যার (শিক্ষক)', skin: '#d9a066', shirt: '#6366f1', pants: '#312e81', extra: ['glasses', 'tie'], hc: '#222' }),
    H({ id: 'doctor', name: 'ডাক্তার', skin: '#e8b98a', shirt: '#f8fafc', pants: '#94a3b8', extra: ['stethoscope'], hc: '#3b2a1a' }),
    H({ id: 'police', name: 'পুলিশ', skin: '#d9a066', shirt: '#1e3a8a', pants: '#1e3a8a', hat: 'police', extra: ['mustache', 'badge'] }),
    H({ id: 'farmer', name: 'কৃষক', skin: '#c98d56', shirt: '#a16207', pants: '#78350f', hat: 'straw', hair: 'short', hc: '#222' }),
    H({ id: 'shopkeeper', name: 'দোকানদার', skin: '#d9a066', shirt: '#16a34a', pants: '#14532d', hat: 'topi', extra: ['mustache'] }),
    H({ id: 'chef', name: 'বাবুর্চি', skin: '#e8b98a', shirt: '#ffffff', pants: '#475569', hat: 'chef', extra: ['mustache'] }),
    H({ id: 'student', name: 'ছাত্রী', skin: '#e8b98a', shirt: '#ffffff', pants: '#1e40af', dress: true, hair: 'long', hc: '#111' }),

    AN({ id: 'cat', name: 'বিড়াল', fur: '#f59e0b', belly: '#fde68a', ears: 'cat', muzzle: '#fde68a', whisk: true }),
    AN({ id: 'dog', name: 'কুকুর', fur: '#b7791f', belly: '#fde68a', ears: 'dog', earc: '#78350f', muzzle: '#fde68a' }),
    AN({ id: 'rabbit', name: 'খরগোশ', fur: '#f3f4f6', belly: '#ffffff', ears: 'rabbit', muzzle: '#ffffff' }),
    AN({ id: 'bear', name: 'ভালুক', fur: '#92400e', belly: '#d6a46a', ears: 'round', muzzle: '#d6a46a' }),
    AN({ id: 'panda', name: 'পান্ডা', fur: '#ffffff', belly: '#ffffff', ears: 'round', earc: '#1f1720', limbc: '#1f1720', patches: true, muzzle: '#ffffff' }),
    AN({ id: 'lion', name: 'সিংহ', fur: '#fbbf24', belly: '#fde68a', ears: 'round', mane: '#b45309', muzzle: '#fde68a' }),
    AN({ id: 'monkey', name: 'বানর', fur: '#92400e', belly: '#fcd9a8', ears: 'monkey', facec: '#fcd9a8', muzzle: '#fcd9a8' }),
    AN({ id: 'tiger', name: 'বাঘ (রয়েল বেঙ্গল)', fur: '#f97316', belly: '#fff7ed', ears: 'round', stripes: true, muzzle: '#fff7ed', whisk: true }),
    AN({ id: 'elephant', name: 'হাতি', fur: '#9ca3af', belly: '#d1d5db', ears: 'elephant', trunk: true }),
    AN({ id: 'cow', name: 'গরু', fur: '#ffffff', belly: '#fbcfe8', ears: 'cow', spots: true, muzzle: '#fbcfe8' }),

    { id: 'robot', name: 'রোবট', kind: 'robot', cat: 'অন্যান্য', col: '#cbd5e1', shirt: '#94a3b8' },
    { id: 'alien', name: 'এলিয়েন', kind: 'alien', cat: 'অন্যান্য', col: '#86efac', shirt: '#7c3aed' },
    { id: 'monster', name: 'মনস্টার', kind: 'monster', cat: 'অন্যান্য', col: '#a78bfa', shirt: '#a78bfa' },
    { id: 'ghost', name: 'ভূত (মজার)', kind: 'ghost', cat: 'অন্যান্য', col: '#f8fafc' },
  ];
  FM.charById = (id) => FM.CHARS.find((x) => x.id === id) || FM.CHARS[0];

  FM.ACTIONS = { idle: 'দাঁড়িয়ে', walk: 'হাঁটা', run: 'দৌড়', jump: 'লাফ', wave: 'হাত নাড়া', dance: 'নাচ', clap: 'হাততালি', talk: 'কথা বলা' };
  FM.EXPS = { happy: 'খুশি', neutral: 'স্বাভাবিক', sad: 'দুঃখী', angry: 'রাগী', surprised: 'অবাক', laugh: 'হাসি' };

  function pose(act, t) {
    const P = { bob: 0, jump: 0, sway: 0, la: 0.28, ra: 0.28, ll: 0, lr: 0, liftL: 0, liftR: 0, lean: 0 };
    let ph;
    switch (act) {
      case 'walk': ph = t * 7; P.ll = Math.sin(ph) * 0.5; P.lr = -P.ll; P.sway = Math.sin(ph) * 0.025; P.la = 0.3 + P.ll * 0.5; P.ra = 0.3 - P.ll * 0.5;
        P.liftL = Math.max(0, Math.sin(ph)) * 12; P.liftR = Math.max(0, -Math.sin(ph)) * 12; P.bob = -Math.abs(Math.sin(ph)) * 5; break;
      case 'run': ph = t * 12; P.ll = Math.sin(ph) * 0.8; P.lr = -P.ll; P.sway = Math.sin(ph) * 0.04; P.la = 0.5 + P.ll * 0.7; P.ra = 0.5 - P.ll * 0.7;
        P.liftL = Math.max(0, Math.sin(ph)) * 22; P.liftR = Math.max(0, -Math.sin(ph)) * 22; P.bob = -Math.abs(Math.sin(ph)) * 10; P.lean = 0.12; break;
      case 'jump': P.jump = -Math.abs(Math.sin(t * 4)) * 80; P.la = 2.5; P.ra = 2.5; P.ll = 0.25; P.lr = -0.25; break;
      case 'wave': P.bob = Math.sin(t * 2.2) * 2; P.ra = 2.5 + Math.sin(t * 11) * 0.4; P.la = 0.3; break;
      case 'dance': P.sway = Math.sin(t * 5) * 0.12; P.bob = -Math.abs(Math.sin(t * 5)) * 12; P.la = 2.1 + Math.sin(t * 5) * 0.6; P.ra = 2.1 - Math.sin(t * 5) * 0.6;
        P.ll = Math.sin(t * 5) * 0.2; P.lr = -P.ll; break;
      case 'clap': P.bob = Math.sin(t * 2.2) * 2; P.la = -0.8 + Math.sin(t * 12) * 0.22; P.ra = P.la; break;
      case 'talk': P.bob = Math.sin(t * 2.2) * 2; { const g = Math.max(0, Math.sin(t * 3)); P.ra = 0.5 + g * g * (3 - 2 * g) * 1.2; } P.la = 0.3 + Math.max(0, Math.sin(t * 1.7 + 1)) * 0.35; break;
      default: P.bob = Math.sin(t * 2.2) * 2; P.sway = Math.sin(t * 0.7) * 0.012; P.la = 0.28 + Math.sin(t * 2.2) * 0.05; P.ra = 0.28 - Math.sin(t * 2.2) * 0.05;
    }
    return P;
  }

  /* ----- face pieces ----- */
  function eyes(c, ch, P) {
    const ey = ch.eyeY || -170, ex = ch.eyeX || 17, bl = P.blink;
    const st = ch.eyes || 'round';
    if (ch.patches) for (const sg of [-1, 1]) ell(c, sg * ex, ey + 2, 14, 18, '#1f1720', 0, sg * 0.35);
    if (st === 'robot') {
      for (const sg of [-1, 1]) { box(c, sg * 20 - 11, ey - 9 + bl * 7, 22, 18 - bl * 14, '#22d3ee', 4, 2.5); }
      return;
    }
    if (st === 'alien') {
      for (const sg of [-1, 1]) { ell(c, sg * 22, ey + 4, 13, 20 * (1 - bl * 0.85), '#111827', 2.5, sg * 0.35); if (!bl) ell(c, sg * 22 - 3, ey - 3, 3.5, 5, '#fff', 0); }
      return;
    }
    if (st === 'cyclops') {
      ell(c, 0, ey + 2, 20, 21 * (1 - bl * 0.9), '#fff', 3);
      if (bl < 0.6) { const look = Math.sin(P.t * 0.8) * 4; ell(c, look, ey + 3, 10, 11, '#1f2937', 0); ell(c, look - 3, ey - 1, 3.5, 3.5, '#fff', 0); }
      return;
    }
    const big = st === 'big';
    const rx = big ? 11 : 9, ry = (big ? 13 : 11) * (1 - bl * 0.9);
    const small = ch.kind === 'animal' && ch.trunk;
    for (const sg of [-1, 1]) {
      if (small) { circ(c, sg * 22, ey, 4.5 * (1 - bl * 0.8), '#1f1720'); continue; }
      ell(c, sg * ex, ey, rx, ry, '#fff', 2.5);
      if (bl < 0.6) {
        const look = Math.sin(P.t * 0.7) * 2;
        ell(c, sg * ex + look, ey + 1, rx * 0.52, ry * 0.58, ch.eye || '#1f1720', 0);
        ell(c, sg * ex + look - 1.8, ey - 2.5, 2.6, 2.6, '#fff', 0);
        ell(c, sg * ex + look + 2, ey + 2.5, 1.2, 1.2, 'rgba(255,255,255,.8)', 0);
      }
    }
  }
  function brows(c, ch, P) {
    const e = P.exp;
    if (ch.kind !== 'human' && (e === 'happy' || e === 'neutral' || e === 'laugh')) return;
    if (ch.eyes === 'robot' || ch.eyes === 'alien' || ch.eyes === 'cyclops') return;
    const y = (ch.eyeY || -170) - 20, x = ch.eyeX || 17;
    c.lineWidth = 4; c.strokeStyle = ch.brow || '#2b1b12'; c.lineCap = 'round';
    for (const sg of [-1, 1]) {
      c.beginPath();
      if (e === 'angry') { c.moveTo(sg * (x - 10), y + 7); c.lineTo(sg * (x + 10), y - 3); }
      else if (e === 'sad') { c.moveTo(sg * (x - 10), y - 4); c.lineTo(sg * (x + 10), y + 4); }
      else if (e === 'surprised') { c.moveTo(sg * (x - 9), y - 6); c.quadraticCurveTo(sg * x, y - 13, sg * (x + 9), y - 6); }
      else { c.moveTo(sg * (x - 9), y + 1); c.quadraticCurveTo(sg * x, y - 5, sg * (x + 9), y + 1); }
      c.stroke();
    }
  }
  function mouth(c, ch, P) {
    if (ch.trunk) return;
    const y = ch.mouthY || (ch.muzzle ? -139 : -143), m = P.mouth, e = P.exp;
    if (ch.kind === 'robot') {
      box(c, -16, y - 4, 32, 14 + m * 8, '#1e293b', 4, 2);
      c.strokeStyle = '#64748b'; c.lineWidth = 2;
      for (let i = -10; i <= 10; i += 7) { c.beginPath(); c.moveTo(i, y - 3); c.lineTo(i, y + 9 + m * 8); c.stroke(); }
      return;
    }
    if (m > 0.06) {
      ell(c, 0, y + 2, 9.5, 3 + m * 13, '#7a1b2a', 2.5);
      if (m > 0.3) ell(c, 0, y + 2 + m * 6, 6, 3 + m * 3, '#f87171', 0);
      return;
    }
    c.lineWidth = 3; c.strokeStyle = OUT; c.lineCap = 'round'; c.beginPath();
    if (e === 'sad') c.arc(0, y + 12, 11, PI * 1.15, PI * 1.85);
    else if (e === 'angry' || e === 'neutral') { c.moveTo(-9, y + 4); c.lineTo(9, y + (e === 'angry' ? 2 : 4)); }
    else if (e === 'surprised') { ell(c, 0, y + 3, 6, 8, '#7a1b2a', 2.5); return; }
    else if (e === 'laugh') { c.arc(0, y - 2, 15, 0.05 * PI, 0.95 * PI); c.closePath(); c.fillStyle = '#7a1b2a'; c.fill(); c.stroke(); return; }
    else c.arc(0, y - 3, 12, 0.15 * PI, 0.85 * PI);
    c.stroke();
    if (ch.kind === 'monster' && e !== 'sad') { poly(c, [[-8, y + 4], [-4, y + 4], [-6, y + 11]], '#fff', 1.5); poly(c, [[4, y + 4], [8, y + 4], [6, y + 11]], '#fff', 1.5); }
  }

  function hairBack(c, ch) {
    if (ch.hair === 'long') box(c, -50, -208, 100, 120, ch.hc, 34, 3);
  }
  function hairFront(c, ch) {
    const hc = ch.hc, s = ch.hair;
    if (s === 'bald' || !s) {
      if (s === 'bald') { ell(c, -45, -160, 7, 14, hc, 2.5); ell(c, 45, -160, 7, 14, hc, 2.5); }
      return;
    }
    if (s === 'tuft') { c.strokeStyle = OUT; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -207); c.quadraticCurveTo(14, -226, 2, -231); c.stroke(); c.strokeStyle = hc; c.lineWidth = 4; c.stroke(); return; }
    if (s === 'bun') circ(c, 0, -217, 17, hc, 3);
    if (s === 'pigtails') { circ(c, -56, -152, 15, hc, 3); circ(c, 56, -152, 15, hc, 3); circ(c, -49, -170, 5, '#f43f5e'); circ(c, 49, -170, 5, '#f43f5e'); }
    c.beginPath();
    c.moveTo(-46, -168); c.arc(0, -168, 46, PI, 0);
    c.quadraticCurveTo(30, -192, 6, -184); c.quadraticCurveTo(-24, -190, -46, -168);
    c.closePath(); fs(c, hc, 3);
  }
  function hat(c, ch) {
    if (FM.extraHat) FM.extraHat(c, ch);
    const h = ch.hat;
    if (h === 'topi') { box(c, -33, -214, 66, 30, '#f8fafc', 12, 3); c.strokeStyle = '#94a3b8'; c.lineWidth = 2; for (let i = -20; i <= 20; i += 10) { c.beginPath(); c.moveTo(i, -210); c.lineTo(i, -188); c.stroke(); } }
    if (h === 'police') { box(c, -40, -222, 80, 34, '#1e3a8a', 8, 3); ell(c, 0, -190, 50, 8, '#111827', 3); circ(c, 0, -206, 7, '#fbbf24', 2); }
    if (h === 'straw') { ell(c, 0, -196, 74, 13, '#facc15', 3); c.beginPath(); c.arc(0, -198, 36, PI, 0); fs(c, '#fde047', 3); box(c, -36, -206, 72, 8, '#b45309', 2, 0); }
    if (h === 'chef') { box(c, -34, -208, 68, 20, '#fff', 4, 3); circ(c, -20, -236, 22, '#fff', 3); circ(c, 20, -236, 22, '#fff', 3); circ(c, 0, -246, 24, '#fff', 3); box(c, -34, -212, 68, 24, '#fff', 4, 3); }
  }
  function faceExtras(c, ch) {
    if (FM.faceMore) FM.faceMore(c, ch);
    const ex = ch.extra || [];
    if (ex.includes('beard')) { c.beginPath(); c.arc(0, -140, 38, 0, PI); c.closePath(); fs(c, ch.hc, 3); }
    if (ex.includes('mustache')) { c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(-14, -160, -26, -148); c.quadraticCurveTo(-12, -144, 0, -150); c.quadraticCurveTo(12, -144, 26, -148); c.quadraticCurveTo(14, -160, 0, -150); fs(c, '#2b1b12', 2); }
  }
  function glasses(c) {
    c.strokeStyle = '#1f2937'; c.lineWidth = 3.5;
    c.beginPath(); c.arc(-18, -170, 14, 0, PI * 2); c.stroke(); c.beginPath(); c.arc(18, -170, 14, 0, PI * 2); c.stroke();
    c.beginPath(); c.moveTo(-4, -172); c.lineTo(4, -172); c.stroke();
  }

  function animalEarsBack(c, ch) {
    const e = ch.ears, f = ch.fur, ec = ch.earc || f;
    if (ch.mane) circ(c, 0, -165, 66, ch.mane, 3);
    if (e === 'cat') for (const s of [-1, 1]) { poly(c, [[s * 14, -198], [s * 42, -222], [s * 44, -180]], f, 3); poly(c, [[s * 22, -194], [s * 38, -212], [s * 38, -186]], '#fbcfe8', 0); }
    if (e === 'dog') for (const s of [-1, 1]) ell(c, s * 46, -166, 14, 32, ec, 3, s * 0.2);
    if (e === 'rabbit') for (const s of [-1, 1]) { ell(c, s * 20, -235, 12, 42, f, 3, s * 0.08); ell(c, s * 20, -232, 6, 30, '#fbcfe8', 0, s * 0.08); }
    if (e === 'round') for (const s of [-1, 1]) { circ(c, s * 34, -203, 16, ec, 3); circ(c, s * 34, -203, 8, ch.stripes ? '#fff7ed' : '#e8b98a', 0); }
    if (e === 'monkey') for (const s of [-1, 1]) { circ(c, s * 49, -166, 16, f, 3); circ(c, s * 49, -166, 9, ch.facec, 0); }
    if (e === 'elephant') for (const s of [-1, 1]) { ell(c, s * 58, -166, 28, 38, f, 3, s * 0.15); ell(c, s * 58, -164, 17, 26, '#fbcfe8', 0, s * 0.15); }
    if (e === 'cow') {
      for (const s of [-1, 1]) { poly(c, [[s * 26, -204], [s * 20, -228], [s * 36, -208]], '#fde68a', 3); ell(c, s * 54, -176, 20, 10, '#ffffff', 3, s * -0.35); }
    }
  }
  function animalFace(c, ch, P) {
    if (ch.facec) { ell(c, 0, -160, 34, 30, ch.facec, 0); ell(c, -14, -172, 18, 16, ch.facec, 0); ell(c, 14, -172, 18, 16, ch.facec, 0); }
    if (ch.stripes) {
      c.strokeStyle = '#1f1720'; c.lineWidth = 5; c.lineCap = 'round';
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(s * 44, -176 + i * 11); c.lineTo(s * 33, -174 + i * 11); c.stroke(); }
      c.beginPath(); c.moveTo(0, -207); c.lineTo(0, -192); c.moveTo(-10, -206); c.lineTo(-8, -194); c.moveTo(10, -206); c.lineTo(8, -194); c.stroke();
    }
    if (ch.spots) { ell(c, -26, -190, 13, 10, '#1f1720', 0, 0.3); ell(c, 30, -156, 10, 8, '#1f1720', 0); }
    if (ch.muzzle) {
      ell(c, 0, -146, 24, 17, ch.muzzle, 2.5);
      ell(c, 0, -153, 6, 4.5, '#2b1b12', 0);
    }
    if (ch.whisk) {
      c.strokeStyle = OUT; c.lineWidth = 1.8;
      for (const s of [-1, 1]) for (const d of [-6, 0, 6]) { c.beginPath(); c.moveTo(s * 24, -146 + d * 0.5); c.lineTo(s * 52, -146 + d * 2); c.stroke(); }
    }
    if (ch.ears === 'dog') ell(c, -26, -184, 11, 9, ch.earc, 0, 0.4);
  }
  function trunk(c, ch, P) {
    const lift = P.mouth * 22 + Math.sin(P.t * 1.6) * 3;
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const pass of [0, 1]) {
      c.strokeStyle = pass ? ch.fur : OUT; c.lineWidth = pass ? 24 : 31;
      c.beginPath(); c.moveTo(0, -158); c.bezierCurveTo(2, -128, 18, -100 - lift * 0.3, 16 + lift * 0.4, -86 - lift); c.stroke();
    }
    c.strokeStyle = '#6b7280'; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-8 + i * 0, -140 + i * 12); c.lineTo(8, -138 + i * 12); c.stroke(); }
  }

  /* ---------- main draw ---------- */
  FM.drawChar = function (c, ch, p) {
    if (typeof ch === 'string') ch = FM.charById(ch);
    if (ch.kind === 'custom') return FM.drawCustomChar(c, ch, p);
    const t = p.t || 0, act = p.act || 'idle';
    const P = pose(act, t);
    P.t = t; P.exp = p.exp || 'happy'; P.mouth = p.mouth || 0;
    const bp = (t * 0.37 + (p.seed || 0) * 1.7) % 3.4; P.blink = bp > 3.25 ? Math.sin((bp - 3.25) / 0.15 * PI) : 0;
    const sc = (p.s || 1) * (ch.sc || 1);
    c.save(); c.translate(p.x, p.y); c.scale(p.flip ? -sc : sc, sc);
    { const sh = Math.max(0.45, 1 + P.jump / 160), r = 54 * sh;
      c.save(); c.translate(0, 3); c.scale(1, 0.22);
      const g = c.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
      g.addColorStop(0, 'rgba(0,0,0,' + (0.30 * sh).toFixed(3) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, PI * 2); c.fill(); c.restore(); }
    c.translate(0, P.bob + P.jump);
    c.rotate(P.sway + P.lean);
    { /* breathing + squash & stretch (pivot at feet) */
      const br = Math.sin(t * 2.2 + (p.seed || 0)) * 0.014;
      let sx = 1 - br * 0.5, sy = 1 + br;
      if (act === 'jump') { const v = Math.cos(t * 4) * Math.sign(Math.sin(t * 4) || 1); const st = Math.max(-1, Math.min(1, -v)) * 0.08; sy += st; sx -= st * 0.6; }
      else if (act === 'walk' || act === 'run') { const q = Math.abs(Math.sin(t * (act === 'run' ? 12 : 7))); sy += (0.5 - q) * 0.03; sx -= (0.5 - q) * 0.02; }
      c.translate(0, 60); c.scale(sx, sy); c.translate(0, -60);
    }

    const k = ch.kind;
    if (k === 'ghost') { drawGhost(c, ch, P, t); c.restore(); return; }

    const skin = ch.skin || ch.fur || ch.col;
    const dress = ch.dress;
    const legCol = k === 'human' ? (dress ? skin : ch.pants) : (ch.limbc || ch.legs || ch.fur || ch.col);
    const armCol = k === 'human' ? ch.shirt : (ch.limbc || ch.fur || ch.col);
    const handCol = k === 'human' ? skin : (k === 'robot' ? '#64748b' : (ch.limbc || ch.fur || ch.col));
    const shoe = k === 'human' ? (ch.shoe || '#3f2d23') : (k === 'robot' ? '#475569' : (ch.limbc || skin));

    /* back layer */
    if (k === 'human') { if (FM.capeBack) FM.capeBack(c, ch, t); hairBack(c, ch); }
    if (k === 'animal') animalEarsBack(c, ch);
    if (k === 'animal') { const sw = Math.sin(t * 3) * 10; c.strokeStyle = OUT; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, -70); c.quadraticCurveTo(70, -80 + sw, 64, -112); c.stroke(); c.strokeStyle = ch.limbc && ch.id === 'panda' ? '#1f1720' : ch.fur; c.lineWidth = 10; c.stroke(); }

    /* legs */
    for (const sg of [-1, 1]) {
      const ang = sg < 0 ? P.ll : P.lr, lift = sg < 0 ? P.liftL : P.liftR;
      const hx = sg * 17, hy = -58, ex = hx + Math.sin(ang) * 52, ey = hy + Math.cos(ang) * 52 - lift;
      if (k === 'monster') { limb(c, hx, hy, ex, ey, 22, ch.col); ell(c, ex, ey + 2, 18, 9, ch.col, 3); }
      else { limb(c, hx, hy, ex, ey, 17, legCol); ell(c, ex + sg * 4, ey + 3, 16, 9, shoe, 3); }
    }

    /* body */
    if (k === 'human') {
      if (FM.bodyStyle && FM.bodyStyle(c, ch)) { /* long robe / armor / coat */ } else if (dress) poly(c, [[-33, -125], [33, -125], [48, -52], [-48, -52]], ch.shirt, 3); else box(c, -36, -126, 72, 76, ch.shirt, 20, 3);
      const ex = ch.extra || [];
      if (ex.includes('tie')) poly(c, [[-6, -122], [6, -122], [9, -84], [0, -74], [-9, -84]], '#ef4444', 2);
      if (ex.includes('stethoscope')) { c.strokeStyle = '#334155'; c.lineWidth = 4; c.beginPath(); c.arc(0, -118, 22, 0.1 * PI, 0.9 * PI); c.stroke(); circ(c, 14, -86, 6, '#94a3b8', 2); }
      if (ex.includes('badge')) { poly(c, [[16, -104], [26, -104], [26, -92], [21, -86], [16, -92]], '#fbbf24', 2); }
      if (FM.torsoMore) FM.torsoMore(c, ch);
      if (!ex.length && !dress && !ch.long && !ch.armor && !ch.coat) { circ(c, 0, -104, 3.5, 'rgba(0,0,0,.25)'); circ(c, 0, -88, 3.5, 'rgba(0,0,0,.25)'); }
      if (ch.id === 'student') poly(c, [[-33, -125], [33, -125], [33, -100], [-33, -100]], '#ffffff', 0);
      if (ch.id === 'student' || ch.id === 'mom') box(c, -33, -100, 66, 6, ch.id === 'mom' ? '#fbbf24' : '#e11d48', 0);
    } else if (k === 'animal') {
      box(c, -36, -126, 72, 76, ch.limbc && ch.id === 'panda' ? '#ffffff' : ch.fur, 24, 3);
      ell(c, 0, -90, 22, 30, ch.belly, 0);
      if (ch.stripes) { c.strokeStyle = '#1f1720'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-36, -112 + i * 18); c.lineTo(-24, -108 + i * 18); c.moveTo(36, -112 + i * 18); c.lineTo(24, -108 + i * 18); c.stroke(); } }
      if (ch.spots) { ell(c, -22, -108, 10, 8, '#1f1720', 0); ell(c, 24, -76, 9, 7, '#1f1720', 0); }
    } else if (k === 'robot') {
      box(c, -38, -128, 76, 76, ch.col, 10, 3); box(c, -22, -108, 44, 34, '#1e293b', 6, 2);
      circ(c, -10, -96, 5, Math.sin(t * 4) > 0 ? '#22d3ee' : '#0e7490'); circ(c, 8, -96, 5, '#f43f5e'); box(c, -14, -84, 28, 5, '#64748b', 2);
    } else if (k === 'alien') {
      box(c, -32, -126, 64, 72, ch.shirt, 20, 3); poly(c, [[-12, -126], [12, -126], [0, -104]], '#c4b5fd', 2);
    } else if (k === 'monster') {
      ell(c, 0, -90, 44, 46, ch.col, 3); ell(c, 0, -82, 28, 32, '#ddd6fe', 0);
      for (const sp of [[-26, -108], [24, -70], [-18, -62]]) circ(c, sp[0], sp[1], 6, '#7c3aed');
    }

    let hand = null;
    /* arms */
    for (const sg of [-1, 1]) {
      const ang = sg < 0 ? P.la : P.ra, sx = sg * 38, sy = -112, L = 50;
      const ex = sx + sg * Math.sin(ang) * L, ey = sy + Math.cos(ang) * L;
      limb(c, sx, sy, ex, ey, k === 'monster' ? 20 : 15, armCol);
      circ(c, ex, ey, k === 'robot' ? 10 : 9.5, handCol, 2.5);
      if (sg > 0) hand = [ex, ey];
    }

    const holdType = p.hold !== undefined && p.hold !== '' ? p.hold : ch.hold;
    if (holdType && holdType !== 'none' && hand) FM.drawHold(c, holdType, hand[0], hand[1], t);
    /* head (neck pivot, follow-through tilt) */
    c.save();
    { const talkAmt = P.mouth || 0;
      const tilt = Math.sin(t * 1.3 + (p.seed || 0)) * 0.035 + P.sway * -0.6 + (act === 'dance' ? Math.sin(t * 5) * 0.08 : 0) + talkAmt * Math.sin(t * 5.5) * 0.03 + (P.exp === 'sad' ? 0.06 : P.exp === 'laugh' ? Math.sin(t * 14) * 0.03 : 0);
      const nod = Math.sin(t * 1.1) * 1.2 + talkAmt * Math.abs(Math.sin(t * 6)) * 2.5 + (P.exp === 'sad' ? 4 : 0);
      c.translate(0, -122 + nod); c.rotate(tilt); c.translate(0, 122); }
    const hw = k === 'robot' ? 0 : (k === 'animal' ? 48 : 45);
    if (k === 'robot') {
      c.strokeStyle = OUT; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -208); c.lineTo(0, -234); c.stroke();
      circ(c, 0, -238, 7, Math.sin(t * 5) > 0 ? '#f43f5e' : '#fda4af', 2.5);
      box(c, -46, -210, 92, 80, ch.col, 18, 3);
    } else if (k === 'alien') {
      c.strokeStyle = OUT; c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 16, -208); c.quadraticCurveTo(s * 30, -236, s * 36, -240); c.stroke(); circ(c, s * 36, -240, 6, '#fde047', 2.5); }
      ell(c, 0, -168, 44, 50, ch.col, 3);
    } else if (k === 'monster') {
      for (const s of [-1, 1]) poly(c, [[s * 20, -204], [s * 34, -238], [s * 40, -198]], '#fde047', 3);
      ell(c, 0, -165, 48, 44, ch.col, 3);
    } else {
      ell(c, 0, -165, hw, 43, skin, 3);
    }

    if (k === 'animal') animalFace(c, ch, P);
    if (k === 'alien') { eyes(c, Object.assign({}, ch, { eyes: 'alien' }), P); }
    else if (k === 'robot') eyes(c, Object.assign({}, ch, { eyes: 'robot' }), P);
    else if (k === 'monster') eyes(c, Object.assign({}, ch, { eyes: 'cyclops' }), P);
    else eyes(c, ch, P);
    if (k === 'human' || k === 'animal') { if (P.exp === 'happy' || P.exp === 'laugh') { ell(c, -32, -150, 8, 5, 'rgba(244,114,182,.4)', 0); ell(c, 32, -150, 8, 5, 'rgba(244,114,182,.4)', 0); } }
    if (k === 'human') { faceExtras(c, ch); ell(c, 0, -156, 3, 2.5, 'rgba(120,60,20,.35)', 0); }
    if (ch.trunk) trunk(c, ch, P);
    mouth(c, ch, P);
    brows(c, ch, P);
    if (k === 'human') { hairFront(c, ch); if ((ch.extra || []).includes('glasses')) glasses(c); hat(c, ch); }
    if (ch.mane) { for (let i = 0; i < 9; i++) { const a = PI * (1.05 + i * 0.113); circ(c, Math.cos(a) * 46, -165 + Math.sin(a) * 42, 14, ch.mane, 0); } }
    c.restore();
    c.restore();
  };

  function drawGhost(c, ch, P, t) {
    c.translate(0, -28 + Math.sin(t * 2) * 8);
    c.beginPath(); c.moveTo(-52, -40); c.lineTo(-52, -150); c.arc(0, -150, 52, PI, 0); c.lineTo(52, -40);
    for (let i = 0; i < 4; i++) { const x = 52 - i * 26 - 13; c.quadraticCurveTo(x + 13, -14 + (i % 2 ? 0 : 10), x, -40 + Math.sin(t * 5 + i) * 4); }
    c.closePath(); fs(c, ch.col, 3);
    const wv = Math.sin(t * 6) * 0.4;
    for (const s of [-1, 1]) ell(c, s * 58, -96 + wv * 20 * s, 12, 18, ch.col, 3, s * (0.6 + wv));
    ell(c, -18, -155, 8, 12 * (1 - P.blink * 0.9), '#111827', 0); ell(c, 18, -155, 8, 12 * (1 - P.blink * 0.9), '#111827', 0);
    ell(c, -30, -134, 8, 5, 'rgba(244,114,182,.45)', 0); ell(c, 30, -134, 8, 5, 'rgba(244,114,182,.45)', 0);
    const m = P.mouth;
    if (m > 0.06 || P.exp === 'surprised') ell(c, 0, -126, 9, 5 + m * 12, '#111827', 0);
    else { c.strokeStyle = '#111827'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); if (P.exp === 'sad') c.arc(0, -114, 10, PI * 1.15, PI * 1.85); else c.arc(0, -132, 11, 0.15 * PI, 0.85 * PI); c.stroke(); }
  }

  /* hit-box (for dragging) in local px at scale 1 */
  FM.charBox = function (ch, p) {
    const sc = (p.s || 1) * ((typeof ch === 'string' ? FM.charById(ch) : ch).sc || 1);
    return { x: p.x - 62 * sc, y: p.y - 250 * sc, w: 124 * sc, h: 258 * sc };
  };
})(window.FM);
