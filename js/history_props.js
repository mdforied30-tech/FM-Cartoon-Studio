/* FM Cartoon Studio - ইতিহাসের prop ও নতুন theme */
(function (FM) {
  const { ell, circ, poly, box, fs, rnd, OUT } = FM.d;
  const P = FM.PROPFN, PI = Math.PI;

  P.sword = (c) => { c.save(); c.rotate(-0.5); box(c, -4, -110, 8, 100, '#e5e7eb', 2, 2.5); poly(c, [[-4, -110], [4, -110], [0, -124]], '#e5e7eb', 2); box(c, -16, -12, 32, 8, '#92400e', 3, 2.5); box(c, -4, -6, 8, 22, '#451a03', 3, 2); circ(c, 0, 18, 6, '#facc15', 2); c.restore(); };
  P.shield = (c) => { c.beginPath(); c.moveTo(-42, -110); c.lineTo(42, -110); c.lineTo(42, -50); c.quadraticCurveTo(42, -16, 0, 0); c.quadraticCurveTo(-42, -16, -42, -50); c.closePath(); fs(c, '#b91c1c', 3.5); circ(c, 0, -66, 14, '#facc15', 2.5); box(c, -4, -104, 8, 80, '#facc15', 0, 0); };
  P.cannon = (c) => { c.save(); c.rotate(-0.15); box(c, -80, -80, 140, 44, '#374151', 20, 3); box(c, 50, -86, 26, 56, '#1f2937', 6, 3); c.restore(); circ(c, -30, -30, 30, '#7c4a21', 3); circ(c, -30, -30, 8, '#451a03', 0); box(c, -56, -40, 64, 16, '#7c4a21', 4, 2); };
  P.flag = (c, t) => { box(c, -3, -170, 6, 170, '#d1d5db', 2, 2.5); const x0 = 3, y0 = -168, w = 110, h = 68; c.beginPath(); c.moveTo(x0, y0); for (let i = 0; i <= w; i += 10) c.lineTo(x0 + i, y0 + Math.sin(t * 6 + i * 0.08) * 5); for (let i = w; i >= 0; i -= 10) c.lineTo(x0 + i, y0 + h + Math.sin(t * 6 + i * 0.08) * 5); c.closePath(); fs(c, '#006a4e', 3); circ(c, x0 + w * 0.45, y0 + h / 2, 19, '#f42a41'); circ(c, 0, -172, 6, '#fbbf24', 2); };
  P.horse = (c, t) => { const g = Math.sin((t || 0) * 5) * 0.08; box(c, -78, -112, 130, 56, '#92400e', 26, 3); for (const [x, a] of [[-66, g], [-40, -g], [26, -g], [44, g]]) { c.save(); c.translate(x, -62); c.rotate(a); box(c, -7, 0, 14, 64, '#78350f', 5, 3); box(c, -9, 58, 18, 8, '#1c1917', 3, 2); c.restore(); } poly(c, [[34, -108], [62, -168], [92, -150], [66, -100]], '#92400e', 3); ell(c, 88, -154, 26, 18, '#92400e', 3, 0.3); circ(c, 82, -160, 3.5, '#111'); poly(c, [[56, -170], [64, -190], [72, -170]], '#78350f', 2); c.strokeStyle = '#1c1917'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(44, -158); c.quadraticCurveTo(24, -140, 40, -110); c.stroke(); c.beginPath(); c.moveTo(-76, -104); c.quadraticCurveTo(-110, -90 + Math.sin((t || 0) * 4) * 6, -100, -50); c.stroke(); };
  P.ship = (c, t) => { const b = Math.sin((t || 0) * 1.6) * 3; c.save(); c.translate(0, b); poly(c, [[-120, -40], [120, -40], [88, 0], [-88, 0]], '#7c2d12', 3.5); box(c, -112, -56, 224, 18, '#a16207', 3, 2.5); box(c, -3, -190, 6, 150, '#6b4423', 2, 2.5); poly(c, [[5, -184], [78, -110], [5, -64]], '#fafaf9', 2.5); poly(c, [[-5, -176], [-66, -120], [-5, -70]], '#f1f5f9', 2.5); poly(c, [[0, -190], [30, -178], [0, -166]], '#dc2626', 1.5); c.restore(); };
  P.torch = (c, t) => { box(c, -5, -90, 10, 90, '#7c4a21', 3, 2.5); const f = Math.sin((t || 0) * 12); ell(c, 0, -106, 15, 24 + f * 4, '#f97316', 2.5); ell(c, 0, -102, 8, 14 + f * 3, '#fde047', 0); };
  P.scroll = (c) => { box(c, -54, -60, 108, 50, '#fef3c7', 22, 3); ell(c, -54, -35, 9, 26, '#d6b98c', 2.5); ell(c, 54, -35, 9, 26, '#d6b98c', 2.5); c.strokeStyle = '#a16207'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-34, -50 + i * 14); c.lineTo(34, -50 + i * 14); c.stroke(); } };
  P.crown = (c) => { poly(c, [[-48, -30], [-48, -82], [-24, -52], [0, -94], [24, -52], [48, -82], [48, -30]], '#facc15', 3.5); box(c, -48, -30, 96, 18, '#eab308', 4, 3); circ(c, 0, -52, 7, '#ef4444', 2); circ(c, -26, -22, 5, '#3b82f6', 1.5); circ(c, 26, -22, 5, '#22c55e', 1.5); };
  P.throne = (c) => { box(c, -60, -170, 120, 170, '#b91c1c', 14, 3.5); box(c, -48, -158, 96, 90, '#7f1d1d', 10, 0); box(c, -70, -72, 140, 24, '#facc15', 6, 3); box(c, -70, -72, 20, 72, '#facc15', 4, 3); box(c, 50, -72, 20, 72, '#facc15', 4, 3); circ(c, 0, -176, 12, '#facc15', 3); };
  P.drum = (c, t) => { const b = Math.abs(Math.sin((t || 0) * 8)) * 3; ell(c, 0, -34, 44, 34 + b, '#b45309', 3.5); box(c, -44, -34, 88, 34, '#92400e', 0, 0); ell(c, 0, -2, 44, 14, '#78350f', 3); ell(c, 0, -34, 44, 14, '#fef3c7', 3); c.strokeStyle = '#451a03'; c.lineWidth = 3; for (let i = -30; i <= 30; i += 15) { c.beginPath(); c.moveTo(i, -34); c.lineTo(i * 0.8, -4); c.stroke(); } };
  P.tent = (c) => { poly(c, [[-90, 0], [0, -110], [90, 0]], '#d6d3d1', 3.5); poly(c, [[-26, 0], [0, -62], [26, 0]], '#44403c', 2); c.strokeStyle = OUT; c.lineWidth = 3; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-110, 10); c.moveTo(90, 0); c.lineTo(110, 10); c.stroke(); };
  P.rifle = (c) => { c.save(); c.rotate(-0.6); box(c, -6, -100, 12, 150, '#7c4a21', 4, 3); box(c, -3.5, -150, 7, 60, '#374151', 2, 2.5); c.restore(); };
  P.lantern = (c, t) => { box(c, -16, -66, 32, 54, '#78350f', 4, 3); box(c, -12, -60, 24, 42, 'rgba(253,224,71,.9)', 3, 0); box(c, -20, -72, 40, 8, '#44403c', 3, 2.5); box(c, -20, -14, 40, 8, '#44403c', 3, 2.5); c.strokeStyle = OUT; c.lineWidth = 3; c.beginPath(); c.arc(0, -78, 14, PI, 0); c.stroke(); ell(c, 0, -40, 6, 12 + Math.sin((t || 0) * 10) * 2, '#f97316', 0); };
  P.map = (c) => { box(c, -62, -80, 124, 80, '#fde68a', 6, 3); c.strokeStyle = '#92400e'; c.lineWidth = 2.5; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(-44, -26); c.quadraticCurveTo(-10, -70, 20, -40); c.lineTo(46, -58); c.stroke(); c.setLineDash([]); c.strokeStyle = '#dc2626'; c.lineWidth = 4; c.beginPath(); c.moveTo(38, -66); c.lineTo(54, -50); c.moveTo(54, -66); c.lineTo(38, -50); c.stroke(); };
  P.campfire = (c, t) => { const f = Math.sin((t || 0) * 12); for (const a of [-0.4, 0.4]) { c.save(); c.rotate(a); box(c, -50, -12, 100, 14, '#6b4423', 6, 2.5); c.restore(); } poly(c, [[-30, -10], [30, -10], [0, -80 - f * 8]], '#f97316', 2.5); poly(c, [[-16, -10], [16, -10], [0, -52 - f * 5]], '#fde047', 0); };
  P.airplane = (c, t) => { c.save(); c.translate(0, Math.sin((t || 0) * 2) * 4); ell(c, 0, -60, 90, 22, '#e5e7eb', 3); poly(c, [[-10, -60], [-60, -120], [-30, -120], [30, -60]], '#94a3b8', 3); poly(c, [[-10, -60], [-60, -20], [-30, -20], [30, -60]], '#94a3b8', 3); poly(c, [[-84, -66], [-106, -102], [-90, -102], [-62, -60]], '#94a3b8', 3); for (let i = 0; i < 5; i++) circ(c, 20 + i * 12 - 40, -64, 3.5, '#38bdf8'); c.restore(); };
  P.steam_train = (c, t) => { box(c, -100, -80, 150, 60, '#1f2937', 8, 3.5); box(c, 50, -110, 60, 90, '#b91c1c', 6, 3.5); box(c, -70, -110, 30, 36, '#1f2937', 4, 3); circ(c, -100, -48, 0.1, '#000'); poly(c, [[-100, -60], [-130, -22], [-100, -22]], '#374151', 3); for (const x of [-70, -20, 30, 82]) { circ(c, x, -16, 20, '#374151', 3); circ(c, x, -16, 7, '#9ca3af'); } for (let i = 0; i < 3; i++) { const k = ((t || 0) * 0.5 + i / 3) % 1; circ(c, -55 + k * 20, -118 - k * 80, 12 + k * 22, 'rgba(230,230,230,' + (0.8 * (1 - k)).toFixed(2) + ')'); } };
  P.bullock_cart = (c, t) => { box(c, -40, -78, 130, 22, '#a16207', 5, 3); for (let i = 0; i < 6; i++) box(c, -34 + i * 20, -100, 8, 24, '#92400e', 2, 2); circ(c, 20, -34, 34, 'rgba(0,0,0,0)', 0); c.strokeStyle = OUT; c.lineWidth = 6; c.beginPath(); c.arc(20, -34, 34, 0, PI * 2); c.stroke(); for (let i = 0; i < 8; i++) { c.lineWidth = 2.5; c.beginPath(); c.moveTo(20, -34); c.lineTo(20 + Math.cos((t || 0) * 3 + i * PI / 4) * 34, -34 + Math.sin((t || 0) * 3 + i * PI / 4) * 34); c.stroke(); } box(c, -40, -70, -60, 8, '#78350f', 3, 2.5); box(c, -140, -60, 110, 38, '#f5f5f4', 16, 3); box(c, -176, -88, 44, 34, '#f5f5f4', 12, 3); poly(c, [[-170, -86], [-176, -106], [-160, -90]], '#fde68a', 2); for (const x of [-130, -60]) box(c, x, -26, 10, 26, '#e7e5e4', 3, 2.5); };
  P.palanquin = (c) => { box(c, -60, -130, 120, 90, '#b91c1c', 10, 3.5); poly(c, [[-70, -130], [0, -170], [70, -130]], '#facc15', 3.5); box(c, -44, -112, 88, 56, '#fde68a', 6, 2.5); c.strokeStyle = OUT; c.lineWidth = 6; c.beginPath(); c.moveTo(-100, -40); c.lineTo(100, -40); c.stroke(); box(c, -62, -40, 124, 10, '#7c4a21', 3, 2.5); };
  P.charkha = (c, t) => { c.strokeStyle = OUT; c.lineWidth = 6; c.beginPath(); c.arc(0, -64, 50, 0, PI * 2); c.stroke(); c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, -64); c.lineTo(Math.cos((t || 0) * 3 + i * PI / 4) * 50, -64 + Math.sin((t || 0) * 3 + i * PI / 4) * 50); c.stroke(); } circ(c, 0, -64, 7, '#a16207', 2); box(c, -64, -10, 128, 10, '#a16207', 4, 3); box(c, -8, -64, 16, 54, '#7c4a21', 3, 2.5); };
  P.microphone = (c) => { box(c, -4, -104, 8, 104, '#374151', 3, 2.5); box(c, -30, -8, 60, 8, '#1f2937', 4, 2.5); circ(c, 0, -120, 17, '#9ca3af', 3); c.strokeStyle = '#64748b'; c.lineWidth = 1.5; for (let i = -10; i <= 10; i += 5) { c.beginPath(); c.moveTo(i, -134); c.lineTo(i, -106); c.stroke(); } };
  P.coin = (c, t) => { const w = Math.abs(Math.cos((t || 0) * 3)); ell(c, 0, -40, 34 * Math.max(0.15, w), 34, '#facc15', 3.5); ell(c, 0, -40, 22 * Math.max(0.1, w), 22, '#eab308', 0); };

  const cat = 'ইতিহাস';
  const add = [['sword', 'তলোয়ার'], ['shield', 'ঢাল'], ['cannon', 'কামান'], ['flag', 'পতাকা (লাল-সবুজ)'], ['horse', 'ঘোড়া'], ['ship', 'পালতোলা জাহাজ'], ['torch', 'মশাল'], ['scroll', 'ফরমান (স্ক্রল)'], ['crown', 'মুকুট'], ['throne', 'সিংহাসন'], ['drum', 'ঢোল'], ['tent', 'তাঁবু'], ['rifle', 'রাইফেল'], ['lantern', 'লণ্ঠন'], ['map', 'মানচিত্র'], ['campfire', 'আগুন (ক্যাম্পফায়ার)'], ['airplane', 'বিমান'], ['steam_train', 'বাষ্পীয় ট্রেন'], ['bullock_cart', 'গরুর গাড়ি'], ['palanquin', 'পালকি'], ['charkha', 'চরকা'], ['microphone', 'মাইক'], ['coin', 'মুদ্রা']];
  add.forEach(([id, name]) => FM.PROPS.push({ id, name, cat }));
  const common = ['ball', 'balloon', 'flower', 'cake', 'gift', 'heart', 'star', 'umbrella', 'basket', 'mango', 'fish', 'phone', 'tv', 'lamp', 'book'];
  const nature = ['tree', 'tree_palm', 'cloud', 'sun', 'bird', 'cow', 'hut'];
  const vehicles = ['car', 'bus', 'rickshaw', 'boat', 'bicycle', 'chair', 'table'];
  FM.PROPS.forEach((p) => { if (!p.cat) p.cat = common.includes(p.id) ? 'সাধারণ' : nature.includes(p.id) ? 'প্রকৃতি' : vehicles.includes(p.id) ? 'যানবাহন ও আসবাব' : 'সাধারণ'; });
  FM.PROP_CATS = ['সাধারণ', 'প্রকৃতি', 'যানবাহন ও আসবাব', 'ইতিহাস'];

  /* নতুন theme */
  [['old_film', 'পুরনো ফিল্ম', 'rgba(150,135,110,.38)', 'film'], ['war_smoke', 'যুদ্ধের ধোঁয়া', 'rgba(70,60,50,.35)', 'smoke'], ['embers', 'আগুনের ফুলকি', 'rgba(120,40,0,.25)', 'embers'], ['dust', 'ধুলো-ঝড়', 'rgba(210,170,100,.28)', 'dust'], ['golden', 'সোনালি আলো', 'rgba(255,200,90,.22)', 'sparkle'], ['parchment', 'পুরনো কাগজ', 'rgba(190,150,90,.35)', 'grain']]
    .forEach(([id, name, tint, fx]) => FM.THEMES.push({ id, name, tint, fx }));

  FM.extraFx = (c, fx, t) => {
    const W = FM.W, H = FM.Hh;
    if (fx === 'film') {
      const g = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const fr = Math.floor(t * 14);
      c.fillStyle = 'rgba(255,255,255,' + (0.03 + 0.04 * rnd(fr)) + ')'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; for (let i = 0; i < 3; i++) { const x = rnd(fr * 3 + i) * W; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + (rnd(fr + i) - 0.5) * 6, H); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 40; i++) c.fillRect(rnd(i + fr * 7) * W, rnd(i + 90 + fr * 7) * H, 2, 2);
      return true;
    }
    if (fx === 'smoke') {
      for (let i = 0; i < 14; i++) { const k = ((t * 0.12 + i / 14) % 1), x = rnd(i) * W + Math.sin(t + i) * 30, y = H - k * H * 1.1; circ(c, x, y, 50 + rnd(i + 5) * 80, 'rgba(80,80,80,' + (0.22 * (1 - k)).toFixed(3) + ')'); }
      return true;
    }
    if (fx === 'embers') {
      for (let i = 0; i < 50; i++) { const k = ((t * (0.12 + rnd(i) * 0.15) + rnd(i + 3)) % 1), x = rnd(i + 9) * W + Math.sin(t * 2 + i) * 20, y = H - k * H; c.fillStyle = 'rgba(' + (230 + rnd(i) * 25 | 0) + ',' + (90 + rnd(i + 1) * 90 | 0) + ',20,' + (1 - k).toFixed(2) + ')'; c.beginPath(); c.arc(x, y, 1.5 + rnd(i + 2) * 3, 0, PI * 2); c.fill(); }
      return true;
    }
    if (fx === 'dust') {
      c.fillStyle = 'rgba(214,180,120,.55)'; for (let i = 0; i < 70; i++) { const x = (rnd(i) * W + t * (80 + rnd(i + 4) * 160)) % W, y = rnd(i + 20) * H + Math.sin(t * 2 + i) * 14; c.beginPath(); c.arc(x, y, 1.5 + rnd(i + 7) * 3, 0, PI * 2); c.fill(); }
      return true;
    }
    return false;
  };
})(window.FM);
