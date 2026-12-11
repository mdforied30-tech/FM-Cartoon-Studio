/* FM Cartoon Studio - backgrounds (1280x720 canvas space) */
(function (FM) {
  const { rr, ell, circ, poly, rnd } = FM.d;
  const W = 1280, H = 720, PI = Math.PI;

  function lg(c, y0, y1, a, b) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
  function R(c, x, y, w, h, col, r) { rr(c, x, y, w, h, r || 0); c.fillStyle = col; c.fill(); }
  function cloud(c, x, y, s, col) { col = col || '#fff'; circ(c, x, y, 28 * s, col); circ(c, x + 32 * s, y - 14 * s, 36 * s, col); circ(c, x + 68 * s, y, 28 * s, col); R(c, x - 10 * s, y - 2 * s, 90 * s, 28 * s, col, 14 * s); }
  function clouds(c, t, n, y0, col) { for (let i = 0; i < n; i++) cloud(c, ((rnd(i + 3) * 1500 + t * (6 + i * 2)) % 1600) - 150, y0 + rnd(i + 9) * 90, 0.8 + rnd(i) * 0.8, col); }
  function sun(c, x, y, r, col) { col = col || '#fde047'; const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6); g.addColorStop(0, 'rgba(255,240,150,.7)'); g.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); circ(c, x, y, r, col); }
  function hills(c, y, amp, col, off, fr) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 16) c.lineTo(x, y - Math.sin(x * fr + off) * amp - Math.sin(x * fr * 2.3 + off * 2) * amp * 0.4); c.lineTo(W, H); c.closePath(); c.fillStyle = col; c.fill(); }
  function tree(c, x, y, s, col, trunk) { col = col || '#16a34a'; R(c, x - 9 * s, y - 80 * s, 18 * s, 80 * s, trunk || '#7c4a21', 4); circ(c, x, y - 110 * s, 50 * s, col); circ(c, x - 36 * s, y - 84 * s, 36 * s, col); circ(c, x + 36 * s, y - 84 * s, 36 * s, col); }
  function pine(c, x, y, s, col) { R(c, x - 7 * s, y - 20 * s, 14 * s, 20 * s, '#6b4423'); for (let i = 0; i < 3; i++) poly(c, [[x - (60 - i * 14) * s, y - (20 + i * 46) * s], [x + (60 - i * 14) * s, y - (20 + i * 46) * s], [x, y - (80 + i * 46) * s]], col || '#15803d', 0); }
  function palm(c, x, y, s) {
    c.strokeStyle = '#8b5a2b'; c.lineWidth = 14 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 26 * s, y - 100 * s, x + 6 * s, y - 190 * s); c.stroke();
    for (let i = 0; i < 6; i++) { const a = -PI * 0.1 - i * (PI * 0.8 / 5) - 0.15; c.strokeStyle = '#16a34a'; c.lineWidth = 11 * s; c.beginPath(); c.moveTo(x + 6 * s, y - 190 * s); c.quadraticCurveTo(x + 6 * s + Math.cos(a) * 60 * s, y - 190 * s + Math.sin(a) * 50 * s - 20 * s, x + 6 * s + Math.cos(a) * 110 * s, y - 190 * s + Math.sin(a) * 40 * s + 40 * s); c.stroke(); }
    circ(c, x + 2 * s, y - 182 * s, 7 * s, '#78350f');
  }
  function win(c, x, y, w, h, sky) { R(c, x - 6, y - 6, w + 12, h + 12, '#fff', 6); R(c, x, y, w, h, sky || '#bae6fd', 3); R(c, x + w / 2 - 3, y, 6, h, '#fff'); R(c, x, y + h / 2 - 3, w, 6, '#fff'); }
  function house(c, x, y, w, h, wall, roof) { R(c, x, y - h, w, h, wall, 4); poly(c, [[x - 14, y - h], [x + w / 2, y - h - h * 0.45], [x + w + 14, y - h]], roof, 0); R(c, x + w * 0.4, y - h * 0.55, w * 0.2, h * 0.55, '#7c4a21', 3); R(c, x + w * 0.1, y - h * 0.75, w * 0.2, h * 0.25, '#bae6fd', 2); R(c, x + w * 0.7, y - h * 0.75, w * 0.2, h * 0.25, '#bae6fd', 2); }
  function hut(c, x, y, s) { R(c, x - 60 * s, y - 70 * s, 120 * s, 70 * s, '#d6b98c', 3); poly(c, [[x - 80 * s, y - 68 * s], [x, y - 140 * s], [x + 80 * s, y - 68 * s]], '#c2a255', 0); R(c, x - 14 * s, y - 46 * s, 28 * s, 46 * s, '#6b4423', 3); }
  function stars(c, n, t, y1) { for (let i = 0; i < n; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 7); c.fillStyle = 'rgba(255,255,255,' + (0.35 + tw * 0.65) + ')'; c.fillRect(rnd(i) * W, rnd(i + 50) * (y1 || 400), 2 + rnd(i + 9) * 2.5, 2 + rnd(i + 9) * 2.5); } }
  function wave(c, y, amp, col, t, sp) { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin(x * 0.015 + t * sp) * amp); c.lineTo(W, H); c.closePath(); c.fillStyle = col; c.fill(); }
  function floorLines(c, y, n, col) { c.strokeStyle = col; c.lineWidth = 2; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(W / 2 + (i - n / 2) * 40, y); c.lineTo(W / 2 + (i - n / 2) * 260, H); c.stroke(); } }
  function lamp(c, x, y, s) { R(c, x - 4 * s, y - 150 * s, 8 * s, 150 * s, '#374151'); poly(c, [[x - 24 * s, y - 120 * s], [x + 24 * s, y - 120 * s], [x + 14 * s, y - 160 * s], [x - 14 * s, y - 160 * s]], '#fde68a', 0); }
  function balloon(c, x, y, r, col) { ell(c, x, y, r, r * 1.2, col, 0); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y + r * 1.2); c.quadraticCurveTo(x + 8, y + r * 1.9, x - 4, y + r * 2.6); c.stroke(); }

  const BG = {};

  BG.ghor = (c) => {
    R(c, 0, 0, W, 520, '#fde8c8'); R(c, 0, 520, W, 200, '#b9814f'); R(c, 0, 505, W, 22, '#8b5e34');
    c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 160, 527); c.lineTo(i * 160, H); c.stroke(); }
    win(c, 110, 110, 210, 240, '#9fd8ff'); R(c, 80, 96, 44, 280, '#ef4444', 10); R(c, 306, 96, 44, 280, '#ef4444', 10);
    R(c, 540, 110, 160, 120, '#7c4a21', 6); R(c, 552, 122, 136, 96, '#86efac', 4); circ(c, 620, 170, 20, '#fde047'); poly(c, [[552, 218], [600, 160], [640, 218]], '#16a34a', 0);
    R(c, 740, 360, 400, 150, '#6366f1', 34); R(c, 720, 420, 64, 120, '#4f46e5', 22); R(c, 1100, 420, 64, 120, '#4f46e5', 22); R(c, 790, 440, 300, 72, '#818cf8', 20);
    R(c, 1194, 250, 8, 270, '#444'); poly(c, [[1170, 250], [1226, 250], [1212, 200], [1184, 200]], '#fde68a', 0);
    ell(c, 640, 640, 330, 60, 'rgba(239,68,68,.55)', 0);
  };
  BG.bedroom = (c, t) => {
    R(c, 0, 0, W, 530, '#c7d2fe'); R(c, 0, 530, W, 190, '#a16207'); R(c, 0, 520, W, 16, '#78350f');
    win(c, 880, 90, 240, 220, '#1e3a8a'); stars(c, 12, t, 0); c.save(); c.beginPath(); c.rect(880, 90, 240, 220); c.clip(); stars(c, 14, t, 300); circ(c, 1050, 160, 26, '#fef9c3'); c.restore();
    R(c, 100, 330, 480, 190, '#f87171', 24); R(c, 80, 270, 60, 260, '#7c2d12', 10); R(c, 110, 330, 200, 60, '#fff', 24); R(c, 100, 420, 480, 100, '#fecaca', 18);
    R(c, 640, 250, 160, 280, '#92400e', 8); R(c, 650, 262, 66, 256, '#b45309', 4); R(c, 726, 262, 66, 256, '#b45309', 4);
    R(c, 300, 130, 130, 90, '#fde68a', 6); circ(c, 365, 175, 24, '#f97316');
    ell(c, 640, 650, 260, 40, 'rgba(255,255,255,.35)', 0);
  };
  BG.kitchen = (c) => {
    R(c, 0, 0, W, 500, '#fef3c7'); for (let x = 0; x < W; x += 80) for (let y = 160; y < 440; y += 80) R(c, x + 2, y + 2, 76, 76, '#fffbeb', 4);
    R(c, 0, 500, W, 220, '#9ca3af'); R(c, 0, 440, W, 80, '#78350f'); R(c, 0, 430, W, 14, '#d6a46a');
    R(c, 60, 120, 380, 160, '#b45309', 8); R(c, 70, 130, 175, 140, '#d97706', 6); R(c, 255, 130, 175, 140, '#d97706', 6);
    R(c, 860, 200, 260, 240, '#e5e7eb', 12); R(c, 880, 220, 220, 100, '#9ca3af', 8); circ(c, 930, 400, 20, '#111827'); circ(c, 1010, 400, 20, '#111827'); circ(c, 1090, 400, 20, '#111827');
    R(c, 600, 120, 8, 80, '#444'); ell(c, 604, 230, 36, 28, '#6b7280', 3); R(c, 700, 120, 8, 60, '#444'); ell(c, 704, 200, 28, 22, '#9ca3af', 3);
    R(c, 1160, 150, 90, 290, '#f1f5f9', 10); R(c, 1170, 250, 8, 40, '#94a3b8');
  };
  BG.classroom = (c) => {
    R(c, 0, 0, W, 520, '#fef9c3'); R(c, 0, 520, W, 200, '#a8794a'); R(c, 0, 505, W, 20, '#7c4a21');
    R(c, 300, 60, 640, 280, '#8b5a2b', 10); R(c, 316, 76, 608, 248, '#14532d', 6);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(360, 130); c.quadraticCurveTo(420, 100, 480, 140); c.moveTo(360, 200); c.lineTo(560, 200); c.moveTo(360, 250); c.lineTo(500, 250); c.stroke();
    R(c, 300, 336, 640, 12, '#d6a46a'); circ(c, 1080, 130, 52, '#fff'); circ(c, 1080, 130, 44, '#f8fafc'); c.strokeStyle = '#111'; c.lineWidth = 4; c.beginPath(); c.moveTo(1080, 130); c.lineTo(1080, 98); c.moveTo(1080, 130); c.lineTo(1104, 140); c.stroke();
    win(c, 50, 120, 170, 200, '#7dd3fc');
    for (const x of [140, 520, 900]) { R(c, x, 500, 190, 20, '#d6a46a', 4); R(c, x + 12, 520, 12, 90, '#7c4a21'); R(c, x + 166, 520, 12, 90, '#7c4a21'); }
  };
  BG.bazaar = (c, t) => {
    lg(c, 0, 400, '#7dd3fc', '#fef3c7'); clouds(c, t, 3, 40, '#fff');
    R(c, 0, 470, W, 250, '#c9a66b'); for (let i = 0; i < 14; i++) R(c, i * 100 + 4, 470, 2, 250, 'rgba(0,0,0,.08)');
    const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
    for (let i = 0; i < 4; i++) {
      const x = 30 + i * 310;
      R(c, x, 230, 270, 240, '#78350f', 6); R(c, x + 10, 400, 250, 70, '#a16207', 4);
      for (let k = 0; k < 9; k++) poly(c, [[x + k * 30, 230], [x + k * 30 + 30, 230], [x + k * 30 + 30, 290], [x + k * 30 + 15, 306], [x + k * 30, 290]], k % 2 ? '#fff' : cols[i % 5], 0);
      for (let k = 0; k < 6; k++) circ(c, x + 36 + k * 40, 396, 17, ['#ef4444', '#facc15', '#22c55e', '#f97316', '#a3e635', '#fb7185'][(k + i) % 6]);
    }
    c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 190); c.quadraticCurveTo(640, 250, 1280, 190); c.stroke();
    for (let i = 0; i < 16; i++) { const x = i * 80 + 20; const y = 190 + Math.sin(i / 15 * PI) * 30; poly(c, [[x, y], [x + 22, y], [x + 11, y + 28]], cols[i % 5], 0); }
    R(c, 440, 130, 400, 50, '#b91c1c', 10); c.fillStyle = '#fde047'; c.font = 'bold 34px "Hind Siliguri",sans-serif'; c.textAlign = 'center'; c.fillText('বাজার', 640, 166);
  };
  BG.rasta = (c, t) => {
    lg(c, 0, 400, '#93c5fd', '#e0f2fe'); clouds(c, t, 3, 50);
    const hc = ['#94a3b8', '#cbd5e1', '#a1a1aa', '#d6d3d1'];
    for (let i = 0; i < 9; i++) { const h = 150 + rnd(i) * 150; R(c, i * 150 - 10, 460 - h, 140, h, hc[i % 4], 2); for (let y = 460 - h + 16; y < 440; y += 34) for (let x = 8; x < 130; x += 34) R(c, i * 150 - 10 + x, y, 18, 20, rnd(i * 7 + y + x) > 0.4 ? '#fde68a' : '#64748b', 2); }
    R(c, 0, 460, W, 40, '#d6d3d1'); R(c, 0, 500, W, 220, '#4b5563'); R(c, 0, 495, W, 8, '#9ca3af');
    c.fillStyle = '#fde047'; for (let x = -((t * 80) % 160); x < W; x += 160) c.fillRect(x, 620, 90, 8);
    lamp(c, 200, 470, 1.2); lamp(c, 760, 470, 1.2);
  };
  BG.gram_rasta = (c, t) => {
    lg(c, 0, 420, '#7dd3fc', '#fef9c3'); sun(c, 1000, 130, 52); clouds(c, t, 4, 40);
    hills(c, 420, 30, '#86efac', 1, 0.004); hills(c, 470, 24, '#4ade80', 3, 0.006);
    hut(c, 180, 470, 1.3); tree(c, 420, 480, 1); hut(c, 1060, 480, 1.1); palm(c, 900, 490, 1); tree(c, 1200, 500, 0.9);
    c.beginPath(); c.moveTo(500, 470); c.lineTo(780, 470); c.lineTo(1100, H); c.lineTo(140, H); c.closePath(); c.fillStyle = '#d6b98c'; c.fill();
    c.fillStyle = 'rgba(0,0,0,.07)'; for (let i = 0; i < 12; i++) ell(c, 300 + rnd(i) * 700, 520 + rnd(i + 4) * 180, 30, 6, 'rgba(0,0,0,.07)', 0);
  };
  BG.paddy = (c, t) => {
    lg(c, 0, 380, '#38bdf8', '#fef9c3'); sun(c, 220, 140, 56, '#fde68a'); clouds(c, t, 4, 50);
    hills(c, 390, 14, '#65a30d', 2, 0.006); for (let i = 0; i < 7; i++) tree(c, 80 + i * 200 + rnd(i) * 40, 400, 0.5, '#15803d');
    for (let i = 0; i < 9; i++) { const y = 400 + i * 40; R(c, 0, y, W, 42, i % 2 ? '#84cc16' : '#a3e635'); c.strokeStyle = 'rgba(21,128,61,.5)'; c.lineWidth = 2; for (let x = 0; x < W; x += 20) { const sw = Math.sin(t * 2 + x * 0.05 + i) * 4; c.beginPath(); c.moveTo(x, y + 36); c.lineTo(x + sw, y + 18); c.stroke(); } }
    for (let i = 0; i < 4; i++) { const x = ((rnd(i) * 1300 + t * 30) % 1400) - 60, y = 100 + rnd(i + 8) * 120; c.strokeStyle = '#1f2937'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 12, y); c.quadraticCurveTo(x - 6, y - 10 + Math.sin(t * 8 + i) * 6, x, y); c.quadraticCurveTo(x + 6, y - 10 + Math.sin(t * 8 + i) * 6, x + 12, y); c.stroke(); }
  };
  BG.river = (c, t) => {
    lg(c, 0, 380, '#7dd3fc', '#fef3c7'); sun(c, 900, 160, 50); clouds(c, t, 3, 50);
    hills(c, 400, 20, '#4ade80', 1, 0.005); for (let i = 0; i < 6; i++) palm(c, 60 + i * 230, 420, 0.7);
    R(c, 0, 410, W, 310, '#38bdf8'); for (let i = 0; i < 6; i++) wave(c, 440 + i * 50, 6, 'rgba(255,255,255,' + (0.08 + i * 0.01) + ')', t + i, 2);
    const bx = 600 + Math.sin(t * 0.6) * 40, by = 520 + Math.sin(t * 1.5) * 4; poly(c, [[bx - 140, by], [bx + 140, by], [bx + 100, by + 34], [bx - 100, by + 34]], '#7c2d12', 3); c.strokeStyle = '#444'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - 120); c.stroke(); poly(c, [[bx, by - 118], [bx + 80, by - 20], [bx, by - 20]], '#fff', 2);
  };
  BG.park = (c, t) => {
    lg(c, 0, 400, '#7dd3fc', '#e0f2fe'); sun(c, 1100, 110, 44); clouds(c, t, 3, 40);
    R(c, 0, 430, W, 290, '#4ade80'); hills(c, 440, 16, '#22c55e', 4, 0.007);
    for (const x of [100, 330, 1000, 1180]) tree(c, x, 470, 1.1, '#15803d');
    c.beginPath(); c.moveTo(560, 470); c.lineTo(720, 470); c.lineTo(960, H); c.lineTo(320, H); c.closePath(); c.fillStyle = '#e7d3a8'; c.fill();
    R(c, 780, 430, 190, 14, '#7c4a21', 3); R(c, 790, 440, 10, 40, '#444'); R(c, 950, 440, 10, 40, '#444'); R(c, 780, 400, 190, 12, '#a16207', 3);
    for (let i = 0; i < 14; i++) circ(c, 40 + rnd(i) * 1200, 520 + rnd(i + 3) * 190, 5, ['#f472b6', '#fde047', '#fff'][i % 3]);
  };
  BG.playground = (c, t) => {
    lg(c, 0, 400, '#a5f3fc', '#fef9c3'); clouds(c, t, 3, 40); R(c, 0, 440, W, 280, '#86efac');
    poly(c, [[180, 450], [330, 450], [330, 250]], '#ef4444', 3); R(c, 330, 240, 90, 14, '#f59e0b', 3); R(c, 340, 250, 10, 200, '#374151'); R(c, 150, 440, 200, 14, '#9ca3af', 3);
    c.strokeStyle = '#374151'; c.lineWidth = 8; c.beginPath(); c.moveTo(620, 450); c.lineTo(700, 230); c.lineTo(780, 450); c.moveTo(700, 230); c.lineTo(700, 450); c.stroke();
    const sw = Math.sin(t * 2) * 0.35; for (const dx of [-30, 30]) { c.save(); c.translate(700 + dx, 232); c.rotate(sw); c.strokeStyle = '#111'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 130); c.stroke(); R(c, -22, 128, 44, 10, '#3b82f6', 4); c.restore(); }
    ell(c, 1000, 520, 170, 50, '#fde68a', 0); R(c, 880, 500, 240, 12, '#a16207', 4); ell(c, 960, 520, 14, 12, '#ef4444', 0);
    ell(c, 1100, 470, 0.1, 0.1, '#000', 0);
  };
  BG.beach = (c, t) => {
    lg(c, 0, 360, '#38bdf8', '#e0f2fe'); sun(c, 1050, 120, 50); clouds(c, t, 3, 50);
    R(c, 0, 330, W, 160, '#0ea5e9'); wave(c, 400, 10, '#38bdf8', t, 2); wave(c, 440, 12, '#7dd3fc', t + 1, 2.4); wave(c, 480, 10, '#fff', t + 2, 2.8);
    c.beginPath(); c.moveTo(0, 520); for (let x = 0; x <= W; x += 20) c.lineTo(x, 500 + Math.sin(x * 0.01) * 14); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fillStyle = '#fde68a'; c.fill();
    palm(c, 140, 560, 1.2); palm(c, 1150, 580, 1.1);
    R(c, 600, 470, 6, 140, '#7c4a21'); c.beginPath(); c.arc(603, 470, 80, PI, 0); c.closePath(); c.fillStyle = '#ef4444'; c.fill(); c.beginPath(); c.arc(603, 470, 80, PI * 1.33, PI * 1.66); c.lineTo(603, 470); c.fillStyle = '#fff'; c.fill();
  };
  BG.forest = (c, t) => {
    lg(c, 0, 720, '#bbf7d0', '#14532d');
    for (let i = 0; i < 9; i++) { const x = i * 160 + 40; R(c, x, 0, 50, H, 'rgba(20,83,45,.35)'); }
    c.save(); c.globalAlpha = 0.18; for (let i = 0; i < 4; i++) { poly(c, [[300 + i * 250, 0], [380 + i * 250, 0], [200 + i * 250 + Math.sin(t + i) * 20, 600], [100 + i * 250, 600]], '#fef9c3', 0); } c.restore();
    R(c, 0, 520, W, 200, '#3f6212');
    for (let i = 0; i < 7; i++) { const x = 70 + i * 190; R(c, x, 0, 56, 560, '#78350f', 0); R(c, x + 10, 0, 8, 560, 'rgba(0,0,0,.2)'); }
    for (let i = 0; i < 9; i++) { const x = 40 + i * 150; circ(c, x, 460, 60, '#166534'); circ(c, x + 40, 500, 50, '#15803d'); }
    for (let i = 0; i < 10; i++) { circ(c, 60 + rnd(i) * 1150, 620 + rnd(i + 5) * 80, 6, ['#f472b6', '#fde047'][i % 2]); }
  };
  BG.mountain = (c, t) => {
    lg(c, 0, 440, '#60a5fa', '#e0f2fe'); sun(c, 200, 120, 40); clouds(c, t, 3, 60);
    poly(c, [[100, 520], [420, 150], [740, 520]], '#64748b', 0); poly(c, [[330, 250], [420, 150], [510, 250], [450, 230], [420, 260], [380, 230]], '#fff', 0);
    poly(c, [[500, 520], [850, 190], [1200, 520]], '#475569', 0); poly(c, [[760, 270], [850, 190], [940, 270], [880, 250], [850, 285], [810, 250]], '#fff', 0);
    hills(c, 520, 18, '#22c55e', 2, 0.006); R(c, 0, 540, W, 180, '#16a34a'); ell(c, 640, 620, 300, 50, '#38bdf8', 0); for (const x of [100, 260, 1000, 1180]) pine(c, x, 590, 1);
  };
  BG.desert = (c, t) => {
    lg(c, 0, 420, '#fb923c', '#fde68a'); sun(c, 640, 250, 70, '#fff7ed');
    c.beginPath(); c.moveTo(0, 520); for (let x = 0; x <= W; x += 20) c.lineTo(x, 470 + Math.sin(x * 0.006) * 40); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fillStyle = '#fbbf24'; c.fill();
    c.beginPath(); c.moveTo(0, 620); for (let x = 0; x <= W; x += 20) c.lineTo(x, 570 + Math.sin(x * 0.008 + 2) * 36); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fillStyle = '#f59e0b'; c.fill();
    for (const [x, y, s] of [[200, 560, 1], [1080, 600, 1.2]]) { R(c, x - 14 * s, y - 130 * s, 28 * s, 130 * s, '#16a34a', 14 * s); R(c, x - 50 * s, y - 100 * s, 14 * s, 50 * s, '#16a34a', 7 * s); R(c, x - 50 * s, y - 60 * s, 40 * s, 14 * s, '#16a34a', 7 * s); R(c, x + 36 * s, y - 120 * s, 14 * s, 50 * s, '#16a34a', 7 * s); R(c, x + 6 * s, y - 80 * s, 40 * s, 14 * s, '#16a34a', 7 * s); }
  };
  BG.snow = (c, t) => {
    lg(c, 0, 420, '#bfdbfe', '#f1f5f9'); hills(c, 430, 26, '#e2e8f0', 1, 0.005); R(c, 0, 500, W, 220, '#f8fafc'); hills(c, 520, 18, '#fff', 4, 0.007);
    for (const x of [120, 330, 980, 1150]) pine(c, x, 520, 1.2, '#166534'); for (const x of [120, 330, 980, 1150]) ell(c, x, 430, 46, 16, '#fff', 0);
    c.beginPath(); c.arc(640, 560, 120, PI, 0); c.closePath(); c.fillStyle = '#e0f2fe'; c.fill(); c.strokeStyle = '#94a3b8'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.arc(640, 560, 40, PI, 0); c.fillStyle = '#1e293b'; c.fill();
  };
  BG.space = (c, t) => {
    lg(c, 0, H, '#020617', '#312e81'); stars(c, 90, t, 640);
    circ(c, 220, 170, 80, '#f97316'); c.strokeStyle = 'rgba(253,186,116,.8)'; c.lineWidth = 8; c.beginPath(); c.ellipse(220, 170, 130, 26, -0.3, 0, PI * 2); c.stroke();
    circ(c, 1050, 130, 50, '#38bdf8'); circ(c, 1035, 118, 14, 'rgba(255,255,255,.35)'); circ(c, 800, 300, 22, '#e5e7eb');
    c.beginPath(); c.arc(640, 1050, 520, 0, PI * 2); c.fillStyle = '#94a3b8'; c.fill(); for (const [x, y, r] of [[300, 580, 36], [700, 540, 26], [1000, 600, 44]]) ell(c, x, y, r, r * 0.4, '#64748b', 0);
  };
  BG.underwater = (c, t) => {
    lg(c, 0, H, '#38bdf8', '#0c4a6e'); c.save(); c.globalAlpha = 0.15; for (let i = 0; i < 5; i++) poly(c, [[200 + i * 240, 0], [280 + i * 240, 0], [200 + i * 240 + Math.sin(t + i) * 30, 560], [60 + i * 240, 560]], '#fff', 0); c.restore();
    R(c, 0, 600, W, 120, '#fde68a');
    for (let i = 0; i < 10; i++) { const x = 40 + i * 130; c.strokeStyle = '#16a34a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 640); c.bezierCurveTo(x + Math.sin(t * 2 + i) * 20, 580, x - Math.sin(t * 2 + i) * 20, 520, x + Math.sin(t * 2 + i) * 14, 470); c.stroke(); }
    for (const [x, col] of [[300, '#f472b6'], [800, '#fb923c'], [1100, '#c084fc']]) { for (let k = 0; k < 4; k++) circ(c, x + (k - 1.5) * 22, 620 - (k % 2) * 14, 18, col); }
    for (let i = 0; i < 4; i++) { const x = ((t * (40 + i * 20) + i * 320) % 1500) - 100, y = 160 + i * 110; ell(c, x, y, 30, 16, ['#fbbf24', '#f87171', '#a78bfa', '#34d399'][i], 2.5); poly(c, [[x - 26, y], [x - 48, y - 14], [x - 48, y + 14]], ['#fbbf24', '#f87171', '#a78bfa', '#34d399'][i], 2.5); circ(c, x + 14, y - 3, 3, '#000'); }
    for (let i = 0; i < 20; i++) { const y = 700 - ((t * (30 + rnd(i) * 40) + rnd(i + 2) * 700) % 720); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.arc(60 + rnd(i + 7) * 1160, y, 4 + rnd(i) * 7, 0, PI * 2); c.stroke(); }
  };
  BG.city = (c, t) => {
    lg(c, 0, 520, '#312e81', '#fb923c'); sun(c, 640, 400, 60, '#fecaca'); stars(c, 30, t, 220);
    for (let i = 0; i < 16; i++) { const h = 120 + rnd(i) * 300, x = i * 84 - 20; R(c, x, 560 - h, 78, h + 200, i % 2 ? '#1e1b4b' : '#312e81'); for (let y = 560 - h + 12; y < 540; y += 26) for (let k = 0; k < 3; k++) R(c, x + 10 + k * 22, y, 12, 14, rnd(i * 30 + y + k) > 0.45 ? '#fde68a' : '#3730a3'); }
    R(c, 0, 600, W, 120, '#1f2937'); c.fillStyle = '#fde047'; for (let x = -((t * 60) % 140); x < W; x += 140) c.fillRect(x, 660, 80, 8);
  };
  BG.hospital = (c) => {
    R(c, 0, 0, W, 520, '#e0f2fe'); R(c, 0, 520, W, 200, '#e5e7eb'); R(c, 0, 505, W, 18, '#94a3b8');
    R(c, 540, 60, 200, 200, '#fff', 20); R(c, 620, 90, 40, 140, '#ef4444', 6); R(c, 570, 140, 140, 40, '#ef4444', 6);
    R(c, 100, 330, 380, 40, '#f8fafc', 10); R(c, 100, 370, 380, 130, '#93c5fd', 10); R(c, 80, 280, 36, 230, '#64748b', 8); R(c, 460, 310, 36, 200, '#64748b', 8); R(c, 120, 300, 130, 40, '#fff', 14);
    R(c, 850, 120, 300, 200, '#bae6fd', 6); R(c, 850, 120, 6, 200, '#fff'); R(c, 1000, 120, 6, 200, '#fff'); R(c, 1144, 120, 6, 200, '#fff');
    R(c, 880, 330, 8, 190, '#9ca3af'); R(c, 870, 330, 28, 60, '#fecaca', 8);
  };
  BG.station = (c, t) => {
    lg(c, 0, 400, '#7dd3fc', '#e0f2fe'); clouds(c, t, 3, 50);
    R(c, 0, 440, W, 40, '#a8a29e'); R(c, 0, 480, W, 240, '#78716c'); R(c, 0, 600, W, 120, '#d6d3d1');
    for (let x = 0; x < W; x += 60) R(c, x, 650, 40, 14, '#57534e');
    c.strokeStyle = '#374151'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 640); c.lineTo(W, 640); c.moveTo(0, 670); c.lineTo(W, 670); c.stroke();
    const tx = ((t * 80) % 1600) - 300; R(c, tx, 330, 420, 150, '#dc2626', 14); R(c, tx, 400, 420, 18, '#fde047'); for (let i = 0; i < 5; i++) R(c, tx + 20 + i * 78, 350, 54, 44, '#bae6fd', 6); R(c, tx + 420, 380, 70, 100, '#991b1b', 10);
    R(c, 100, 200, 300, 60, '#1e3a8a', 8); c.fillStyle = '#fff'; c.font = 'bold 32px "Hind Siliguri",sans-serif'; c.textAlign = 'center'; c.fillText('স্টেশন', 250, 242); R(c, 120, 260, 10, 220, '#444'); R(c, 370, 260, 10, 220, '#444');
  };
  BG.farm = (c, t) => {
    lg(c, 0, 400, '#7dd3fc', '#fef9c3'); sun(c, 1100, 110, 46); clouds(c, t, 3, 50);
    hills(c, 420, 24, '#86efac', 1, 0.005); R(c, 0, 470, W, 250, '#65a30d');
    R(c, 160, 270, 300, 220, '#b91c1c', 6); poly(c, [[140, 280], [310, 170], [480, 280]], '#7f1d1d', 0); R(c, 250, 360, 120, 130, '#fef2f2', 4); poly(c, [[250, 360], [370, 490]], 'transparent', 0); c.strokeStyle = '#b91c1c'; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 360); c.lineTo(370, 490); c.moveTo(370, 360); c.lineTo(250, 490); c.stroke();
    R(c, 560, 420, 30, 80, '#a16207'); for (let x = 560; x < 1280; x += 90) { R(c, x, 450, 12, 80, '#a16207'); } R(c, 560, 470, 720, 10, '#a16207'); R(c, 560, 500, 720, 10, '#a16207');
    circ(c, 900, 540, 40, '#fbbf24'); R(c, 860, 540, 80, 40, '#fbbf24'); tree(c, 1180, 470, 1);
  };
  BG.cave = (c, t) => {
    lg(c, 0, H, '#1c1917', '#44403c'); for (let i = 0; i < 12; i++) poly(c, [[i * 110, 0], [i * 110 + 60, 0], [i * 110 + 30, 80 + rnd(i) * 160]], '#292524', 0);
    R(c, 0, 560, W, 160, '#292524');
    for (const [x, col] of [[200, '#22d3ee'], [1050, '#f472b6'], [640, '#a78bfa']]) { for (let k = 0; k < 3; k++) poly(c, [[x + k * 26 - 20, 580], [x + k * 26 - 8, 580 - 70 - k * 20], [x + k * 26 + 6, 580]], col, 0); }
    const fl = 0.8 + Math.sin(t * 9) * 0.2; const g = c.createRadialGradient(640, 330, 10, 640, 330, 340 * fl); g.addColorStop(0, 'rgba(253,186,116,.75)'); g.addColorStop(1, 'rgba(253,186,116,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    R(c, 632, 340, 16, 120, '#78350f'); poly(c, [[640, 250 + (1 - fl) * 30], [616, 340], [664, 340]], '#f97316', 0); poly(c, [[640, 285], [628, 340], [652, 340]], '#fde047', 0);
  };
  BG.castle = (c, t) => {
    lg(c, 0, 440, '#60a5fa', '#fde68a'); sun(c, 1100, 130, 46); clouds(c, t, 3, 50);
    R(c, 0, 520, W, 200, '#4ade80'); R(c, 380, 260, 520, 280, '#a8a29e', 4); for (const x of [320, 480, 700, 860]) { R(c, x, 170, 100, 380, '#9ca3af', 3); poly(c, [[x - 10, 170], [x + 50, 70], [x + 110, 170]], '#dc2626', 0); R(c, x + 34, 230, 32, 50, '#1f2937', 14); }
    for (let x = 380; x < 900; x += 52) R(c, x, 240, 30, 30, '#a8a29e'); c.beginPath(); c.moveTo(570, 540); c.lineTo(570, 440); c.arc(640, 440, 70, PI, 0); c.lineTo(710, 540); c.closePath(); c.fillStyle = '#78350f'; c.fill();
    R(c, 0, 620, W, 100, '#38bdf8'); wave(c, 640, 6, '#7dd3fc', t, 2);
    R(c, 300, 40, 4, 50, '#444'); const fw = Math.sin(t * 3) * 6; poly(c, [[304, 44], [352, 56 + fw], [304, 70]], '#fde047', 0);
  };
  BG.party = (c, t) => {
    R(c, 0, 0, W, 520, '#fbcfe8'); R(c, 0, 520, W, 200, '#a78bfa'); R(c, 0, 508, W, 16, '#7c3aed');
    const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    for (let i = 0; i < 12; i++) balloon(c, 60 + i * 105, 120 + Math.sin(t * 1.5 + i) * 10 + (i % 3) * 40, 28, cols[i % 6]);
    R(c, 300, 40, 680, 70, '#facc15', 12); c.fillStyle = '#b91c1c'; c.font = 'bold 40px "Hind Siliguri",sans-serif'; c.textAlign = 'center'; c.fillText('শুভ জন্মদিন!', 640, 90);
    R(c, 420, 440, 440, 20, '#fff', 4); R(c, 440, 460, 12, 100, '#7c4a21'); R(c, 828, 460, 12, 100, '#7c4a21'); R(c, 540, 380, 200, 62, '#f9a8d4', 8); R(c, 560, 330, 160, 52, '#fde68a', 8); for (let i = 0; i < 3; i++) { R(c, 596 + i * 40, 296, 8, 34, '#60a5fa', 2); poly(c, [[600 + i * 40, 280 + Math.sin(t * 8 + i) * 2], [592 + i * 40, 298], [608 + i * 40, 298]], '#f97316', 0); }
    for (let i = 0; i < 40; i++) { const x = rnd(i) * W, y = (rnd(i + 3) * 720 + t * 40) % 720; R(c, x, y, 8, 5, cols[i % 6], 1); }
  };
  BG.school = (c, t) => {
    lg(c, 0, 400, '#7dd3fc', '#e0f2fe'); sun(c, 1120, 110, 42); clouds(c, t, 3, 50);
    R(c, 0, 480, W, 240, '#4ade80'); R(c, 0, 600, W, 120, '#d6d3d1');
    R(c, 200, 230, 700, 260, '#f59e0b', 4); R(c, 180, 215, 740, 24, '#b45309', 4); for (let i = 0; i < 6; i++) win(c, 240 + i * 108, 280, 70, 80, '#7dd3fc'); R(c, 520, 380, 100, 110, '#7c2d12', 6);
    R(c, 100, 120, 6, 370, '#444'); const w = Math.sin(t * 4) * 5; poly(c, [[106, 124], [220, 136 + w], [220, 186 + w], [106, 190]], '#16a34a', 0); circ(c, 160, 160, 18, '#dc2626');
    tree(c, 1050, 500, 1.1);
  };
  BG.mela = (c, t) => {
    lg(c, 0, 520, '#1e1b4b', '#c026d3'); stars(c, 40, t, 300);
    R(c, 0, 560, W, 160, '#44403c'); const cx = 400, cy = 300, r = 200;
    c.strokeStyle = '#f472b6'; c.lineWidth = 8; c.beginPath(); c.arc(cx, cy, r, 0, PI * 2); c.stroke(); c.lineWidth = 4;
    for (let i = 0; i < 8; i++) { const a = t * 0.5 + i * PI / 4; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.stroke(); R(c, cx + Math.cos(a) * r - 18, cy + Math.sin(a) * r - 4, 36, 30, ['#fde047', '#22d3ee', '#4ade80', '#fb923c'][i % 4], 6); }
    poly(c, [[cx - 80, 570], [cx, cy], [cx + 80, 570]], 'rgba(0,0,0,0)', 0); c.strokeStyle = '#a1a1aa'; c.lineWidth = 10; c.beginPath(); c.moveTo(cx - 90, 570); c.lineTo(cx, cy); c.lineTo(cx + 90, 570); c.stroke();
    for (let i = 0; i < 3; i++) { const x = 800 + i * 150; R(c, x, 400, 120, 160, ['#ef4444', '#f59e0b', '#3b82f6'][i], 6); poly(c, [[x - 10, 400], [x + 60, 340], [x + 130, 400]], '#fde047', 0); for (let k = 0; k < 5; k++) circ(c, x + 14 + k * 23, 420, 5, '#fff'); }
    for (let i = 0; i < 14; i++) circ(c, 40 + i * 90, 560 - 4, 4, ['#fde047', '#22d3ee', '#f472b6'][i % 3]);
  };

  FM.BGS = [
    ['ghor', 'ঘর (বসার ঘর)'], ['bedroom', 'শোবার ঘর'], ['kitchen', 'রান্নাঘর'], ['classroom', 'ক্লাসরুম'], ['school', 'স্কুল'],
    ['bazaar', 'বাজার'], ['rasta', 'শহরের রাস্তা'], ['gram_rasta', 'গ্রামের রাস্তা'], ['paddy', 'ধানক্ষেত'], ['river', 'নদী'],
    ['park', 'পার্ক'], ['playground', 'খেলার মাঠ'], ['beach', 'সমুদ্র সৈকত'], ['forest', 'জঙ্গল'], ['mountain', 'পাহাড়'],
    ['desert', 'মরুভূমি'], ['snow', 'বরফের দেশ'], ['space', 'মহাকাশ'], ['underwater', 'পানির নিচে'], ['city', 'শহর (সন্ধ্যা)'],
    ['hospital', 'হাসপাতাল'], ['station', 'রেল স্টেশন'], ['farm', 'খামার'], ['cave', 'গুহা'], ['castle', 'রাজবাড়ি'],
    ['party', 'জন্মদিনের পার্টি'], ['mela', 'মেলা'],
  ].map(([id, name]) => ({ id, name }));

  FM.drawBG = function (c, id, t) {
    c.save();
    c.beginPath(); c.rect(0, 0, W, H); c.clip();
    if (FM.customs && FM.customs[id]) FM.drawCustomBG(c, FM.customs[id]); else (BG[id] || BG.ghor)(c, t || 0);
    c.restore();
  };
  FM.W = W; FM.Hh = H; FM.BGW = W; FM.BGH = H; FM.BGfn = BG;
  FM.bgh = { lg, R, cloud, clouds, sun, hills, tree, pine, palm, win, house, hut, stars, wave, lamp, balloon, floorLines };
})(window.FM);
