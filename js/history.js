/* FM Cartoon Studio - ইতিহাস character, পোশাক, হাতের জিনিস, custom (AI) character */
(function (FM) {
  const { ell, circ, poly, box, fs, OUT } = FM.d;
  const PI = Math.PI;
  const HH = (o) => Object.assign({ kind: 'human', skin: '#d9a066', shirt: '#3b82f6', pants: '#1f2937', hair: 'short', hc: '#1d1d1d', cat: 'ইতিহাস' }, o);

  FM.CHARS.push(
    HH({ id: 'king', name: 'রাজা', shirt: '#991b1b', long: true, trim: '#facc15', hat: 'crown', hold: 'scepter', extra: ['mustache', 'medals'], cape: '#7f1d1d' }),
    HH({ id: 'queen', name: 'রানী', skin: '#e0ac80', shirt: '#7e22ce', long: true, trim: '#facc15', hat: 'crown', hair: 'long', hc: '#111', cape: '#581c87' }),
    HH({ id: 'nawab', name: 'নবাব', shirt: '#0f766e', long: true, trim: '#facc15', hat: 'turban', hatc: '#facc15', extra: ['mustache', 'medals'], cape: '#134e4a' }),
    HH({ id: 'begum', name: 'বেগম', skin: '#e0ac80', shirt: '#be185d', long: true, trim: '#facc15', hat: 'pallu', hatc: '#fbbf24', hair: 'bun' }),
    HH({ id: 'sipahi', name: 'সিপাহী (মধ্যযুগ)', shirt: '#9ca3af', armor: true, pants: '#7f1d1d', hat: 'turban', hatc: '#dc2626', hold: 'sword', extra: ['mustache'] }),
    HH({ id: 'knight', name: 'যোদ্ধা (বর্ম)', skin: '#f1c9a5', shirt: '#cbd5e1', armor: true, pants: '#64748b', hat: 'knight', hold: 'sword' }),
    HH({ id: 'general', name: 'সেনাপতি', shirt: '#365314', coat: true, pants: '#365314', hat: 'general', extra: ['mustache', 'medals'], hc: '#444' }),
    HH({ id: 'soldier', name: 'সৈনিক', shirt: '#4d7c0f', pants: '#3f6212', hat: 'helmet', hold: 'rifle', extra: ['belt'] }),
    HH({ id: 'colonial', name: 'ঔপনিবেশিক কর্মকর্তা', skin: '#f1c9a5', shirt: '#b91c1c', coat: true, pants: '#f8fafc', hat: 'pith', extra: ['mustache', 'medals'], hc: '#a16207' }),
    HH({ id: 'freedom_fighter', name: 'মুক্তিযোদ্ধা', skin: '#c98d56', shirt: '#65a30d', pants: '#a16207', hat: 'gamchha', hold: 'rifle', extra: ['belt'] }),
    HH({ id: 'freedom_fighter_f', name: 'নারী মুক্তিযোদ্ধা', skin: '#e0ac80', shirt: '#16a34a', pants: '#334155', hair: 'long', hc: '#111', hat: 'gamchha', hold: 'rifle', extra: ['belt'] }),
    HH({ id: 'villager_f', name: 'গ্রামের নারী', skin: '#c98d56', shirt: '#dc2626', dress: true, hat: 'pallu', hatc: '#dc2626', hair: 'bun' }),
    HH({ id: 'villager_m', name: 'গ্রামের পুরুষ', skin: '#c98d56', shirt: '#e5e7eb', pants: '#1d4ed8' }),
    HH({ id: 'fisherman', name: 'জেলে', skin: '#c98d56', shirt: '#0e7490', pants: '#475569', hat: 'straw' }),
    HH({ id: 'boatman', name: 'মাঝি', skin: '#b5773f', shirt: '#a8a29e', pants: '#1e3a8a', hat: 'gamchha', hold: 'oar' }),
    HH({ id: 'scholar', name: 'আলেম / পণ্ডিত', shirt: '#f1f5f9', long: true, hat: 'turban', hatc: '#f8fafc', extra: ['longbeard', 'glasses'], hold: 'book', hc: '#e5e7eb', brow: '#9ca3af' }),
    HH({ id: 'merchant', name: 'সওদাগর (ব্যবসায়ী)', shirt: '#b45309', long: true, trim: '#fde68a', hat: 'turban', hatc: '#16a34a', extra: ['mustache'], hold: 'scroll' }),
    HH({ id: 'monk', name: 'সন্ন্যাসী / ভিক্ষু', skin: '#c98d56', shirt: '#f97316', long: true, hair: 'bald', hold: 'staff' }),
    HH({ id: 'worker', name: 'শ্রমিক', shirt: '#78716c', pants: '#1e293b', hat: 'hardhat', extra: ['mustache'] }),
    HH({ id: 'poet', name: 'কবি', shirt: '#fde68a', long: true, extra: ['glasses'], hold: 'book', hc: '#e5e7eb', brow: '#9ca3af' }),
    HH({ id: 'leader', name: 'নেতা (বক্তা)', shirt: '#f8fafc', pants: '#111827', extra: ['glasses'], hold: 'mic' })
  );

  /* custom (AI) character lookup */
  const baseLookup = FM.charById;
  FM.charById = (id) => {
    const f = FM.CHARS.find((x) => x.id === id);
    if (f) return f;
    const cu = FM.customs && FM.customs[id];
    if (cu && cu.type === 'char') return { id, name: cu.name, kind: 'custom', cat: 'আমার তৈরি', img: cu.img, voice: 'Puck' };
    return FM.CHARS[0];
  };

  /* ----- পোশাক ----- */
  FM.bodyStyle = (c, ch) => {
    if (ch.kind !== 'human') return false;
    if (ch.long) {
      poly(c, [[-34, -125], [34, -125], [46, -16], [-46, -16]], ch.shirt, 3);
      if (ch.trim) { box(c, -46, -26, 92, 9, ch.trim, 0, 0); poly(c, [[-7, -125], [7, -125], [7, -26], [-7, -26]], ch.trim, 0); }
      return true;
    }
    if (ch.armor) {
      box(c, -36, -126, 72, 76, ch.shirt, 16, 3);
      c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2;
      for (let y = -108; y < -64; y += 16) { c.beginPath(); c.moveTo(-34, y); c.lineTo(34, y); c.stroke(); }
      circ(c, -38, -116, 12, ch.shirt, 3); circ(c, 38, -116, 12, ch.shirt, 3); box(c, -36, -72, 72, 10, '#7c4a21', 3, 2);
      return true;
    }
    if (ch.coat) {
      box(c, -36, -126, 72, 76, ch.shirt, 16, 3);
      poly(c, [[-13, -126], [13, -126], [0, -98]], '#f8fafc', 2);
      for (let i = 0; i < 3; i++) circ(c, 0, -94 + i * 13, 3.5, '#fde047');
      box(c, -36, -78, 72, 8, '#451a03', 2, 0);
      return true;
    }
    return false;
  };
  FM.torsoMore = (c, ch) => {
    const ex = ch.extra || [];
    if (ex.includes('medals')) { circ(c, -18, -106, 5.5, '#fbbf24', 1.5); circ(c, -6, -100, 5.5, '#ef4444', 1.5); circ(c, 8, -106, 5.5, '#fbbf24', 1.5); poly(c, [[16, -118], [26, -118], [21, -100]], '#2563eb', 1.5); }
    if (ex.includes('belt')) { box(c, -36, -76, 72, 9, '#451a03', 2, 2); box(c, -6, -78, 12, 13, '#fbbf24', 2, 1.5); }
  };
  FM.capeBack = (c, ch, t) => {
    if (!ch.cape) return;
    const sw = Math.sin(t * 2) * 5;
    poly(c, [[-40, -124], [40, -124], [64 + sw, -6], [-64 - sw, -6]], ch.cape, 3);
  };
  FM.faceMore = (c, ch) => {
    if ((ch.extra || []).includes('longbeard')) {
      c.beginPath(); c.moveTo(-34, -152); c.quadraticCurveTo(-40, -98, 0, -80); c.quadraticCurveTo(40, -98, 34, -152); c.quadraticCurveTo(0, -128, -34, -152); c.closePath(); fs(c, ch.hc, 3);
    }
  };
  FM.extraHat = (c, ch) => {
    const h = ch.hat, col = ch.hatc;
    if (h === 'crown') {
      poly(c, [[-30, -206], [-30, -234], [-15, -218], [0, -240], [15, -218], [30, -234], [30, -206]], '#facc15', 3);
      circ(c, 0, -216, 5, '#ef4444', 1.5); circ(c, -18, -212, 4, '#3b82f6', 1.5); circ(c, 18, -212, 4, '#22c55e', 1.5);
    } else if (h === 'turban') {
      ell(c, 0, -200, 50, 27, col || '#dc2626', 3);
      c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2; for (let i = -1; i <= 1; i++) { c.beginPath(); c.arc(0, -196, 36 + i * 8, PI * 1.1, PI * 1.9); c.stroke(); }
      circ(c, 0, -210, 6, '#fde047', 2); poly(c, [[0, -214], [-4, -236], [6, -222]], '#fde68a', 1.5);
    } else if (h === 'helmet') {
      c.beginPath(); c.arc(0, -188, 49, PI, 0); c.closePath(); fs(c, '#4d7c0f', 3); box(c, -52, -190, 104, 9, '#3f6212', 4, 3);
    } else if (h === 'pith') {
      c.beginPath(); c.arc(0, -192, 46, PI, 0); c.closePath(); fs(c, '#ffffff', 3); ell(c, 0, -190, 62, 10, '#f1f5f9', 3);
    } else if (h === 'knight') {
      c.beginPath(); c.arc(0, -186, 50, PI, 0); c.closePath(); fs(c, '#cbd5e1', 3);
      box(c, -53, -190, 14, 58, '#cbd5e1', 6, 3); box(c, 39, -190, 14, 58, '#cbd5e1', 6, 3); box(c, -3, -190, 6, 36, '#94a3b8', 2, 2);
      ell(c, 0, -240, 9, 22, '#dc2626', 2);
    } else if (h === 'gamchha') {
      box(c, -46, -198, 92, 14, '#dc2626', 6, 2.5); c.strokeStyle = '#fff'; c.lineWidth = 2;
      for (let i = -36; i <= 36; i += 12) { c.beginPath(); c.moveTo(i, -197); c.lineTo(i, -185); c.stroke(); }
    } else if (h === 'hardhat') {
      c.beginPath(); c.arc(0, -190, 48, PI, 0); c.closePath(); fs(c, '#facc15', 3); box(c, -54, -192, 108, 9, '#eab308', 4, 3); box(c, -6, -222, 12, 30, '#eab308', 2, 0);
    } else if (h === 'general') {
      box(c, -40, -222, 80, 34, '#365314', 8, 3); ell(c, 0, -188, 52, 8, '#111827', 3); circ(c, 0, -206, 7, '#fbbf24', 2);
    } else if (h === 'pallu') {
      c.beginPath(); c.moveTo(-52, -150); c.arc(0, -166, 53, PI * 0.92, PI * 2.08); c.lineTo(58, -104); c.quadraticCurveTo(0, -116, -58, -104); c.closePath();
      c.moveTo(35, -158); c.ellipse(0, -158, 35, 34, 0, 0, PI * 2);
      c.fillStyle = col || '#dc2626'; c.fill('evenodd'); c.lineWidth = 3; c.strokeStyle = OUT; c.lineJoin = 'round'; c.stroke();
    }
  };

  /* ----- হাতের জিনিস ----- */
  FM.HOLDS = { none: 'কিছু না', sword: 'তলোয়ার', rifle: 'রাইফেল', flag: 'পতাকা', torch: 'মশাল', scroll: 'ফরমান (স্ক্রল)', staff: 'লাঠি', scepter: 'রাজদণ্ড', oar: 'দাঁড়', book: 'বই', mic: 'মাইক' };
  FM.drawHold = (c, type, hx, hy, t) => {
    c.save(); c.translate(hx, hy);
    switch (type) {
      case 'sword': c.rotate(-0.35); box(c, -3, -100, 6, 92, '#e5e7eb', 2, 2); poly(c, [[-3, -100], [3, -100], [0, -112]], '#e5e7eb', 2); box(c, -12, -10, 24, 6, '#92400e', 2, 2); box(c, -3, -6, 6, 16, '#451a03', 2, 0); break;
      case 'rifle': c.rotate(-0.7); box(c, -4, -70, 8, 110, '#7c4a21', 3, 2); box(c, -2.5, -104, 5, 40, '#374151', 1, 1.5); break;
      case 'flag': {
        box(c, -2.5, -150, 5, 175, '#d1d5db', 2, 2);
        const x0 = 2, y0 = -148, w = 100, h = 60;
        c.beginPath(); c.moveTo(x0, y0);
        for (let i = 0; i <= w; i += 10) c.lineTo(x0 + i, y0 + Math.sin(t * 6 + i * 0.08) * 4);
        for (let i = w; i >= 0; i -= 10) c.lineTo(x0 + i, y0 + h + Math.sin(t * 6 + i * 0.08) * 4);
        c.closePath(); fs(c, '#006a4e', 2.5); circ(c, x0 + w * 0.45, y0 + h / 2, 17, '#f42a41'); break;
      }
      case 'torch': { c.rotate(-0.15); box(c, -4, -60, 8, 70, '#7c4a21', 2, 2); const f = Math.sin(t * 12); ell(c, 0, -74, 11, 17 + f * 3, '#f97316', 2); ell(c, 0, -72, 6, 10 + f * 2, '#fde047', 0); break; }
      case 'scroll': c.rotate(-0.5); box(c, -26, -12, 52, 24, '#fef3c7', 10, 2); ell(c, -26, 0, 6, 12, '#d6b98c', 2); ell(c, 26, 0, 6, 12, '#d6b98c', 2); break;
      case 'staff': box(c, -3, -130, 6, 140, '#7c4a21', 2, 2); break;
      case 'scepter': box(c, -3, -110, 6, 120, '#facc15', 2, 2); circ(c, 0, -117, 10, '#ef4444', 2); break;
      case 'oar': c.rotate(-0.2); box(c, -3, -130, 6, 150, '#7c4a21', 2, 2); ell(c, 0, -138, 12, 24, '#a16207', 2); break;
      case 'book': c.rotate(-0.2); box(c, -18, -26, 36, 28, '#2563eb', 3, 2); box(c, -15, -23, 30, 22, '#fff', 2, 1); break;
      case 'mic': c.rotate(-0.3); box(c, -3, -34, 6, 36, '#374151', 2, 2); circ(c, 0, -41, 9, '#9ca3af', 2); break;
    }
    c.restore();
  };

  /* ----- AI দিয়ে বানানো character ----- */
  FM.drawCustomChar = (c, ch, p) => {
    const img = ch.img; if (!img) return;
    const t = p.t || 0, act = p.act || 'idle', sc = p.s || 1, m = p.mouth || 0;
    let bob = 0, sway = 0, jump = 0;
    switch (act) {
      case 'walk': bob = -Math.abs(Math.sin(t * 7)) * 8; sway = Math.sin(t * 7) * 0.05; break;
      case 'run': bob = -Math.abs(Math.sin(t * 12)) * 14; sway = 0.1 + Math.sin(t * 12) * 0.05; break;
      case 'jump': jump = -Math.abs(Math.sin(t * 4)) * 80; break;
      case 'dance': sway = Math.sin(t * 5) * 0.13; bob = -Math.abs(Math.sin(t * 5)) * 12; break;
      case 'wave': sway = Math.sin(t * 9) * 0.04; break;
      case 'clap': bob = Math.abs(Math.sin(t * 12)) * -4; break;
      default: bob = Math.sin(t * 2.2) * 3;
    }
    const Hh = 250, Ww = (img.width / img.height) * Hh;
    c.save(); c.translate(p.x, p.y); c.scale(p.flip ? -sc : sc, sc);
    ell(c, 0, 2, Math.min(70, Ww * 0.35), 11, 'rgba(0,0,0,.2)', 0);
    c.translate(0, bob + jump); c.rotate(sway); c.scale(1 - m * 0.015, 1 + m * 0.045);
    c.drawImage(img, -Ww / 2, -Hh, Ww, Hh);
    c.restore();
  };

  FM.CHAR_VOICE = {
    boy: ['Puck', 'cheerful'], girl: ['Leda', 'cheerful'], dad: ['Orus', 'normal'], mom: ['Sulafat', 'calm'], grandpa: ['Algenib', 'wise'], grandma: ['Gacrux', 'wise'],
    baby: ['Sadachbia', 'excited'], teacher: ['Charon', 'serious'], doctor: ['Rasalgethi', 'calm'], police: ['Alnilam', 'serious'], farmer: ['Zubenelgenubi', 'normal'],
    shopkeeper: ['Achird', 'cheerful'], chef: ['Fenrir', 'excited'], student: ['Aoede', 'cheerful'],
    cat: ['Callirrhoe', 'cheerful'], dog: ['Sadachbia', 'excited'], rabbit: ['Autonoe', 'cheerful'], bear: ['Algenib', 'calm'], panda: ['Umbriel', 'calm'], lion: ['Alnilam', 'proud'],
    monkey: ['Fenrir', 'excited'], tiger: ['Orus', 'proud'], elephant: ['Umbriel', 'calm'], cow: ['Vindemiatrix', 'calm'],
    robot: ['Iapetus', 'normal'], alien: ['Enceladus', 'cheerful'], monster: ['Algenib', 'dramatic'], ghost: ['Enceladus', 'whisper'],
    king: ['Alnilam', 'royal'], queen: ['Gacrux', 'royal'], nawab: ['Algieba', 'royal'], begum: ['Despina', 'royal'], sipahi: ['Schedar', 'serious'], knight: ['Orus', 'proud'],
    general: ['Alnilam', 'serious'], soldier: ['Schedar', 'serious'], colonial: ['Rasalgethi', 'serious'], freedom_fighter: ['Orus', 'proud'], freedom_fighter_f: ['Kore', 'proud'],
    villager_f: ['Vindemiatrix', 'calm'], villager_m: ['Zubenelgenubi', 'normal'], fisherman: ['Achird', 'normal'], boatman: ['Umbriel', 'normal'], scholar: ['Sadaltager', 'wise'],
    merchant: ['Algieba', 'normal'], monk: ['Iapetus', 'calm'], worker: ['Schedar', 'normal'], poet: ['Charon', 'storytelling'], leader: ['Fenrir', 'proud'],
  };
  FM.charVoice = (id) => { const v = FM.CHAR_VOICE[id]; return v ? { voice: v[0], tone: v[1] } : { voice: 'Puck', tone: 'normal' }; };
})(window.FM);
