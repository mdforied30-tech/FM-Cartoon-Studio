/* FM Cartoon Studio - ইতিহাস ও সমস্যা-বিষয়ক background */
(function (FM) {
  const { lg, R, cloud, clouds, sun, hills, tree, pine, palm, win, hut, stars, wave, lamp } = FM.bgh;
  const { rr, ell, circ, poly, rnd } = FM.d;
  const W = 1280, H = 720, PI = Math.PI;
  const BG = FM.BGfn;
  const arch = (c, x, y, w, h, col) => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, PI, 0); c.lineTo(x + w, y + h); c.closePath(); c.fillStyle = col; c.fill(); };
  const smoke = (c, x, y, t, n, col) => { for (let i = 0; i < n; i++) { const k = ((t * 0.25 + i / n) % 1); circ(c, x + Math.sin(k * 6 + i) * 20 + k * 60, y - k * 220, 16 + k * 40, col.replace('A', (0.55 * (1 - k)).toFixed(2))); } };

  BG.darbar = (c, t) => {
    R(c, 0, 0, W, 520, '#7f1d1d');
    for (let i = 0; i < 5; i++) { const x = 40 + i * 250; arch(c, x, 110, 180, 410, '#450a0a'); R(c, x - 14, 110, 14, 410, '#facc15'); }
    R(c, 0, 500, W, 220, '#d6b98c'); for (let i = 0; i < 16; i++) for (let k = 0; k < 4; k++) if ((i + k) % 2) R(c, i * 80, 500 + k * 55, 80, 55, 'rgba(0,0,0,.08)');
    poly(c, [[470, 720], [810, 720], [720, 500], [560, 500]], '#b91c1c', 0);
    R(c, 520, 250, 240, 250, '#facc15', 10); R(c, 540, 270, 200, 130, '#b91c1c', 8); R(c, 500, 200, 280, 60, '#fbbf24', 12);
    poly(c, [[500, 200], [640, 120], [780, 200]], '#facc15', 0); circ(c, 640, 150, 14, '#ef4444');
    for (const x of [200, 1080]) { lamp(c, x, 500, 1.1); }
  };
  BG.fort = (c, t) => {
    lg(c, 0, 420, '#7dd3fc', '#fde68a'); clouds(c, t, 3, 50); hills(c, 430, 24, '#86efac', 1, 0.005);
    R(c, 0, 470, W, 250, '#a3a38a'); R(c, 0, 280, W, 220, '#a8553f');
    for (let x = 0; x < W; x += 60) R(c, x, 250, 36, 34, '#a8553f');
    c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; for (let y = 300; y < 500; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (const x of [60, 1060]) { R(c, x, 140, 160, 360, '#9a4a36', 4); for (let k = 0; k < 4; k++) R(c, x + k * 42, 120, 28, 30, '#9a4a36'); R(c, x + 62, 220, 36, 70, '#1c1917', 18); }
    arch(c, 520, 300, 240, 200, '#1c1917'); R(c, 500, 290, 280, 18, '#7c2d12', 4);
    const w = Math.sin(t * 4) * 5; R(c, 636, 90, 5, 70, '#444'); poly(c, [[641, 94], [700, 104 + w], [641, 130]], '#16a34a', 0);
  };
  BG.mughal = (c, t) => {
    lg(c, 0, 440, '#fdba74', '#fef3c7'); sun(c, 1050, 160, 50, '#fff7ed');
    R(c, 0, 520, W, 200, '#86efac'); R(c, 380, 560, 520, 90, '#38bdf8', 12); R(c, 380, 560, 520, 10, 'rgba(255,255,255,.4)');
    R(c, 440, 270, 400, 250, '#fff7ed', 4); c.beginPath(); c.arc(640, 270, 130, PI, 0); c.fillStyle = '#fff'; c.fill(); poly(c, [[630, 140], [640, 100], [650, 140]], '#facc15', 0);
    arch(c, 580, 340, 120, 180, '#d6c7a8'); for (const x of [450, 810]) { R(c, x - 6, 190, 32, 330, '#fff7ed', 4); c.beginPath(); c.arc(x + 10, 190, 20, PI, 0); c.fillStyle = '#fff'; c.fill(); }
    for (const x of [130, 250, 1030, 1150]) { poly(c, [[x - 30, 540], [x, 330], [x + 30, 540]], '#166534', 0); }
  };
  BG.minar = (c, t) => {
    lg(c, 0, 430, '#fb923c', '#fde68a'); circ(c, 640, 320, 130, 'rgba(220,38,38,.85)');
    R(c, 0, 500, W, 220, '#4ade80'); R(c, 200, 560, 880, 160, '#d6d3d1'); for (let i = 0; i < 5; i++) R(c, 200 + i * 30, 560 + i * 24, 880 - i * 60, 24, i % 2 ? '#e7e5e4' : '#d6d3d1');
    R(c, 600, 250, 80, 300, '#f5f5f4', 4); R(c, 620, 220, 40, 40, '#f5f5f4', 4);
    for (const [x, h] of [[420, 230], [500, 200], [780, 200], [860, 230]]) { poly(c, [[x, 550], [x + 36, 550], [x + 30, 550 - h], [x + 6, 550 - h]], '#f5f5f4', 0); }
    R(c, 380, 330, 520, 18, '#e7e5e4', 4);
    for (let i = 0; i < 20; i++) circ(c, 90 + i * 55, 700 - (i % 3) * 8, 6, ['#dc2626', '#fff', '#16a34a'][i % 3]);
  };
  BG.battlefield = (c, t) => {
    lg(c, 0, 440, '#9ca3af', '#fcd34d'); hills(c, 430, 26, '#78716c', 2, 0.005);
    R(c, 0, 470, W, 250, '#a8a29e'); for (let i = 0; i < 16; i++) ell(c, rnd(i) * W, 520 + rnd(i + 4) * 180, 40 + rnd(i) * 50, 9, 'rgba(0,0,0,.08)', 0);
    for (const x of [140, 1080]) { poly(c, [[x, 470], [x + 90, 380], [x + 180, 470]], '#d6d3d1', 2); }
    for (const x of [300, 520, 900]) { R(c, x, 330, 5, 140, '#444'); const w = Math.sin(t * 4 + x) * 6; poly(c, [[x + 5, 336], [x + 62, 346 + w], [x + 5, 372]], x % 2 ? '#dc2626' : '#2563eb', 0); }
    smoke(c, 200, 460, t, 6, 'rgba(70,70,70,A)'); smoke(c, 900, 470, t + 1, 6, 'rgba(60,60,60,A)');
  };
  BG.old_village = (c, t) => {
    lg(c, 0, 420, '#fed7aa', '#fef3c7'); sun(c, 980, 200, 60, '#fb923c');
    hills(c, 440, 20, '#a3a35c', 1, 0.005); R(c, 0, 480, W, 240, '#8a9a4b');
    R(c, 600, 380, 40, 120, '#6b4423', 6); for (const [x, y, r] of [[560, 340, 70], [680, 330, 80], [620, 270, 70], [740, 380, 55], [500, 400, 50]]) circ(c, x, y, r, '#3f6212');
    hut(c, 200, 520, 1.5); hut(c, 1060, 530, 1.3);
    ell(c, 900, 620, 180, 40, '#38bdf8', 0); ell(c, 900, 618, 150, 28, '#7dd3fc', 0);
    smoke(c, 215, 400, t, 4, 'rgba(120,120,120,A)');
  };
  BG.ahsan = (c, t) => {
    lg(c, 0, 400, '#7dd3fc', '#fce7f3'); clouds(c, t, 3, 50);
    R(c, 0, 470, W, 250, '#38bdf8'); wave(c, 500, 6, 'rgba(255,255,255,.2)', t, 2); wave(c, 560, 8, 'rgba(255,255,255,.15)', t + 1, 2.4);
    R(c, 0, 440, W, 40, '#a8a29e');
    R(c, 240, 260, 800, 190, '#f9a8d4', 4); R(c, 240, 250, 800, 16, '#be185d', 2); c.beginPath(); c.arc(640, 250, 90, PI, 0); c.fillStyle = '#fce7f3'; c.fill(); R(c, 636, 130, 8, 30, '#be185d');
    for (let i = 0; i < 9; i++) arch(c, 280 + i * 84, 320, 50, 130, '#9d174d');
    for (let i = 0; i < 8; i++) R(c, 520 + i * 0, 450 + i * 3, 240, 6, '#d6d3d1');
    const bx = 200 + Math.sin(t * 0.5) * 30; poly(c, [[bx - 80, 560], [bx + 80, 560], [bx + 54, 590], [bx - 54, 590]], '#7c2d12', 3);
  };
  BG.harbor = (c, t) => {
    lg(c, 0, 420, '#60a5fa', '#fde68a'); sun(c, 1050, 200, 50); clouds(c, t, 3, 50);
    R(c, 0, 400, W, 320, '#0ea5e9'); wave(c, 440, 8, '#38bdf8', t, 2); wave(c, 520, 10, '#0284c7', t + 1, 2.4); wave(c, 620, 10, '#0369a1', t + 2, 2.8);
    const by = Math.sin(t * 1.5) * 6; c.save(); c.translate(560, 420 + by); c.rotate(Math.sin(t * 1.2) * 0.03);
    poly(c, [[-200, 60], [200, 60], [150, 130], [-150, 130]], '#7c2d12', 4); R(c, -190, 40, 380, 24, '#a16207', 4);
    for (const [x, h] of [[-90, 300], [20, 340], [120, 280]]) { R(c, x - 4, 40 - h, 8, h, '#6b4423'); poly(c, [[x + 6, 50 - h + 20], [x + 90, 20 - h * 0.1], [x + 6, 20]], '#fafaf9', 2); }
    c.restore();
    R(c, 0, 580, 260, 140, '#a16207'); for (let i = 0; i < 6; i++) R(c, i * 44, 580, 6, 140, '#7c4a21');
  };
  BG.ruins = (c, t) => {
    lg(c, 0, 440, '#7dd3fc', '#fef9c3'); clouds(c, t, 3, 50); R(c, 0, 520, W, 200, '#65a30d');
    for (let i = 0; i < 5; i++) R(c, 320 + i * 30, 450 - i * 56 + 56, 640 - i * 60, 56, i % 2 ? '#b45309' : '#c2410c', 2);
    R(c, 580, 150, 120, 80, '#b45309', 4); arch(c, 620, 170, 40, 60, '#1c1917');
    c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 2; for (let y = 200; y < 520; y += 28) { c.beginPath(); c.moveTo(330, y); c.lineTo(950, y); c.stroke(); }
    for (const x of [100, 1150]) tree(c, x, 540, 1.1, '#166534'); for (let i = 0; i < 12; i++) ell(c, 80 + rnd(i) * 1100, 600 + rnd(i + 3) * 100, 14, 8, '#92400e', 0);
  };
  BG.mosque = (c, t) => {
    lg(c, 0, 420, '#fb923c', '#fef3c7'); sun(c, 200, 300, 40, '#fff7ed');
    R(c, 0, 540, W, 180, '#d6d3d1');
    R(c, 340, 330, 600, 220, '#f5f5f4', 4); c.beginPath(); c.arc(640, 330, 130, PI, 0); c.fillStyle = '#16a34a'; c.fill(); poly(c, [[632, 200], [640, 160], [648, 200]], '#facc15', 0);
    for (const x of [330, 930]) { R(c, x, 180, 36, 370, '#fafaf9', 4); c.beginPath(); c.arc(x + 18, 180, 24, PI, 0); c.fillStyle = '#16a34a'; c.fill(); poly(c, [[x + 14, 156], [x + 18, 130], [x + 22, 156]], '#facc15', 0); }
    for (let i = 0; i < 5; i++) arch(c, 400 + i * 100, 400, 70, 150, '#365314'); for (let i = 0; i < 3; i++) circ(c, 440 + i * 200, 350, 18, '#16a34a');
    stars(c, 10, t, 200);
  };
  BG.library = (c, t) => {
    R(c, 0, 0, W, 530, '#78350f'); R(c, 0, 530, W, 190, '#451a03');
    for (let s = 0; s < 3; s++) { R(c, 40, 80 + s * 150, 520, 12, '#451a03'); for (let i = 0; i < 20; i++) R(c, 50 + i * 25, 20 + s * 150 + (i % 3) * 6, 20, 62 - (i % 3) * 6, ['#b91c1c', '#1d4ed8', '#15803d', '#a16207', '#7e22ce'][i % 5], 2); }
    win(c, 800, 90, 200, 240, '#1e3a8a'); stars(c, 6, t, 0);
    R(c, 700, 440, 400, 24, '#92400e', 4); R(c, 720, 464, 20, 100, '#78350f'); R(c, 1060, 464, 20, 100, '#78350f');
    R(c, 880, 410, 8, 32, '#e5e7eb'); const f = Math.sin(t * 10) * 2; ell(c, 884, 396, 8, 14 + f, '#f97316', 0); ell(c, 884, 399, 4, 8, '#fde047', 0);
    R(c, 740, 432, 80, 10, '#fef3c7', 3);
    const g = c.createRadialGradient(884, 400, 5, 884, 400, 240); g.addColorStop(0, 'rgba(253,224,71,.3)'); g.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = g; c.fillRect(600, 200, 600, 420);
  };
  BG.camp = (c, t) => {
    lg(c, 0, H, '#020617', '#14532d'); stars(c, 60, t, 360); circ(c, 1050, 110, 36, '#fef9c3');
    hills(c, 420, 30, '#052e16', 1, 0.005);
    for (let i = 0; i < 10; i++) pine(c, 40 + i * 140, 560 + (i % 2) * 20, 1.4, '#052e16');
    R(c, 0, 560, W, 160, '#1a2e05');
    poly(c, [[760, 600], [900, 400], [1040, 600]], '#57534e', 3); poly(c, [[860, 600], [900, 470], [940, 600]], '#1c1917', 0);
    const fl = Math.sin(t * 12); poly(c, [[560, 620], [640, 620], [600, 530 + fl * 6]], '#f97316', 0); poly(c, [[580, 620], [620, 620], [600, 560 + fl * 4]], '#fde047', 0); R(c, 540, 618, 120, 10, '#451a03', 4);
    const g = c.createRadialGradient(600, 600, 10, 600, 600, 320); g.addColorStop(0, 'rgba(251,146,60,.45)'); g.addColorStop(1, 'rgba(251,146,60,0)'); c.fillStyle = g; c.fillRect(200, 300, 800, 420);
  };
  BG.prison = (c, t) => {
    R(c, 0, 0, W, 520, '#57534e'); R(c, 0, 520, W, 200, '#292524');
    c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; for (let y = 40; y < 520; y += 56) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = (y / 56) % 2 ? 0 : 60; x < W; x += 120) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 56); c.stroke(); } }
    R(c, 520, 90, 240, 160, '#0f172a'); for (let i = 0; i < 4; i++) R(c, 548 + i * 56, 90, 10, 160, '#9ca3af', 3);
    poly(c, [[520, 250], [760, 250], [940, 560], [340, 560]], 'rgba(254,240,138,.16)', 0);
    for (let i = 0; i < 12; i++) R(c, 60 + i * 100, 0, 12, 520, 'rgba(120,113,108,.0)');
    for (const x of [80, 1100]) { for (let i = 0; i < 4; i++) R(c, x + i * 28, 140, 10, 380, '#a8a29e', 3); R(c, x - 6, 140, 120, 12, '#a8a29e', 3); R(c, x - 6, 500, 120, 12, '#a8a29e', 3); }
  };
  BG.parliament = (c, t) => {
    R(c, 0, 0, W, 520, '#e7e5e4'); R(c, 0, 520, W, 200, '#78350f'); R(c, 0, 505, W, 20, '#451a03');
    for (let i = 0; i < 6; i++) { R(c, 40 + i * 210, 40, 50, 470, '#f5f5f4', 6); R(c, 30 + i * 210, 40, 70, 18, '#d6d3d1', 3); }
    R(c, 440, 200, 400, 70, '#1e3a8a', 8); c.fillStyle = '#fde047'; c.font = 'bold 34px "Hind Siliguri",sans-serif'; c.textAlign = 'center'; c.fillText('জাতীয় সংসদ', 640, 246);
    R(c, 540, 380, 200, 130, '#92400e', 10); R(c, 600, 340, 80, 50, '#78350f', 6);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) R(c, 60 + i * 150 + r * 12, 560 + r * 46, 110, 30, r % 2 ? '#b91c1c' : '#991b1b', 8);
    for (const x of [200, 1000]) { R(c, x, 120, 5, 90, '#444'); poly(c, [[x + 5, 124], [x + 64, 134 + Math.sin(t * 4) * 4], [x + 5, 172]], '#006a4e', 0); circ(c, x + 30, 150, 12, '#f42a41'); }
  };
  BG.stadium = (c, t) => {
    lg(c, 0, 300, '#60a5fa', '#bfdbfe'); R(c, 0, 380, W, 340, '#16a34a');
    for (let i = 0; i < 10; i++) R(c, i * 128, 380, 64, 340, 'rgba(255,255,255,.06)');
    c.beginPath(); c.moveTo(0, 380); c.lineTo(W, 380); c.lineTo(W, 190); c.lineTo(0, 190); c.closePath(); c.fillStyle = '#475569'; c.fill();
    for (let r = 0; r < 6; r++) for (let i = 0; i < 64; i++) circ(c, 10 + i * 20 + (r % 2) * 10, 215 + r * 28, 7, ['#ef4444', '#3b82f6', '#fde047', '#22c55e', '#f8fafc', '#f97316'][(i * 7 + r * 3) % 6]);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.strokeRect(120, 430, 1040, 260); c.beginPath(); c.moveTo(640, 430); c.lineTo(640, 690); c.stroke(); c.beginPath(); c.arc(640, 560, 60, 0, PI * 2); c.stroke();
    for (const x of [60, 1220]) { R(c, x - 6, 60, 12, 140, '#9ca3af'); R(c, x - 30, 40, 60, 28, '#fef9c3', 4); }
  };
  BG.ghat = (c, t) => {
    lg(c, 0, 400, '#fdba74', '#fef3c7'); sun(c, 1000, 250, 56, '#fb923c'); clouds(c, t, 2, 50, 'rgba(255,255,255,.8)');
    R(c, 0, 440, W, 280, '#0ea5e9'); wave(c, 470, 8, '#38bdf8', t, 2); wave(c, 540, 10, '#0284c7', t + 1, 2.4);
    R(c, 0, 600, W, 120, '#a16207'); for (let i = 0; i < 14; i++) R(c, i * 100, 600, 5, 120, '#7c4a21');
    const lx = 520 + Math.sin(t * 0.5) * 16; R(c, lx - 230, 360, 460, 110, '#f8fafc', 8); R(c, lx - 200, 300, 400, 70, '#e5e7eb', 8); R(c, lx - 230, 440, 460, 30, '#1e3a8a');
    for (let i = 0; i < 8; i++) R(c, lx - 210 + i * 54, 380, 36, 40, '#7dd3fc', 4); for (let i = 0; i < 6; i++) R(c, lx - 180 + i * 62, 318, 40, 34, '#7dd3fc', 4); R(c, lx - 20, 230, 40, 70, '#dc2626', 4);
    smoke(c, lx, 240, t, 3, 'rgba(90,90,90,A)');
  };
  BG.flood = (c, t) => {
    lg(c, 0, 400, '#6b7280', '#d1d5db'); clouds(c, t, 4, 30, '#9ca3af');
    R(c, 0, 380, W, 340, '#a16207'); wave(c, 420, 6, '#b45309', t, 2); wave(c, 500, 8, '#92400e', t + 1, 2.2); wave(c, 600, 8, '#78350f', t + 2, 2.6);
    for (const [x, s] of [[220, 1.3], [700, 1.5], [1050, 1.2]]) { hut(c, x, 470, s); R(c, x - 90 * s, 440, 180 * s, 60, '#a16207'); }
    for (const x of [420, 900]) { R(c, x - 5, 300, 10, 160, '#65a30d'); for (let k = 0; k < 4; k++) ell(c, x + (k - 1.5) * 26, 300, 40, 12, '#4d7c0f', 0, (k - 1.5) * 0.3); }
    const by = Math.sin(t * 2) * 4; poly(c, [[500, 590 + by], [680, 590 + by], [650, 622 + by], [530, 622 + by]], '#44403c', 3);
  };
  BG.traffic = (c, t) => {
    lg(c, 0, 380, '#a8a29e', '#e7e5e4'); for (let i = 0; i < 8; i++) { const h = 160 + rnd(i) * 160; R(c, i * 170 - 20, 420 - h, 160, h, ['#94a3b8', '#a1a1aa', '#cbd5e1'][i % 3]); for (let y = 420 - h + 14; y < 400; y += 30) for (let x = 12; x < 140; x += 34) R(c, i * 170 - 20 + x, y, 18, 18, '#e2e8f0', 2); }
    R(c, 0, 420, W, 300, '#4b5563'); R(c, 0, 410, W, 14, '#d6d3d1');
    c.fillStyle = '#fde047'; for (let x = 0; x < W; x += 140) c.fillRect(x, 560, 80, 8);
    const cols = ['#ef4444', '#3b82f6', '#facc15', '#22c55e', '#f8fafc', '#f97316', '#a855f7'];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = 30 + i * 215 + (r ? 90 : 0), y = 460 + r * 130, bus = (i + r) % 4 === 0; R(c, x, y, bus ? 200 : 150, bus ? 80 : 56, bus ? '#facc15' : cols[(i * 3 + r) % 7], 12); R(c, x + 14, y + 8, bus ? 160 : 100, 24, '#bae6fd', 5); circ(c, x + 34, y + (bus ? 80 : 56), 16, '#1f2937'); circ(c, x + (bus ? 164 : 114), y + (bus ? 80 : 56), 16, '#1f2937'); }
    R(c, 0, 0, W, H, 'rgba(120,100,70,.14)');
  };
  BG.factory = (c, t) => {
    lg(c, 0, 440, '#6b7280', '#d6d3d1'); R(c, 0, 520, W, 200, '#44403c');
    R(c, 0, 600, W, 120, '#0f766e'); wave(c, 610, 4, 'rgba(120,53,15,.5)', t, 2);
    for (const [x, h] of [[200, 300], [340, 360], [900, 320]]) { R(c, x, 520 - h, 70, h, '#78716c', 4); R(c, x - 6, 520 - h, 82, 20, '#44403c', 3); smoke(c, x + 35, 520 - h, t + x, 5, 'rgba(60,60,60,A)'); }
    R(c, 480, 340, 340, 180, '#a8a29e', 4); for (let i = 0; i < 5; i++) R(c, 500 + i * 62, 380, 44, 40, '#fde68a', 3); R(c, 1000, 400, 200, 120, '#78716c', 4);
  };
  BG.drought = (c, t) => {
    lg(c, 0, 450, '#fb923c', '#fde68a'); sun(c, 640, 190, 80, '#fff7ed');
    R(c, 0, 450, W, 270, '#b45309');
    c.strokeStyle = 'rgba(69,26,3,.65)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = rnd(i) * W, y = 480 + rnd(i + 8) * 230; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40 + rnd(i) * 60, y + 10 + rnd(i + 2) * 30); c.lineTo(x + 20, y + 50); c.stroke(); }
    c.strokeStyle = '#451a03'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(1000, 560); c.lineTo(1000, 330); c.moveTo(1000, 420); c.lineTo(940, 360); c.moveTo(1000, 380); c.lineTo(1060, 320); c.stroke();
    hills(c, 460, 12, 'rgba(120,53,15,.5)', 1, 0.006);
  };

  const cats = {
    'ভেতরের জায়গা': ['ghor', 'bedroom', 'kitchen', 'classroom', 'hospital', 'party', 'library', 'prison', 'darbar', 'parliament'],
    'প্রকৃতি': ['paddy', 'river', 'park', 'beach', 'forest', 'mountain', 'desert', 'snow', 'space', 'underwater', 'cave', 'playground', 'camp'],
    'গ্রাম-শহর': ['school', 'bazaar', 'rasta', 'gram_rasta', 'city', 'station', 'farm', 'mela', 'stadium', 'ghat', 'harbor'],
    'ইতিহাস': ['fort', 'mughal', 'minar', 'battlefield', 'old_village', 'ahsan', 'ruins', 'mosque', 'castle', 'darbar', 'camp', 'prison'],
    'সমস্যা / সচেতনতা': ['flood', 'traffic', 'factory', 'drought'],
  };
  const names = { darbar: 'রাজদরবার', fort: 'দুর্গ', mughal: 'মুঘল প্রাসাদ', minar: 'শহীদ মিনার (স্মৃতিসৌধ)', battlefield: 'যুদ্ধক্ষেত্র', old_village: 'পুরনো গ্রাম', ahsan: 'নদীর ধারে প্রাসাদ', harbor: 'বন্দর ও জাহাজ', ruins: 'প্রাচীন বিহার', mosque: 'মসজিদ', library: 'পাঠাগার', camp: 'রাতের গোপন ক্যাম্প', prison: 'কারাগার', parliament: 'সংসদ / সভাকক্ষ', stadium: 'স্টেডিয়াম', ghat: 'লঞ্চঘাট', flood: 'বন্যা', traffic: 'যানজট', factory: 'কারখানা ও দূষণ', drought: 'খরা' };
  for (const id in names) FM.BGS.push({ id, name: names[id] });
  FM.BGS.forEach((b) => { b.cats = Object.keys(cats).filter((k) => cats[k].includes(b.id)); b.cat = b.cats[0] || 'অন্যান্য'; });
  FM.BG_CATS = Object.keys(cats);
})(window.FM);
