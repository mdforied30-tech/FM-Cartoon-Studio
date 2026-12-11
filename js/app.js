/* FM Cartoon Studio - editor UI */
(function (FM) {
  const S = FM.S, A = FM.A, P = FM.P;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [].slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const cur = () => S.scenes[S.cur];
  let tab = 'ai', tAll = false, rec = null, busy = false;
  const fmt = (t) => { t = Math.max(0, t); return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); };

  /* ---------- toast ---------- */
  let toastTm;
  function toast(msg, ms) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTm); toastTm = setTimeout(() => (t.hidden = true), ms || 3200); }

  /* ---------- persistence ---------- */
  let saveTm;
  function save() {
    clearTimeout(saveTm);
    saveTm = setTimeout(() => { try { localStorage.setItem('fmcs_project', JSON.stringify({ scenes: S.scenes })); } catch (e) { } }, 400);
    drawStripSoon();
  }
  function saveSettings() { try { localStorage.setItem('fmcs_settings', JSON.stringify(S.settings)); } catch (e) { } }
  function load() {
    try { const s = JSON.parse(localStorage.getItem('fmcs_settings') || 'null'); if (s) Object.assign(S.settings, s); } catch (e) { }
    if (/^gemini-(1|2)/.test(S.settings.model || '')) { S.settings.model = 'gemini-3.8-flash'; saveSettings(); } /* পুরনো model থেকে নতুনে */
    try { const p = JSON.parse(localStorage.getItem('fmcs_project') || 'null'); if (p && p.scenes && p.scenes.length) { S.scenes = p.scenes.map(fixScene); } } catch (e) { }
    if (!FM.RATIOS[S.settings.ratio]) S.settings.ratio = '16:9';
    if (!S.settings.ttsModel) S.settings.ttsModel = 'gemini-3.8-flash-tts';
    if (!S.settings.imageModel) S.settings.imageModel = 'gemini-3.1-flash-image';
    if (!S.settings.narrVoice) S.settings.narrVoice = 'Charon';
    if (!Array.isArray(S.settings.keys)) S.settings.keys = [S.settings.key || '', '', '', '', ''];
    while (S.settings.keys.length < 5) S.settings.keys.push('');
    if (!S.scenes.length) S.scenes = sample();
  }
  function fixScene(sc) {
    const n = FM.newScene(sc);
    n.actors = (sc.actors || []).map((a) => FM.newActor(a.ch, a));
    n.props = (sc.props || []).map((p) => FM.newProp(p.pr, p));
    n.texts = (sc.texts || []).map((t) => FM.newText(t.text, t));
    n.lines = (sc.lines || []).map((l) => ({ actor: typeof l.actor === 'number' ? l.actor : 0, text: l.text || '', tone: l.tone || '', audio: null }));
    return n;
  }
  function sample() {
    const s1 = FM.newScene({ bg: 'gram_rasta', theme: 'day', dur: 6, cam: 'zoomIn' });
    s1.actors = [FM.newActor('boy', { x: 0.2, toX: 0.42, exp: 'happy' }), FM.newActor('dad', { x: 0.8, toX: 0.65, flip: true })];
    s1.props = [FM.newProp('bird', { x: 0.15, toX: 0.85, y: 0.28, s: 0.9, anim: 'float' })];
    s1.lines = [{ actor: 0, text: 'আব্বু, আজ আমরা মেলায় যাব!', audio: null }, { actor: 1, text: 'হ্যাঁ বাবা, চলো!', audio: null }];
    const s2 = FM.newScene({ bg: 'mela', theme: 'neon', dur: 5, trans: 'zoom' });
    s2.actors = [FM.newActor('boy', { x: 0.35, act: 'jump', exp: 'laugh' }), FM.newActor('girl', { x: 0.65, act: 'dance' })];
    s2.lines = [{ actor: 0, text: 'ওয়াও! কত বড় নাগরদোলা!', audio: null }];
    const s3 = FM.newScene({ bg: 'party', theme: 'party', dur: 5 });
    s3.actors = [FM.newActor('cat', { x: 0.3, act: 'wave' }), FM.newActor('elephant', { x: 0.7, act: 'clap', s: 0.9 })];
    s3.props = [FM.newProp('cake', { x: 0.5, y: 0.8, s: 1.1, anim: 'float' })];
    s3.lines = [{ actor: 0, text: 'শুভ জন্মদিন!', audio: null }];
    return [s1, s2, s3];
  }

  /* ---------- thumbnails ---------- */
  const thumbs = {};
  function thumb(key, w, h, fn) {
    if (thumbs[key]) return thumbs[key];
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d'); fn(c, w, h);
    return (thumbs[key] = cv.toDataURL('image/png'));
  }
  const _thChar = (id) => thumb('c' + id, 120, 140, (c) => { const g = c.createLinearGradient(0, 0, 0, 140); g.addColorStop(0, '#dbeafe'); g.addColorStop(1, '#bbf7d0'); c.fillStyle = g; c.fillRect(0, 0, 120, 140); FM.drawChar(c, id, { x: 60, y: 130, s: 0.46, t: 0.3, exp: 'happy', act: 'idle' }); });
  const _thBG = (id) => thumb('b' + id, 192, 108, (c) => { c.scale(0.15, 0.15); FM.drawBG(c, id, 1); });
  const _thProp = (id) => thumb('p' + id, 100, 100, (c) => { c.fillStyle = '#e0f2fe'; c.fillRect(0, 0, 100, 100); FM.drawProp(c, { pr: id, x: 50, y: 92, s: 0.55 }, 0.5); });
  const _thTheme = (id) => thumb('t' + id, 192, 108, (c) => { const w0 = FM.W, h0 = FM.Hh; FM.W = 1280; FM.Hh = 720; try { c.save(); c.scale(0.15, 0.15); FM.drawBG(c, 'gram_rasta', 1); FM.drawChar(c, 'boy', { x: 640, y: 640, s: 1.6, t: 0.5 }); FM.drawTheme(c, id, 1.3); c.restore(); } finally { FM.W = w0; FM.Hh = h0; } });

  const PH = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const lzKey = { c: ['c', _thChar], b: ['b', _thBG], p: ['p', _thProp], t: ['t', _thTheme] };
  const lz = (k, id) => (thumbs[k + id] ? thumbs[k + id] : PH + '" data-lz="' + k + '|' + id);
  const thChar = (id) => lz('c', id), thBG = (id) => lz('b', id), thProp = (id) => lz('p', id), thTheme = (id) => lz('t', id);
  let lzTok = 0;
  function lazyFill(root) {
    const imgs = [].slice.call(root.querySelectorAll('img[data-lz]')), tok = ++lzTok;
    let i = 0;
    (function step() {
      if (tok !== lzTok) return;
      const t0 = performance.now();
      while (i < imgs.length && performance.now() - t0 < 12) {
        const im = imgs[i++], [k, id] = im.dataset.lz.split('|');
        try { im.src = lzKey[k][1](id); } catch (e) { }
        im.removeAttribute('data-lz');
      }
      if (i < imgs.length) setTimeout(step, 16);
    })();
  }

  /* ---------- strip ---------- */
  const stripCache = new Map();
  let stripTm;
  function drawStripSoon() { clearTimeout(stripTm); stripTm = setTimeout(drawStrip, 350); }
  function drawStrip() {
    const el = $('#strip'); el.innerHTML = '';
    S.scenes.forEach((sc, i) => {
      const d = document.createElement('div'); d.className = 'sth' + (i === S.cur ? ' on' : '');
      const key = FM.W + 'x' + FM.Hh + JSON.stringify([sc.bg, sc.theme, sc.cam, sc.actors, sc.props, sc.texts]) + (sc.lines[0] ? sc.lines[0].text : '');
      let cv = stripCache.get(sc.id);
      if (!cv || cv.key !== key) {
        cv = document.createElement('canvas'); cv.width = 240; cv.height = Math.round(240 * FM.Hh / FM.W); cv.key = key;
        const c = cv.getContext('2d'); c.save(); c.scale(240 / FM.W, 240 / FM.W);
        try { FM.renderScene(c, sc, 0.8, {}); } catch (e) { }
        c.restore(); stripCache.set(sc.id, cv);
      }
      const shown = document.createElement('canvas'); shown.width = cv.width; shown.height = cv.height; shown.getContext('2d').drawImage(cv, 0, 0); cv = shown;
      d.appendChild(cv);
      const l = document.createElement('div'); l.textContent = (i + 1) + ' · ' + FM.sceneDur(sc).toFixed(1) + 's'; d.appendChild(l);
      d.onclick = () => selectScene(i);
      el.appendChild(d);
    });
  }
  function selectScene(i) {
    S.cur = Math.max(0, Math.min(S.scenes.length - 1, i)); S.sel = null; P.frozen = false;
    if (P.playing) FM.stop();
    $$('.sth').forEach((d, k) => d.classList.toggle('on', k === S.cur));
    if (tab === 'scene' || tab === 'voice') renderPane();
  }
  FM.onSceneChange = () => { $$('.sth').forEach((d, k) => d.classList.toggle('on', k === S.cur)); if (!P.playing && tab === 'scene') renderPane(); };

  /* ---------- panes ---------- */
  const optList = (list, sel) => list.map(([v, n]) => '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(n) + '</option>').join('');
  const chOpts = (sel) => optList(FM.CHARS.map((c) => [c.id, c.name]).concat(FM.customList('char').map((c) => [c.id, '✨ ' + c.name])), sel);
  const bgOpts = (sel) => optList(FM.BGS.map((b) => [b.id, b.name]).concat(FM.customList('bg').map((c) => [c.id, '✨ ' + c.name])), sel);
  const voiceOpts = (sel, auto) => optList((auto ? [['', 'অটো (character অনুযায়ী)']] : []).concat(FM.VOICES.map((v) => [v.id, v.id + ' · ' + v.g + ' · ' + v.tr])), sel);
  const toneOpts = (sel, firstLabel) => optList([['', firstLabel || 'অটো']].concat(Object.entries(FM.TONES).map(([k, v]) => [k, v[0]])), sel);
  const charName = (id) => FM.charById(id).name;
  const objOpts = (o, sel) => optList(Object.entries(o), sel);

  function renderPane() {
    $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    const pane = $('#pane'); const y = pane.scrollTop;
    ({ ai: paneAI, scene: paneScene, chars: paneChars, bgs: paneBGs, themes: paneThemes, props: paneProps, asset: paneAsset, voice: paneVoice, settings: paneSettings }[tab])(pane);
    pane.scrollTop = y; lazyFill(pane);
  }

  function paneAI(p) {
    const hasN = !!S.narr;
    p.innerHTML = '<div class="card"><h4>🤖 AI দিয়ে অটো video</h4>' +
      '<div class="mut">গল্প বা prompt লেখো' + (hasN ? ' — Voice দেওয়া আছে, AI সেটা শুনে scene সাজাবে।' : '। চাইলে আগে 🎙 Voice ট্যাবে voice দাও।') + '</div>' +
      '<label>⚡ ডকুমেন্টারি টপিক (এক ক্লিকে prompt বসাও)</label><div class="cols"><select id="psGroup">' + optList([['', 'ধরন বাছো…']].concat(Object.keys(FM.PRESETS).map((k) => [k, k])), '') + '</select><select id="psTopic"><option value="">আগে ধরন বাছো</option></select></div>' +
      '<label>তোমার prompt</label><textarea id="aiPrompt" placeholder="যেমন: রহিম আর তার দাদু ধানক্ষেতে হাঁটতে গিয়ে একটা বাঘ দেখে ভয় পায়, তারপর দেখে বাঘটা বন্ধু হতে চায়।">' + esc(localStorage.getItem('fmcs_prompt') || '') + '</textarea>' +
      '<div class="chips">' + ['১৯৭১ সালের মুক্তিযুদ্ধের সংক্ষিপ্ত ইতিহাস ডকুমেন্টারি', 'ভাষা আন্দোলন ১৯৫২ — কেন ও কীভাবে', 'গ্রামের ছেলে মেলায় গিয়ে হারিয়ে গেল, পুলিশ কাকু সাহায্য করল', 'বিড়াল আর কুকুরের বন্ধুত্বের মজার গল্প', 'মহাকাশে এলিয়েনের সাথে রোবটের দেখা', 'ভাল ছাত্রী আর স্যারের ক্লাসরুমের মজা'].map((t) => '<button data-act="ex" data-t="' + esc(t) + '">' + esc(t.slice(0, 22)) + '…</button>').join('') + '</div>' +
      '<div class="cols"><div><label>মোট সময় (সেকেন্ড)</label><input type="number" id="aiSec" value="60" min="10" max="900"' + (hasN ? ' disabled' : '') + '></div>' +
      '<div><label>কীভাবে বসাবে</label><select id="aiMode"><option value="replace">নতুন করে (আগেরটা বদলাবে)</option><option value="append">শেষে যোগ করবে</option></select></div></div>' +
      '<label>Video এর ধরন</label><select id="aiKind">' + optList(Object.entries(FM.KINDS).map(([k, v]) => [k, v[0]]), localStorage.getItem('fmcs_kind') || 'history') + '</select>' +
      '<label><input type="checkbox" id="aiAudio"' + (hasN ? ' checked' : ' disabled') + '> Voice শুনে scene বানাও</label>' +
      '<label><input type="checkbox" id="aiResearch" checked> 🔎 আগে topic নিয়ে research করো (সঠিক তথ্যের জন্য)</label>' +
      '<label><input type="checkbox" id="aiVoice"' + (S.settings.autoVoice ? ' checked' : '') + '> 🔊 সুন্দর voice-over অটো বানাও (character অনুযায়ী)</label>' +
      '<div class="row" style="margin-top:10px"><button class="pri" id="aiGo" style="flex:1">✨ Video বানাও</button><button data-act="demo">নমুনা</button></div>' +
      '<div class="mut" id="aiStat" style="margin-top:8px"></div></div>' +
      '<div class="mut">বানানোর পর Scene ট্যাবে গিয়ে ছোট ছোট জিনিস বদলাতে পারবে (character, background, কথা, হাঁটা, theme…)।</div>';
  }

  function paneScene(p) {
    const sc = cur(); if (!sc) return;
    let h = '<div class="card"><h4>Scene ' + (S.cur + 1) + ' সেটিং</h4><div class="cols">' +
      '<div><label>Background</label><select data-p="bg">' + bgOpts(sc.bg) + '</select></div>' +
      '<div><label>Theme</label><select data-p="theme">' + optList(FM.THEMES.map((b) => [b.id, b.name]), sc.theme) + '</select></div>' +
      '<div><label>সময় (সেকেন্ড)</label><input type="number" data-p="dur" data-t="num" min="1" max="120" step="0.5" value="' + sc.dur + '"></div>' +
      '<div><label>ক্যামেরা</label><select data-p="cam">' + objOpts(FM.CAMS, sc.cam) + '</select></div>' +
      '<div><label>Transition</label><select data-p="trans">' + objOpts(FM.TRANS, sc.trans) + '</select></div>' +
      '<div><label>Narration এ কে বলবে</label><select data-p="speaker" data-t="num">' + optList([['-1', 'কেউ না']].concat(sc.actors.map((a, i) => [String(i), (i + 1) + '. ' + charName(a.ch)])), String(sc.speaker)) + '</select></div></div>' +
      '<div class="mut" style="margin-top:6px">💡 Stage এ character/prop ধরে টেনে সরানো যায়।</div></div>';

    h += '<h4>👤 Characters <button data-go="chars" style="float:right;padding:3px 9px">＋</button></h4>';
    sc.actors.forEach((a, i) => {
      const k = 'actors.' + i + '.';
      h += '<div class="item' + (S.sel && S.sel.id === a.id ? ' sel' : '') + '" data-sel="' + a.id + '"><div class="row"><b>' + (i + 1) + '. ' + esc(FM.charById(a.ch).name) + '</b><button data-act="delActor" data-i="' + i + '" class="bad" style="padding:3px 9px">✕</button></div>' +
        '<div class="cols"><div><label>Character</label><select data-p="' + k + 'ch">' + chOpts(a.ch) + '</select></div>' +
        '<div><label>Action</label><select data-p="' + k + 'act">' + objOpts(FM.ACTIONS, a.act) + '</select></div>' +
        '<div><label>মুখের ভাব</label><select data-p="' + k + 'exp">' + objOpts(FM.EXPS, a.exp) + '</select></div>' +
        '<div><label>Size</label><input type="range" min="0.4" max="1.8" step="0.05" data-t="num" data-p="' + k + 's" value="' + a.s + '"></div>' +
        '<div><label>শুরুর জায়গা (বাম-ডান)</label><input type="range" min="0" max="1" step="0.01" data-t="num" data-p="' + k + 'x" value="' + a.x + '"></div>' +
        '<div><label>শেষের জায়গা (হেঁটে যাবে)</label><input type="range" min="0" max="1" step="0.01" data-t="num" data-p="' + k + 'toX" value="' + a.toX + '"></div>' +
        '<div><label>উপর-নিচ</label><input type="range" min="0.5" max="1" step="0.01" data-t="num" data-p="' + k + 'y" value="' + a.y + '"></div>' +
        '<div><label>হাতে কী থাকবে</label><select data-p="' + k + 'hold">' + optList([['', 'ডিফল্ট']].concat(Object.entries(FM.HOLDS)), a.hold || '') + '</select></div>' +
        '<div><label>🔊 Voice</label><select data-p="' + k + 'voice">' + voiceOpts(a.voice || '', true) + '</select></div>' +
        '<div><label><input type="checkbox" data-t="bool" data-p="' + k + 'flip"' + (a.flip ? ' checked' : '') + '> উল্টো মুখ</label></div></div></div>';
    });
    h += '<h4>🧸 Props <button data-go="props" style="float:right;padding:3px 9px">＋</button></h4>';
    sc.props.forEach((a, i) => {
      const k = 'props.' + i + '.';
      h += '<div class="item' + (S.sel && S.sel.id === a.id ? ' sel' : '') + '" data-sel="' + a.id + '"><div class="row"><b>' + esc((FM.PROPS.find((x) => x.id === a.pr) || {}).name || a.pr) + '</b><button data-act="delProp" data-i="' + i + '" class="bad" style="padding:3px 9px">✕</button></div>' +
        '<div class="cols"><div><label>Animation</label><select data-p="' + k + 'anim">' + objOpts(FM.PROP_ANIMS, a.anim) + '</select></div>' +
        '<div><label>Size</label><input type="range" min="0.3" max="3" step="0.05" data-t="num" data-p="' + k + 's" value="' + a.s + '"></div>' +
        '<div><label>শুরু (বাম-ডান)</label><input type="range" min="0" max="1" step="0.01" data-t="num" data-p="' + k + 'x" value="' + a.x + '"></div>' +
        '<div><label>শেষ (চলে যাবে)</label><input type="range" min="0" max="1" step="0.01" data-t="num" data-p="' + k + 'toX" value="' + a.toX + '"></div>' +
        '<div><label>উপর-নিচ</label><input type="range" min="0.1" max="1" step="0.01" data-t="num" data-p="' + k + 'y" value="' + a.y + '"></div></div></div>';
    });
    h += '<h4>💬 কথা / Subtitle</h4>';
    if (S.narr) h += '<div class="mut">Narration voice আছে — লাইনগুলো scene এর সময়ে সমানভাবে ভাগ হবে। প্রত্যেক লাইনের character এর মুখ narration এর সাথে নড়বে।</div>';
    sc.lines.forEach((l, j) => {
      const k = 'lines.' + j + '.';
      const au = l.audio && A[l.audio];
      h += '<div class="line"><select data-p="' + k + 'actor" data-t="num">' + optList([['-1', '🎙 Narrator']].concat(sc.actors.map((a, i) => [String(i), (i + 1) + '. ' + charName(a.ch)])), String(l.actor)) + '</select>' +
        '<select data-p="' + k + 'tone" title="Tone">' + toneOpts(l.tone || '', 'Tone: অটো') + '</select>' +
        '<input type="text" data-p="' + k + 'text" value="' + esc(l.text) + '" placeholder="কী বলবে?">' +
        '<div class="btns">' + (S.narr ? '' : '<button data-act="recLine" data-j="' + j + '">' + (rec && rec.kind === 'line' && rec.j === j ? '<span class="recdot">⏺ থামাও</span>' : '🎙 Record') + '</button><label class="btnlike" style="margin:0">📁 Voice<input type="file" accept="audio/*" hidden data-file="line" data-j="' + j + '"></label>') +
        (S.narr ? '' : '<button data-act="aiLine" data-j="' + j + '">🔊 AI</button>') + '<button data-act="playLine" data-j="' + j + '">▶</button><button data-act="delLine" data-j="' + j + '" class="bad">✕</button>' + (au ? '<span>🔊 ' + au.duration.toFixed(1) + 's</span>' : '') + '</div></div>';
    });
    h += '<button data-act="addLine">＋ নতুন লাইন</button>';
    h += '<h4 style="margin-top:14px">🔤 বড় লেখা (Title)</h4>';
    (sc.texts || []).forEach((t, i) => {
      const k = 'texts.' + i + '.';
      h += '<div class="item"><input type="text" data-p="' + k + 'text" value="' + esc(t.text) + '"><div class="cols"><div><label>Size</label><input type="range" min="24" max="120" data-t="num" data-p="' + k + 'size" value="' + t.size + '"></div><div><label>উপর-নিচ</label><input type="range" min="0.05" max="0.95" step="0.01" data-t="num" data-p="' + k + 'y" value="' + t.y + '"></div></div><div class="row" style="margin-top:6px"><input type="color" data-p="' + k + 'color" value="' + t.color + '"><button data-act="delText" data-i="' + i + '" class="bad">✕</button></div></div>';
    });
    h += '<button data-act="addText">＋ লেখা যোগ</button>';
    p.innerHTML = h;
  }

  function paneChars(p) {
    const cats = {}; FM.CHARS.forEach((c) => (cats[c.cat] = cats[c.cat] || []).push(c));
    const cu = FM.customList('char');
    let h = '<div class="mut">ট্যাপ করলে current scene এ যোগ হবে (' + (FM.CHARS.length + cu.length) + 'টি character)</div>';
    if (cu.length) h += '<div class="cat">✨ আমার তৈরি (AI)</div><div class="grid">' + cu.map((c) => '<div class="gi" data-add="' + c.id + '"><img src="' + c.png + '"><span>' + esc(c.name) + '</span></div>').join('') + '</div>';
    for (const k in cats) h += '<div class="cat">' + k + '</div><div class="grid">' + cats[k].map((c) => '<div class="gi" data-add="' + c.id + '"><img src="' + thChar(c.id) + '"><span>' + esc(c.name) + '</span></div>').join('') + '</div>';
    p.innerHTML = h;
  }
  function paneBGs(p) {
    const sc = cur(), cu = FM.customList('bg');
    const gi = (id, name, src) => '<div class="gi' + (sc && sc.bg === id ? ' on' : '') + '" data-bg="' + id + '"><img src="' + src + '"><span>' + esc(name) + '</span></div>';
    let h = '<div class="mut">ট্যাপ করলে current scene এর background বদলাবে (' + (FM.BGS.length + cu.length) + 'টি)</div>';
    if (cu.length) h += '<div class="cat">✨ আমার তৈরি (AI)</div><div class="grid wide">' + cu.map((c) => gi(c.id, c.name, c.png)).join('') + '</div>';
    for (const k of FM.BG_CATS) {
      const list = FM.BGS.filter((b) => (b.cats || []).includes(k));
      if (!list.length) continue;
      h += '<div class="cat">' + k + '</div><div class="grid wide">' + list.map((b) => gi(b.id, b.name, thBG(b.id))).join('') + '</div>';
    }
    const rest = FM.BGS.filter((b) => !(b.cats || []).length);
    if (rest.length) h += '<div class="cat">অন্যান্য</div><div class="grid wide">' + rest.map((b) => gi(b.id, b.name, thBG(b.id))).join('') + '</div>';
    p.innerHTML = h;
  }
  function paneThemes(p) {
    const sc = cur();
    p.innerHTML = '<div class="mut">Theme = আলো, আবহাওয়া ও মেজাজ (' + FM.THEMES.length + 'টি)</div><label><input type="checkbox" id="tAll"' + (tAll ? ' checked' : '') + '> সব scene এ একসাথে বসাও</label><div class="grid wide" style="margin-top:8px">' + FM.THEMES.map((b) => '<div class="gi' + (sc && sc.theme === b.id ? ' on' : '') + '" data-th="' + b.id + '"><img src="' + thTheme(b.id) + '"><span>' + esc(b.name) + '</span></div>').join('') + '</div>';
  }
  function paneProps(p) {
    const cu = FM.customList('prop');
    let h = '<div class="mut">ট্যাপ করলে current scene এ যোগ হবে (' + (FM.PROPS.length + cu.length) + 'টি)</div>';
    if (cu.length) h += '<div class="cat">✨ আমার তৈরি (AI)</div><div class="grid">' + cu.map((c) => '<div class="gi" data-prop="' + c.id + '"><img src="' + c.png + '"><span>' + esc(c.name) + '</span></div>').join('') + '</div>';
    for (const k of FM.PROP_CATS) h += '<div class="cat">' + k + '</div><div class="grid">' + FM.PROPS.filter((b) => b.cat === k).map((b) => '<div class="gi" data-prop="' + b.id + '"><img src="' + thProp(b.id) + '"><span>' + esc(b.name) + '</span></div>').join('') + '</div>';
    p.innerHTML = h;
  }
  let assetStat = '';
  function paneAsset(p) {
    const all = FM.customList();
    p.innerHTML = '<div class="card"><h4>🪄 AI দিয়ে নতুন asset বানাও</h4><div class="mut">Library তে যা নেই (নির্দিষ্ট স্থান, মানুষ, জিনিস) — বর্ণনা দিলে Gemini image model ছবি বানিয়ে character/background/prop হিসেবে বসিয়ে দেবে। বানালে এই browser এ save থাকবে। AI video বানানোর সময়ও প্রয়োজনে নিজে থেকে বানিয়ে নেয়।</div>' +
      '<label>ধরন</label><select id="asType">' + optList(Object.entries(FM.CUSTOM_TYPES), 'char') + '</select>' +
      '<label>নাম</label><input type="text" id="asName" placeholder="যেমন: লালবাগ কেল্লা">' +
      '<label>বর্ণনা (ইংরেজিতে ভালো কাজ করে)</label><textarea id="asDesc" placeholder="e.g. Lalbagh Fort, Mughal-era red brick fort with a gate and garden, Dhaka"></textarea>' +
      '<div class="row" style="margin-top:8px"><button class="pri" id="asGo" data-act="mkAsset" style="flex:1">✨ বানাও</button></div><div class="mut" id="asStat" style="margin-top:6px">' + esc(assetStat) + '</div></div>' +
      '<h4>✨ আমার asset (' + all.length + ')</h4><div class="grid">' + all.map((c) => '<div class="gi"><img src="' + c.png + '"><span>' + esc(c.name) + ' · ' + FM.CUSTOM_TYPES[c.type] + '</span><span><button data-act="useAsset" data-id="' + c.id + '" style="padding:2px 8px">＋</button> <button class="bad" data-act="delAsset" data-id="' + c.id + '" style="padding:2px 8px">✕</button></span></div>').join('') + '</div>';
  }
  function paneVoice(p) {
    const n = S.narr, m = S.music, rn = rec && rec.kind === 'narr';
    p.innerHTML = '<div class="card"><h4>🎙 Narration / Voice (পুরো video এর)</h4>' +
      '<div class="mut">এখানে তোমার voice দাও। 🤖 AI ট্যাবে "Voice শুনে scene বানাও" চালালে AI কথা শুনে নিজে scene সাজাবে, আর character এর মুখ voice এর সাথে নড়বে।</div>' +
      '<div class="row" style="margin-top:8px;flex-wrap:wrap;justify-content:flex-start"><button data-act="recNarr" class="' + (rn ? 'bad' : 'pri') + '">' + (rn ? '⏹ Record থামাও' : '🎙 Record করো') + '</button><label class="btnlike" style="margin:0">📁 Voice file<input type="file" accept="audio/*,video/*" hidden data-file="narr"></label></div>' +
      (n ? '<div style="margin-top:8px">✅ ' + esc(n.name) + ' · ' + fmt(n.duration) + ' <button data-act="playNarr">▶</button> <button data-act="fitNarr">⏱ Scene গুলো voice এর সময়ে মেলাও</button> <button data-act="clearNarr" class="bad">✕</button></div>' : '<div class="mut" style="margin-top:8px">এখনো voice নেই</div>') + '</div>' +
      '<div class="card"><h4>🎵 Background music</h4><label class="btnlike" style="margin:0">📁 Music file<input type="file" accept="audio/*" hidden data-file="music"></label>' + (m ? ' ✅ ' + esc(m.name) + ' <button data-act="clearMusic" class="bad">✕</button>' : '') +
      '<label>Volume</label><input type="range" min="0" max="1" step="0.05" id="musVol" value="' + S.settings.musicVol + '"></div>' +
      '<div class="card"><h4>🔊 AI Voice-over</h4><div class="mut">প্রত্যেক character এর জন্য অটো সুন্দর voice ও tone বসে। এখান থেকে narrator এর voice বদলাও, আর সব লাইনের voice একসাথে বানাও।</div>' +
      '<label>Narrator voice</label><select id="narrVoice">' + voiceOpts(S.settings.narrVoice, false) + '</select>' +
      '<label><input type="checkbox" id="autoVoice"' + (S.settings.autoVoice ? ' checked' : '') + '> Video export করার আগে বাকি voice অটো বানাও</label>' +
      '<div class="row" style="margin-top:8px;justify-content:flex-start;flex-wrap:wrap"><button class="pri" data-act="mkVoices">🔊 সব voice বানাও</button><button data-act="sampleVoice">▶ Narrator নমুনা</button></div><div class="mut" id="vStat" style="margin-top:6px"></div></div>' +
      '<div class="card"><label><input type="checkbox" id="subsOn"' + (S.settings.subs ? ' checked' : '') + '> Subtitle দেখাও</label><div class="mut">নিজের record করা voice/music reload করলে আবার দিতে হবে। AI voice একই লেখার জন্য cache থাকে, তাই আবার বানাতে সময় লাগে না।</div></div>';
  }
  function paneSettings(p) {
    p.innerHTML = '<div class="card"><h4>🔑 Gemini API Key</h4><div class="mut">একবার বসালেই এই browser এ save থাকবে, বারবার দিতে হবে না। Key শুধু তোমার browser এ থাকে।</div>' +
      [0, 1, 2, 3, 4].map((i) => '<label>API Key ' + (i + 1) + (i === 0 ? ' (প্রধান)' : ' (বিকল্প, ফাঁকা রাখতে পারো)') + '</label><input type="password" class="apiKeyN" data-ki="' + i + '" value="' + esc((S.settings.keys || [])[i] || '') + '" placeholder="AIza..." autocomplete="off">').join('') +
      '<div class="mut" style="margin-top:4px">একটা key র limit শেষ হলে অটো পরের key দিয়ে কাজ চলবে (AI, voice, ছবি সব)। আলাদা Google account এর key দিলে ভালো।</div>' +
      '<label>Model</label><select id="apiModel">' + optList([['gemini-3.8-flash', 'Gemini 3.8 Flash (সবচেয়ে নতুন)'], ['gemini-3.7-flash', 'Gemini 3.7 Flash'], ['gemini-3.6-flash', 'Gemini 3.6 Flash'], ['gemini-3.5-flash', 'Gemini 3.5 Flash'], ['gemini-3.5-flash-lite', 'Gemini 3.5 Flash-Lite (সবচেয়ে সস্তা)']], S.settings.model) + '</select>' +
      '<div class="mut" style="margin-top:4px">একটা model না চললে অটো পরেরটা চেষ্টা করবে।</div>' +
      '<label>Voice (TTS) model</label><select id="ttsModel">' + optList([['gemini-3.8-flash-tts', 'Gemini 3.8 Flash TTS'], ['gemini-3.8-flash-lite-tts', 'Gemini 3.8 Flash-Lite TTS (সস্তা)']], S.settings.ttsModel) + '</select>' +
      '<label>Image model (AI asset)</label><select id="imgModel">' + optList([['gemini-3.1-flash-image', 'Gemini 3.1 Flash Image'], ['gemini-3.1-flash-lite-image', 'Gemini 3.1 Flash-Lite Image (সস্তা)'], ['gemini-3-pro-image', 'Gemini 3 Pro Image (সেরা মান)']], S.settings.imageModel) + '</select>' +
      '<div class="row" style="margin-top:8px;justify-content:flex-start"><button class="pri" data-act="testKey">Key পরীক্ষা</button><span class="mut" id="keyStat"></span></div></div>' +
      '<div class="card"><h4>💾 Project</h4><div class="row" style="justify-content:flex-start;flex-wrap:wrap"><button data-act="expProj">⬇ Project save (.json)</button><label class="btnlike" style="margin:0">⬆ Project load<input type="file" accept=".json,application/json" hidden data-file="proj"></label></div><div class="mut" style="margin-top:6px">Scene গুলো auto-save হয়। Voice/music file save হয় না।</div></div>' +
      '<div class="mut">FM Cartoon Studio v2 · সব character, background, prop code দিয়ে আঁকা (কোনো copyright ছবি নেই)।</div>';
  }

  /* ---------- helpers for editing ---------- */
  function setPath(obj, path, val) {
    const ks = path.split('.'); let o = obj;
    for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]];
    const last = ks[ks.length - 1], old = o[last];
    o[last] = val;
    return { o, last, old };
  }
  function addActor(id) {
    const sc = cur(), slots = [0.3, 0.7, 0.5, 0.15, 0.85]; const x = slots[sc.actors.length % slots.length];
    const a = FM.newActor(id, { x, toX: x, flip: x > 0.55 }); sc.actors.push(a); S.sel = { type: 'actor', id: a.id };
    save(); toast(FM.charById(id).name + ' যোগ হলো');
  }
  function addProp(id) {
    const sc = cur(); const x = 0.2 + Math.random() * 0.6; const p = FM.newProp(id, { x, toX: x }); if (id === 'bird' || id === 'cloud' || id === 'sun' || id === 'star' || id === 'balloon') { p.y = 0.45; p.anim = 'float'; }
    sc.props.push(p); S.sel = { type: 'prop', id: p.id }; save(); toast('Prop যোগ হলো');
  }

  /* ---------- audio helpers ---------- */
  async function micStart() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream), ch = []; mr.ondataavailable = (e) => ch.push(e.data); mr.start();
    return { stop: () => new Promise((res) => { mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(new Blob(ch, { type: mr.mimeType || 'audio/webm' })); }; mr.stop(); }) };
  }
  async function toggleRec(kind, j) {
    try {
      if (rec) { const r = rec; rec = null; const blob = await r.ctl.stop(); await gotAudio(r.kind, blob, 'Recording', r.j); return; }
      FM.getCtx(); rec = { kind, j, ctl: await micStart() }; toast('Record চলছে… কথা বলো'); renderPane();
    } catch (e) { rec = null; toast('Mic চালু করা যায়নি: ' + e.message); renderPane(); }
  }
  async function gotAudio(kind, blob, name, j) {
    try {
      const id = await FM.addAudio(blob, name);
      if (kind === 'narr') { const a = A[id]; S.narr = { id, buffer: a.buffer, duration: a.duration, name }; toast('Voice যোগ হলো (' + fmt(a.duration) + ')'); }
      else if (kind === 'music') { const a = A[id]; S.music = { id, buffer: a.buffer, duration: a.duration, name }; toast('Music যোগ হলো'); }
      else if (kind === 'line') { cur().lines[j].audio = id; toast('Voice যোগ হলো'); }
      save(); renderPane();
    } catch (e) { toast('Audio পড়া যায়নি, অন্য file/format চেষ্টা করো'); renderPane(); }
  }
  function playBuf(buffer) {
    const ctx = FM.getCtx(), s = ctx.createBufferSource(); s.buffer = buffer; s.connect(ctx.destination); s.start();
  }
  function say(text) { try { const u = new SpeechSynthesisUtterance(text); u.lang = 'bn-BD'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { toast('Preview voice এই browser এ নেই'); } }
  const isNative = () => { const C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform()); };
  const plug = (n) => { const C = window.Capacitor; return C && ((C.Plugins && C.Plugins[n]) || (C.registerPlugin ? C.registerPlugin(n) : null)); };
  /* গ্যালারিতে save: APK তে সরাসরি Gallery, browser এ Downloads (এবং Share) */
  async function saveToGallery(blob, name) {
    if (isNative()) {
      const Fs = plug('Filesystem'), Media = plug('Media'), Share = plug('Share');
      const CH = 786432; /* 3 এর গুণিতক, ছোট ছোট টুকরোয় লিখি যাতে app crash না করে */
      const b64of = (bl) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(bl); });
      let w = null;
      for (let off = 0; off < blob.size; off += CH) {
        const d = await b64of(blob.slice(off, off + CH));
        if (off === 0) w = await Fs.writeFile({ path: name, data: d, directory: 'CACHE' });
        else await Fs.appendFile({ path: name, data: d, directory: 'CACHE' });
      }
      if (Media) {
        try {
          const album = 'FM Cartoon Studio'; let id = null;
          try { await Media.createAlbum({ name: album }); } catch (e) { }
          try { const al = await Media.getAlbums(); const f = (al.albums || []).find((x) => x.name === album); if (f) id = f.identifier; } catch (e) { }
          if (!id) { try { const pth = await Media.getAlbumsPath(); id = String(pth.path || pth.albumsPath || '').replace(/\/$/, '') + '/' + album; } catch (e) { } }
          const fileName = name.replace(/\.[^.]+$/, '');
          const tries = [String(w.uri).replace(/^file:\/\//, ''), w.uri];
          for (const path of tries) {
            try { await Media.saveVideo({ path, albumIdentifier: id || undefined, fileName }); return 'gallery'; } catch (e) { }
          }
        } catch (e) { /* নিচে Share */ }
      }
      if (Share) { await Share.share({ title: name, url: w.uri }); return 'share'; }
      throw new Error('Save করা যায়নি');
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    return 'download';
  }
  async function shareFile(blob, name) {
    const f = new File([blob], name, { type: blob.type || 'video/mp4' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); return true; }
    return false;
  }
  async function download(blob, name) {
    try { const r = await saveToGallery(blob, name); toast(r === 'gallery' ? '✅ Gallery তে save হয়েছে (FM Cartoon Studio album)' : r === 'share' ? 'Share menu থেকে "Save/Photos" বাছো' : '✅ Download হয়েছে — Gallery/Files এর Downloads এ দেখো', 5000); }
    catch (e) { toast('Video save হয়নি: ' + (e.message || e), 5000); }
  }

  /* ---------- events ---------- */
  function bind() {
    $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) { tab = b.dataset.tab; renderPane(); } });

    const pane = $('#pane');
    pane.addEventListener('input', (e) => {
      const t = e.target;
      if (t.id === 'aiPrompt') { localStorage.setItem('fmcs_prompt', t.value); return; }
      if (t.classList && t.classList.contains('apiKeyN')) { const ks = (S.settings.keys = S.settings.keys || ['', '', '', '', '']); ks[+t.dataset.ki] = t.value.trim(); S.settings.key = ks[0] || ks.find(Boolean) || ''; saveSettings(); return; }
      if (t.id === 'musVol') { S.settings.musicVol = +t.value; saveSettings(); return; }
      if (!t.dataset.p) return;
      const sc = cur(); let v = t.value;
      if (t.dataset.t === 'num') { v = parseFloat(v); if (isNaN(v)) return; } else if (t.dataset.t === 'bool') v = t.checked;
      const r = setPath(sc, t.dataset.p, v);
      { const m = /^lines\.(\d+)\.(text|tone|actor)$/.exec(t.dataset.p); if (m) { const l = sc.lines[+m[1]]; if (l && l.ai) { l.audio = null; l.ai = false; } } }
      if (/^(actors|props)\.\d+\.x$/.test(t.dataset.p)) { const tk = t.dataset.p.replace(/x$/, 'toX'); const pp = tk.split('.'); const it = sc[pp[0]][pp[1]]; if (Math.abs(it.toX - r.old) < 0.005) it.toX = v; }
      save();
    });
    pane.addEventListener('change', async (e) => {
      const t = e.target;
      if (t.id === 'apiModel') { S.settings.model = t.value; saveSettings(); return; }
      if (t.id === 'ttsModel') { S.settings.ttsModel = t.value; saveSettings(); return; }
      if (t.id === 'imgModel') { S.settings.imageModel = t.value; saveSettings(); return; }
      if (t.id === 'narrVoice') { S.settings.narrVoice = t.value; saveSettings(); return; }
      if (t.id === 'autoVoice') { S.settings.autoVoice = t.checked; saveSettings(); return; }
      if (t.id === 'psGroup') { const l = FM.PRESETS[t.value] || []; $('#psTopic').innerHTML = optList([['', 'টপিক বাছো…']].concat(l.map((x, i) => [String(i), x[0]])), ''); return; }
      if (t.id === 'psTopic') { const g = $('#psGroup').value, it = (FM.PRESETS[g] || [])[+t.value]; if (it) { $('#aiPrompt').value = it[1]; localStorage.setItem('fmcs_prompt', it[1]); const k = FM.presetKind(g); $('#aiKind').value = k; localStorage.setItem('fmcs_kind', k); } return; }
      if (t.id === 'aiKind') { localStorage.setItem('fmcs_kind', t.value); return; }
      if (t.id === 'tAll') { tAll = t.checked; return; }
      if (t.id === 'subsOn') { S.settings.subs = t.checked; saveSettings(); return; }
      if (t.id === 'musVol') return;
      if (t.dataset.file) {
        const f = t.files && t.files[0]; if (!f) return; t.value = '';
        const k = t.dataset.file;
        if (k === 'proj') { try { const j = JSON.parse(await f.text()); S.scenes = j.scenes.map(fixScene); S.cur = 0; save(); renderPane(); drawStrip(); toast('Project load হলো'); } catch (er) { toast('Project file ঠিক নেই'); } return; }
        await gotAudio(k, f, f.name, +t.dataset.j); return;
      }
      if (t.dataset.p && t.tagName === 'SELECT') { save(); renderPane(); }
    });
    pane.addEventListener('click', async (e) => {
      const t = e.target.closest('[data-act],[data-add],[data-bg],[data-th],[data-prop],[data-go],[data-sel]'); if (!t) return;
      const sc = cur(), d = t.dataset;
      if (d.add) { addActor(d.add); return; }
      if (d.prop) { addProp(d.prop); return; }
      if (d.bg) { sc.bg = d.bg; save(); renderPane(); return; }
      if (d.th) { if (tAll) S.scenes.forEach((s) => (s.theme = d.th)); else sc.theme = d.th; save(); renderPane(); return; }
      if (d.go) { tab = d.go; renderPane(); return; }
      if (!d.act) { if (d.sel && !e.target.closest('input,select,button,label')) { const it = sc.actors.concat(sc.props).find((x) => x.id === d.sel); S.sel = { type: sc.actors.includes(it) ? 'actor' : 'prop', id: d.sel }; renderPane(); } return; }
      const i = +d.i, j = +d.j;
      switch (d.act) {
        case 'ex': $('#aiPrompt').value = d.t; localStorage.setItem('fmcs_prompt', d.t); break;
        case 'demo': S.scenes = sample(); S.cur = 0; save(); drawStrip(); toast('নমুনা project বসানো হলো'); break;
        case 'delActor': sc.actors.splice(i, 1); sc.lines.forEach((l) => { if (l.actor >= sc.actors.length) l.actor = Math.max(0, sc.actors.length - 1); }); S.sel = null; save(); renderPane(); break;
        case 'delProp': sc.props.splice(i, 1); S.sel = null; save(); renderPane(); break;
        case 'addLine': sc.lines.push({ actor: 0, text: '', audio: null }); save(); renderPane(); break;
        case 'delLine': sc.lines.splice(j, 1); save(); renderPane(); break;
        case 'addText': sc.texts.push(FM.newText('আমার গল্প')); save(); renderPane(); break;
        case 'delText': sc.texts.splice(i, 1); save(); renderPane(); break;
        case 'recLine': toggleRec('line', j); break;
        case 'playLine': { const l = sc.lines[j]; if (l.audio && A[l.audio]) playBuf(A[l.audio].buffer); else if (l.text) say(l.text); break; }
        case 'recNarr': toggleRec('narr'); break;
        case 'playNarr': playBuf(S.narr.buffer); break;
        case 'clearNarr': S.narr = null; save(); renderPane(); break;
        case 'clearMusic': S.music = null; renderPane(); break;
        case 'fitNarr': { const sum = S.scenes.reduce((a, s) => a + FM.sceneDur(s), 0), f = S.narr.duration / sum; S.scenes.forEach((s) => (s.dur = Math.max(1, +(s.dur * f).toFixed(2)))); save(); toast('Scene গুলো voice এর সময়ে মেলানো হলো'); renderPane(); break; }
        case 'testKey': { const st = $('#keyStat'); st.textContent = 'পরীক্ষা চলছে…'; try { const r = await FM.testKeys(); st.innerHTML = r.map((x, i) => 'Key ' + (i + 1) + ': ' + esc(x)).join('<br>'); } catch (er) { st.textContent = '❌ ' + er.message; } break; }
        case 'aiLine': { const l = sc.lines[j]; if (!l.text) { toast('আগে লেখা দাও'); break; } toast('Voice বানাচ্ছি…'); try { await FM.makeLineVoice(sc, l); save(); renderPane(); playBuf(A[l.audio].buffer); } catch (er) { toast('❌ ' + er.message, 5000); } break; }
        case 'mkVoices': { const st = $('#vStat'); st.textContent = '⏳ শুরু হচ্ছে…'; try { const r = await FM.makeVoices({ onProgress: (a, b) => (st.textContent = '⏳ ' + a + '/' + b + ' লাইন') }); save(); st.textContent = r && r.n ? '✅ ' + (r.n - r.fail) + 'টি voice তৈরি' + (r.fail ? ', ' + r.fail + 'টি হয়নি (' + r.err.slice(0, 80) + ')' : '') : 'সব লাইনে voice আছে (বা narration voice দেওয়া আছে)'; } catch (er) { st.textContent = '❌ ' + er.message; } break; }
        case 'sampleVoice': { const st = $('#vStat'); st.textContent = '⏳ …'; try { const b = await FM.tts('আসসালামু আলাইকুম। আজ আমরা একটি গুরুত্বপূর্ণ ইতিহাসের গল্প শুনব।', S.settings.narrVoice, 'documentary'); playBuf(b); st.textContent = ''; } catch (er) { st.textContent = '❌ ' + er.message; } break; }
        case 'mkAsset': {
          const type = $('#asType').value, name = $('#asName').value.trim(), desc = $('#asDesc').value.trim();
          if (!desc && !name) { toast('বর্ণনা লেখো'); break; }
          const st = $('#asStat'); t.disabled = true; st.textContent = '⏳ বানাচ্ছি… (১৫-৬০ সেকেন্ড)';
          try { await FM.makeAsset({ type, name: name || desc.slice(0, 20), desc: desc || name, onStatus: (m) => (st.textContent = '⏳ ' + m) }); assetStat = '✅ তৈরি হয়েছে'; } catch (er) { assetStat = '❌ ' + er.message; }
          renderPane(); break; }
        case 'useAsset': { const a = FM.customs[d.id]; if (!a) break; if (a.type === 'char') addActor(a.id); else if (a.type === 'prop') addProp(a.id); else { sc.bg = a.id; save(); toast('Background বসানো হলো'); } break; }
        case 'delAsset': { if (confirm('এই asset মুছবে? যেসব scene এ আছে সেখানে সাধারণ ছবি দেখাবে।')) { await FM.deleteAsset(d.id); renderPane(); } break; }
        case 'expProj': download(new Blob([JSON.stringify({ scenes: S.scenes }, null, 1)], { type: 'application/json' }), 'cartoon-project.json'); break;
      }
    });
    pane.addEventListener('click', (e) => { if (e.target.id === 'aiGo') runAI(); });

    $('#sAdd').onclick = () => { const n = FM.newScene({ bg: cur().bg, theme: cur().theme }); S.scenes.splice(S.cur + 1, 0, n); selectScene(S.cur + 1); save(); };
    $('#sDup').onclick = () => { const n = fixScene(JSON.parse(JSON.stringify(cur()))); n.id = FM.uid(); n.lines.forEach((l, k) => (l.audio = cur().lines[k].audio)); S.scenes.splice(S.cur + 1, 0, n); selectScene(S.cur + 1); save(); };
    $('#sLeft').onclick = () => { if (S.cur > 0) { const a = S.scenes; [a[S.cur - 1], a[S.cur]] = [a[S.cur], a[S.cur - 1]]; S.cur--; save(); drawStrip(); } };
    $('#sRight').onclick = () => { if (S.cur < S.scenes.length - 1) { const a = S.scenes; [a[S.cur + 1], a[S.cur]] = [a[S.cur], a[S.cur + 1]]; S.cur++; save(); drawStrip(); } };
    $('#sDel').onclick = () => { if (S.scenes.length < 2) { toast('অন্তত একটা scene থাকতে হবে'); return; } if (!confirm('এই scene মুছবে?')) return; S.scenes.splice(S.cur, 1); S.cur = Math.min(S.cur, S.scenes.length - 1); S.sel = null; save(); drawStrip(); renderPane(); };
    $('#bNew').onclick = () => { if (!confirm('নতুন project শুরু করবে? বর্তমান scene গুলো মুছে যাবে।')) return; S.scenes = [FM.newScene({})]; S.cur = 0; S.narr = null; S.music = null; S.sel = null; save(); drawStrip(); renderPane(); };

    const play = $('#bPlay');
    play.onclick = () => { if (P.playing) FM.stop(); else FM.play(P.frozen ? P.t : 0); };
    FM.onPlayState = (on) => { play.textContent = on ? '⏸' : '▶'; if (on) S.sel = null; };
    let seeking = false; const seek = $('#seek');
    seek.addEventListener('input', () => { seeking = true; FM.seek((seek.value / 1000) * FM.total()); });
    seek.addEventListener('change', () => (seeking = false));
    FM.onTick = (pp) => { const tot = FM.total(); if (!seeking) seek.value = Math.round((pp.t / tot) * 1000); $('#tlabel').textContent = fmt(pp.t) + ' / ' + fmt(tot); };

    $('#bExport').onclick = doExport;

    /* canvas drag */
    const cv = $('#stage'); let drag = null;
    const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * FM.W, y: ((e.clientY - r.top) / r.height) * FM.Hh }; };
    cv.addEventListener('pointerdown', (e) => {
      if (P.playing) return;
      const p = pt(e), sc = cur(), hit = FM.hitTest(sc, p.x, p.y);
      P.frozen = false;
      if (!hit) { if (S.sel) { S.sel = null; if (tab === 'scene') renderPane(); } return; }
      const it = hit.type === 'actor' ? sc.actors.find((a) => a.id === hit.id) : sc.props.find((a) => a.id === hit.id);
      S.sel = hit; P.dragging = true; cv.setPointerCapture(e.pointerId);
      drag = { it, dx: it.x * FM.W - p.x, dy: it.y * FM.Hh - p.y, still: Math.abs(it.toX - it.x) < 0.005 };
    });
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return; const p = pt(e);
      const nx = Math.max(0.03, Math.min(0.97, (p.x + drag.dx) / FM.W)), ny = Math.max(0.3, Math.min(1, (p.y + drag.dy) / FM.Hh));
      drag.it.x = nx; drag.it.y = ny; if (drag.still) drag.it.toX = nx;
    });
    const end = () => { if (!drag) return; drag = null; P.dragging = false; save(); if (tab === 'scene') renderPane(); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }

  async function runAI() {
    if (busy) return; const st = $('#aiStat'), btn = $('#aiGo');
    const prompt = $('#aiPrompt').value.trim();
    const useAudio = $('#aiAudio').checked && !!S.narr;
    if (!prompt && !useAudio) { toast('আগে একটা prompt লেখো বা voice দাও'); return; }
    busy = true; btn.disabled = true; st.textContent = '⏳ AI কাজ করছে… (research + সাজানো: ৩০-৯০ সেকেন্ড)';
    try {
      const kind = $('#aiKind').value; S.settings.autoVoice = $('#aiVoice').checked; saveSettings();
      const out = await FM.aiGenerate({ prompt, useAudio, kind, research: $('#aiResearch').checked, targetSec: +($('#aiSec') && $('#aiSec').value) || 40, onWarn: (m) => (st.textContent = m), onStatus: (m) => (st.textContent = '🪄 ' + m) });
      const mode = $('#aiMode').value;
      if (mode === 'append') { S.cur = S.scenes.length; S.scenes = S.scenes.concat(out.scenes); } else { S.scenes = out.scenes; S.cur = 0; }
      S.sel = null; P.frozen = false; save(); drawStrip();
      st.textContent = '✅ ' + out.scenes.length + 'টি scene তৈরি হয়েছে (' + (FM.lastModel || '') + ')। ▶ চাপো, আর Scene ট্যাবে গিয়ে বদলাও।';
      FM.stop(); P.t = 0;
      if (out.warns && out.warns.length) st.textContent += ' ⚠ ' + out.warns.join(' | ');
      if (S.settings.autoVoice && !S.narr) {
        const base = st.textContent;
        try { const r = await FM.makeVoices({ onProgress: (a, b) => (st.textContent = '🔊 Voice-over বানাচ্ছি… ' + a + '/' + b) }); save(); drawStrip(); st.textContent = base + (r && r.fail ? ' · ⚠ ' + r.fail + 'টি voice হয়নি (' + r.err.slice(0, 60) + ')' : ' · 🔊 voice-over তৈরি'); }
        catch (e2) { st.textContent = base + ' · ⚠ Voice-over হয়নি: ' + e2.message.slice(0, 100); }
      }
    } catch (e) { st.textContent = '❌ ' + e.message; }
    busy = false; btn.disabled = false;
  }

  function showResult(blob, name) {
    return new Promise((done) => {
      const ov = $('#overlay'), tx = $('#ovtext'), bar = $('#ovbar'), act = $('#ovact'), url = URL.createObjectURL(blob);
      tx.textContent = '✅ Video তৈরি! (' + (blob.size / 1048576).toFixed(1) + ' MB)'; bar.style.width = '100%';
      const can = !isNative() && navigator.canShare && navigator.canShare({ files: [new File([blob], name, { type: blob.type })] });
      act.hidden = false;
      act.innerHTML = '<video src="' + url + '" controls playsinline style="width:100%;max-height:34vh;border-radius:8px;background:#000;margin:8px 0"></video>' +
        '<div class="row" style="flex-wrap:wrap;justify-content:center"><button class="pri" id="rvSave">📥 ' + (isNative() ? 'Gallery তে Save' : 'Save / Download') + '</button>' + (can ? '<button id="rvShare">📤 Share / Gallery</button>' : '') + '<button id="rvClose">✕ বন্ধ</button></div>';
      const close = () => { act.hidden = true; act.innerHTML = ''; ov.hidden = true; URL.revokeObjectURL(url); done(); };
      $('#rvSave').onclick = () => download(blob, name);
      if (can) $('#rvShare').onclick = async () => { try { await shareFile(blob, name); } catch (e) { if (e.name !== 'AbortError') toast('Share হয়নি'); } };
      $('#rvClose').onclick = close;
    });
  }

  async function doExport() {
    if (P.recording) return;
    try { FM.getCtx(); } catch (e) { }
    if (P.playing) FM.stop();
    const ov = $('#overlay'), tx = $('#ovtext'), bar = $('#ovbar');
    ov.hidden = false; tx.textContent = '🎬 Video বানাচ্ছি… 0%'; bar.style.width = '0';
    try {
      S.sel = null; $('#bPlay').disabled = true;
      if (S.settings.autoVoice && FM.hasKey() && !S.narr && S.scenes.some((sc) => sc.lines.some((l) => l.text && !l.audio))) {
        FM._skipVoice = false; const act = $('#ovact'); act.hidden = false; act.innerHTML = '<div class="mut" id="vErr"></div><button id="vSkip" style="margin-top:8px">⏭ Voice ছাড়া export করো</button>';
        $('#vSkip').onclick = () => { FM._skipVoice = true; };
        tx.textContent = '🔊 Voice বানাচ্ছি… (একটু সময় লাগবে)';
        try { const r = await FM.makeVoices({ onProgress: (a, b) => { tx.textContent = '🔊 Voice বানাচ্ছি… ' + a + '/' + b; }, onError: (m) => { const v = $('#vErr'); if (v) v.textContent = '⚠ ' + m.slice(0, 160); } }); if (r && r.fail && !FM._skipVoice) toast('⚠ ' + r.fail + 'টি লাইনের voice হয়নি: ' + String(r.err).slice(0, 90), 6000); } catch (e3) { toast('⚠ Voice-over হয়নি: ' + e3.message.slice(0, 100), 6000); }
        act.hidden = true; act.innerHTML = ''; FM._skipVoice = false;
        tx.textContent = '🎬 Video বানাচ্ছি… 0%';
      }
      const r = await FM.exportVideo((pc) => { tx.textContent = '🎬 Video বানাচ্ছি… ' + pc + '%'; bar.style.width = pc + '%'; });
      await showResult(r.blob, 'cartoon-video-' + FM.size.id.replace(':', 'x') + '-' + Date.now().toString(36) + '.' + r.ext);
    } catch (e) { toast('❌ ' + e.message, 5000); P.recording = false; FM.stop(); }
    $('#bPlay').disabled = false; if ($('#ovact').hidden) ov.hidden = true; P.t = 0; P.frozen = false;
  }

  /* ---------- start ---------- */
  function start() {
    load(); S.cur = 0;
    const rs = $('#ratioSel'), hd = $('#hdChk');
    rs.innerHTML = optList(Object.entries(FM.RATIO_NAMES), S.settings.ratio); hd.checked = (S.settings.q || 1) > 1;
    const applyRatio = () => { S.settings.ratio = rs.value; S.settings.q = hd.checked ? 1.5 : 1; saveSettings(); FM.setRatio(S.settings.ratio, S.settings.q); };
    FM.onResize = () => { const b = $('.stagebox'); b.style.setProperty('--ar', (FM.W / FM.Hh).toFixed(4)); drawStrip(); };
    rs.onchange = applyRatio; hd.onchange = applyRatio;
    FM.canvas = $('#stage'); FM.setRatio(S.settings.ratio, S.settings.q || 1);
    FM.onKeySwitch = (from, to, n) => toast('🔁 Key ' + from + ' র limit শেষ — Key ' + to + ' দিয়ে চলছে', 4000);
    bind(); renderPane(); drawStrip();
    FM.startLoop($('#stage'));
    FM.loadCustoms().then((n) => { if (n) { renderPane(); drawStrip(); } });
    if (document.fonts && document.fonts.load) { document.fonts.load('700 30px "Hind Siliguri"').then(drawStripSoon).catch(() => { }); }
    if (!FM.hasKey()) setTimeout(() => toast('শুরুতে ⚙ Settings এ Gemini API key বসাও (একবারই)', 4500), 800);
  }
  window.addEventListener('DOMContentLoaded', start);
})(window.FM);
