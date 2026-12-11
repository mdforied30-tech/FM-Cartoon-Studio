/* FM Cartoon Studio - বিশ্ব ইতিহাস / রহস্য character, টুপি, হাতের জিনিস */
(function (FM) {
  const { ell, circ, poly, box, fs, OUT } = FM.d;
  const PI = Math.PI;
  const HH = (o) => Object.assign({ kind: 'human', skin: '#d9a066', shirt: '#3b82f6', pants: '#1f2937', hair: 'short', hc: '#1d1d1d', cat: 'বিশ্ব ইতিহাস' }, o);
  FM.CHARS.push(
    HH({ id: 'pharaoh', name: 'ফারাও (মিশর)', skin: '#c98d56', shirt: '#f8fafc', long: true, trim: '#facc15', hat: 'nemes', hold: 'scepter', cape: '#1d4ed8' }),
    HH({ id: 'cleopatra', name: 'মিশরের রানী', skin: '#c98d56', shirt: '#f8fafc', long: true, trim: '#facc15', hat: 'nemes', hair: 'long', hc: '#111', hatc: '#1d4ed8' }),
    HH({ id: 'roman', name: 'রোমান সৈনিক', skin: '#e0ac80', shirt: '#b91c1c', armor: true, pants: '#7f1d1d', hat: 'roman', hold: 'spear' }),
    HH({ id: 'caesar', name: 'রোমান সম্রাট', skin: '#e0ac80', shirt: '#f8fafc', long: true, trim: '#7e22ce', hat: 'laurel', cape: '#7e22ce', hc: '#7c4a21' }),
    HH({ id: 'greek', name: 'গ্রিক দার্শনিক', skin: '#e0ac80', shirt: '#f1f5f9', long: true, extra: ['longbeard'], hc: '#e5e7eb', hair: 'bald', hold: 'scroll' }),
    HH({ id: 'viking', name: 'ভাইকিং', skin: '#f1c9a5', shirt: '#7c4a21', armor: true, pants: '#44403c', hat: 'viking', hc: '#c2410c', extra: ['longbeard'], hold: 'shield_axe' }),
    HH({ id: 'samurai', name: 'সামুরাই (জাপান)', skin: '#f1c9a5', shirt: '#1e3a8a', armor: true, pants: '#111827', hat: 'kabuto', hold: 'sword' }),
    HH({ id: 'chinese_emp', name: 'চীনের সম্রাট', skin: '#f1c9a5', shirt: '#facc15', long: true, trim: '#dc2626', hat: 'chinese', extra: ['mustache'], cape: '#dc2626' }),
    HH({ id: 'mongol', name: 'মঙ্গোল যোদ্ধা', skin: '#c98d56', shirt: '#7c2d12', armor: true, pants: '#1c1917', hat: 'fur', hold: 'bow' }),
    HH({ id: 'sultan', name: 'সুলতান (আরব/তুর্কি)', skin: '#c98d56', shirt: '#15803d', long: true, trim: '#facc15', hat: 'turban', hatc: '#f8fafc', extra: ['mustache', 'medals'], cape: '#14532d' }),
    HH({ id: 'maharaja', name: 'মহারাজা', skin: '#c98d56', shirt: '#7e22ce', long: true, trim: '#fde047', hat: 'turban', hatc: '#f97316', extra: ['mustache', 'medals'], cape: '#581c87' }),
    HH({ id: 'maya', name: 'মায়া / আজটেক পুরোহিত', skin: '#b5773f', shirt: '#0f766e', long: true, trim: '#facc15', hat: 'feather', hold: 'staff' }),
    HH({ id: 'explorer', name: 'অভিযাত্রী', skin: '#e0ac80', shirt: '#a16207', coat: true, pants: '#78350f', hat: 'explorer', hold: 'map', extra: ['belt'] }),
    HH({ id: 'pirate', name: 'জলদস্যু', skin: '#c98d56', shirt: '#b91c1c', pants: '#1f2937', hat: 'tricorn', extra: ['mustache', 'belt'], hold: 'sword' }),
    HH({ id: 'sailor', name: 'পুরনো নাবিক', skin: '#c98d56', shirt: '#e5e7eb', pants: '#1e3a8a', hat: 'sailor', extra: ['longbeard'], hc: '#9ca3af', hold: 'telescope' }),
    HH({ id: 'archaeologist', name: 'প্রত্নতাত্ত্বিক', skin: '#e0ac80', shirt: '#a8a29e', coat: true, pants: '#78350f', hat: 'explorer', extra: ['glasses'], hold: 'lantern' }),
    HH({ id: 'scientist', name: 'বিজ্ঞানী', shirt: '#f8fafc', coat: true, pants: '#1f2937', extra: ['glasses'], hair: 'bald', hc: '#9ca3af' }),
    HH({ id: 'astronaut', name: 'মহাকাশচারী', skin: '#e0ac80', shirt: '#f8fafc', pants: '#e5e7eb', hat: 'spacehelmet' }),
    HH({ id: 'wizard', name: 'জাদুকর (রহস্য)', skin: '#e0ac80', shirt: '#4c1d95', long: true, trim: '#facc15', hat: 'wizard', extra: ['longbeard'], hc: '#e5e7eb', hold: 'wand' }),
    HH({ id: 'detective', name: 'গোয়েন্দা', skin: '#e0ac80', shirt: '#57534e', coat: true, pants: '#292524', hat: 'fedora', extra: ['mustache'], hold: 'lantern' }),
    HH({ id: 'caveman', name: 'আদিম মানুষ', skin: '#b5773f', shirt: '#a16207', pants: '#78350f', hair: 'long', hc: '#451a03', extra: ['longbeard'], hold: 'club' }),
    HH({ id: 'cowboy', name: 'কাউবয়', skin: '#e0ac80', shirt: '#1d4ed8', pants: '#78350f', hat: 'cowboy', extra: ['mustache', 'belt'] }),
    HH({ id: 'medieval_f', name: 'মধ্যযুগের নারী', skin: '#f1c9a5', shirt: '#9d174d', dress: true, hair: 'long', hc: '#a16207', hat: 'veil' }),
    HH({ id: 'jester', name: 'রাজদরবারের বিদূষক', skin: '#f1c9a5', shirt: '#dc2626', pants: '#2563eb', hat: 'jester' })
  );
  Object.assign(FM.CHAR_VOICE, {
    pharaoh: ['Alnilam', 'royal'], cleopatra: ['Gacrux', 'royal'], roman: ['Schedar', 'serious'], caesar: ['Algieba', 'royal'], greek: ['Sadaltager', 'wise'], viking: ['Fenrir', 'proud'],
    samurai: ['Iapetus', 'serious'], chinese_emp: ['Orus', 'royal'], mongol: ['Algenib', 'proud'], sultan: ['Rasalgethi', 'royal'], maharaja: ['Alnilam', 'royal'], maya: ['Enceladus', 'dramatic'],
    explorer: ['Puck', 'excited'], pirate: ['Fenrir', 'dramatic'], sailor: ['Zubenelgenubi', 'storytelling'], archaeologist: ['Charon', 'storytelling'], scientist: ['Iapetus', 'normal'],
    astronaut: ['Orus', 'excited'], wizard: ['Algenib', 'whisper'], detective: ['Charon', 'serious'], caveman: ['Umbriel', 'normal'], cowboy: ['Achird', 'normal'], medieval_f: ['Leda', 'calm'], jester: ['Sadachbia', 'cheerful']
  });

  /* ---- নতুন টুপি ---- */
  const prevHat = FM.extraHat;
  FM.extraHat = (c, ch) => {
    const h = ch.hat, col = ch.hatc;
    switch (h) {
      case 'nemes': {
        poly(c, [[-52, -186], [-36, -186], [-36, -128], [-62, -116]], '#1e3a8a', 3); poly(c, [[52, -186], [36, -186], [36, -128], [62, -116]], '#1e3a8a', 3);
        c.save(); c.beginPath(); c.arc(0, -190, 50, PI, 0); c.closePath(); fs(c, '#facc15', 3); c.restore();
        c.strokeStyle = '#facc15'; c.lineWidth = 5; for (const i of [-48, 48]) { c.beginPath(); c.moveTo(i, -170); c.lineTo(i * 1.1, -124); c.stroke(); }
        poly(c, [[-4, -238], [4, -238], [0, -210]], '#16a34a', 1.5); return;
      }
      case 'roman': {
        c.beginPath(); c.arc(0, -188, 49, PI, 0); c.closePath(); fs(c, '#d6a23a', 3); box(c, -50, -190, 100, 8, '#b45309', 3, 2.5);
        for (let i = -26; i <= 26; i += 6) box(c, i - 1.5, -250, 3, 46, '#dc2626', 1, 0); return;
      }
      case 'laurel': {
        c.strokeStyle = '#16a34a'; c.lineWidth = 7; c.beginPath(); c.arc(0, -168, 46, PI * 1.05, PI * 1.95); c.stroke();
        for (let i = 0; i < 8; i++) { const a = PI * 1.1 + i * 0.11; ell(c, Math.cos(a) * 46, -168 + Math.sin(a) * 46, 7, 3.5, '#22c55e', 1, a + 1.5); } return;
      }
      case 'viking': {
        c.beginPath(); c.arc(0, -188, 49, PI, 0); c.closePath(); fs(c, '#94a3b8', 3); box(c, -50, -190, 100, 8, '#64748b', 3, 2.5);
        for (const s of [-1, 1]) { poly(c, [[s * 46, -196], [s * 74, -214], [s * 70, -250], [s * 58, -224], [s * 40, -200]], '#f5f5f4', 2.5); } return;
      }
      case 'kabuto': {
        c.beginPath(); c.arc(0, -188, 49, PI, 0); c.closePath(); fs(c, '#1f2937', 3); box(c, -56, -190, 112, 12, '#374151', 5, 3);
        poly(c, [[-30, -232], [0, -214], [30, -232], [0, -250]], '#facc15', 2); return;
      }
      case 'chinese': {
        box(c, -50, -214, 100, 26, '#111827', 8, 3); box(c, -64, -222, 128, 8, '#111827', 3, 3);
        for (let i = 0; i < 6; i++) { box(c, -50 + i * 18, -214, 3, 20, '#facc15', 0, 0); }
        for (const s of [-1, 1]) box(c, s * 66 - 14, -222, 28, 6, '#111827', 2, 2); return;
      }
      case 'fur': {
        c.beginPath(); c.arc(0, -190, 50, PI, 0); c.closePath(); fs(c, '#78350f', 3); ell(c, 0, -188, 56, 14, '#451a03', 3);
        for (let i = -44; i <= 44; i += 11) circ(c, i, -186, 8, '#451a03'); return;
      }
      case 'feather': {
        box(c, -48, -198, 96, 14, '#dc2626', 5, 2.5);
        ['#22c55e', '#facc15', '#ef4444', '#3b82f6', '#22c55e', '#facc15', '#ef4444'].forEach((cl, i) => { const a = -PI / 2 + (i - 3) * 0.28; ell(c, Math.cos(a) * 62, -194 + Math.sin(a) * 62, 11, 38, cl, 2, a + PI / 2); });
        return;
      }
      case 'explorer': {
        ell(c, 0, -196, 70, 12, '#a16207', 3); c.beginPath(); c.arc(0, -198, 40, PI, 0); fs(c, '#ca8a04', 3); box(c, -40, -208, 80, 8, '#78350f', 2, 0); return;
      }
      case 'tricorn': {
        poly(c, [[-64, -186], [0, -240], [64, -186], [40, -178], [0, -196], [-40, -178]], '#1c1917', 3); circ(c, 0, -206, 6, '#fff', 1.5); return;
      }
      case 'sailor': {
        c.beginPath(); c.arc(0, -192, 44, PI, 0); c.closePath(); fs(c, '#f8fafc', 3); box(c, -46, -196, 92, 10, '#1e3a8a', 4, 3); return;
      }
      case 'spacehelmet': {
        c.beginPath(); c.arc(0, -150, 76, 0, PI * 2); c.fillStyle = 'rgba(186,230,253,.35)'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#e5e7eb'; c.stroke();
        c.beginPath(); c.arc(-26, -180, 18, PI * 1.1, PI * 1.5); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.stroke(); return;
      }
      case 'wizard': {
        poly(c, [[-56, -190], [56, -190], [20, -224], [14, -300], [-8, -260]], '#4c1d95', 3); ell(c, 0, -190, 66, 11, '#5b21b6', 3);
        circ(c, -4, -230, 6, '#facc15', 1); circ(c, 14, -262, 4, '#facc15', 1); return;
      }
      case 'fedora': {
        ell(c, 0, -192, 68, 12, '#44403c', 3); c.beginPath(); c.arc(0, -196, 38, PI, 0); fs(c, '#57534e', 3); box(c, -38, -208, 76, 9, '#1c1917', 2, 0); return;
      }
      case 'cowboy': {
        c.beginPath(); c.moveTo(-76, -190); c.quadraticCurveTo(-40, -176, 0, -186); c.quadraticCurveTo(40, -176, 76, -190); c.quadraticCurveTo(50, -204, 38, -206); c.lineTo(38, -240); c.quadraticCurveTo(0, -228, -38, -240); c.lineTo(-38, -206); c.quadraticCurveTo(-50, -204, -76, -190); c.closePath(); fs(c, '#92400e', 3); return;
      }
      case 'veil': {
        poly(c, [[-18, -218], [18, -218], [30, -250], [-30, -250]], '#fde68a', 3); box(c, -34, -220, 68, 10, '#be185d', 4, 2.5);
        c.beginPath(); c.moveTo(-40, -200); c.quadraticCurveTo(-64, -150, -50, -110); c.lineTo(-38, -112); c.quadraticCurveTo(-48, -150, -30, -196); c.closePath(); fs(c, '#fde68a', 2.5); return;
      }
      case 'jester': {
        poly(c, [[-44, -192], [-70, -236], [-30, -216]], '#dc2626', 3); poly(c, [[44, -192], [70, -236], [30, -216]], '#2563eb', 3); poly(c, [[-30, -196], [0, -250], [30, -196]], '#facc15', 3);
        circ(c, -70, -238, 6, '#facc15', 1.5); circ(c, 70, -238, 6, '#facc15', 1.5); circ(c, 0, -252, 6, '#ef4444', 1.5); return;
      }
    }
    if (prevHat) prevHat(c, ch);
  };

  /* ---- নতুন হাতের জিনিস ---- */
  Object.assign(FM.HOLDS, { spear: 'বর্শা', bow: 'ধনুক', telescope: 'দূরবীন', map: 'মানচিত্র', lantern: 'লণ্ঠন', wand: 'জাদুদণ্ড', shield_axe: 'কুঠার', club: 'মুগুর', pickaxe: 'গাইতি', crystal: 'স্ফটিক' });
  const prevHold = FM.drawHold;
  FM.drawHold = (c, type, hx, hy, t) => {
    const known = ['spear', 'bow', 'telescope', 'map', 'lantern', 'wand', 'shield_axe', 'club', 'pickaxe', 'crystal'];
    if (!known.includes(type)) return prevHold(c, type, hx, hy, t);
    c.save(); c.translate(hx, hy);
    switch (type) {
      case 'spear': c.rotate(-0.12); box(c, -3, -170, 6, 190, '#7c4a21', 2, 2.5); poly(c, [[-9, -168], [9, -168], [0, -196]], '#e5e7eb', 2.5); break;
      case 'bow': { c.rotate(-0.2); c.strokeStyle = '#7c4a21'; c.lineWidth = 6; c.beginPath(); c.arc(-20, -40, 56, -1.2, 1.2); c.stroke(); c.strokeStyle = '#e5e7eb'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-20 + Math.cos(-1.2) * 56, -40 + Math.sin(-1.2) * 56); c.lineTo(-20 + Math.cos(1.2) * 56, -40 + Math.sin(1.2) * 56); c.stroke(); break; }
      case 'telescope': c.rotate(-0.8); box(c, -6, -70, 12, 60, '#a16207', 3, 2.5); box(c, -9, -92, 18, 24, '#facc15', 3, 2.5); break;
      case 'map': c.rotate(-0.2); box(c, -26, -60, 52, 40, '#fde68a', 4, 2.5); c.strokeStyle = '#92400e'; c.lineWidth = 2; c.beginPath(); c.moveTo(-16, -34); c.quadraticCurveTo(0, -56, 18, -32); c.stroke(); break;
      case 'lantern': box(c, -9, -34, 18, 30, '#78350f', 3, 2.5); box(c, -6, -30, 12, 22, 'rgba(253,224,71,.95)', 2, 0); ell(c, 0, -19, 5, 8 + Math.sin(t * 10) * 1.5, '#f97316', 0); break;
      case 'wand': c.rotate(-0.5); box(c, -2.5, -64, 5, 70, '#451a03', 2, 2); { const f = 1 + Math.sin(t * 8) * 0.2; circ(c, 0, -68, 6 * f, '#fde047', 1.5); } break;
      case 'shield_axe': c.rotate(-0.15); box(c, -3, -110, 6, 120, '#7c4a21', 2, 2.5); poly(c, [[3, -108], [36, -118], [36, -80], [3, -88]], '#cbd5e1', 2.5); break;
      case 'club': c.rotate(-0.6); poly(c, [[-4, 10], [4, 10], [12, -70], [-12, -70]], '#78350f', 3); ell(c, 0, -74, 14, 12, '#78350f', 3); break;
      case 'pickaxe': c.rotate(-0.4); box(c, -3, -86, 6, 96, '#7c4a21', 2, 2.5); c.strokeStyle = OUT; c.lineWidth = 3; c.fillStyle = '#94a3b8'; c.beginPath(); c.moveTo(-32, -78); c.quadraticCurveTo(0, -104, 32, -78); c.quadraticCurveTo(0, -92, -32, -78); c.fill(); c.stroke(); break;
      case 'crystal': { poly(c, [[-9, -26], [0, -52], [9, -26], [0, -6]], '#a78bfa', 2.5); c.globalAlpha = 0.25 + 0.15 * Math.sin(t * 5); circ(c, 0, -28, 24, '#c4b5fd'); c.globalAlpha = 1; break; }
    }
    c.restore();
  };
})(window.FM);
