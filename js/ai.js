/* FM Cartoon Studio - Gemini: prompt (+ voice) থেকে scene বানানো */
(function (FM) {
  const S = FM.S;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);

  function bufferToWavBase64(buffer, rate) {
    rate = rate || 16000;
    const src = buffer.getChannelData(0), ratio = buffer.sampleRate / rate, n = Math.floor(src.length / ratio);
    const out = new DataView(new ArrayBuffer(44 + n * 2));
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); out.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
    out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); ws(36, 'data'); out.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const s = clamp(src[Math.floor(i * ratio)] || 0, -1, 1); out.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
    const bytes = new Uint8Array(out.buffer); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  const KINDS = {
    story: ['গল্প / কার্টুন', ''],
    history: ['ইতিহাস (ডকুমেন্টারি)', 'KIND: historical documentary. Be factual and respectful; do NOT invent dates, names or events you are not sure about; no gore or graphic violence (show tension with smoke, flags, silhouettes, props). Use a narrator for most lines (actor -1, tone "documentary" or "storytelling") and let historical characters speak only short, plausible lines. Pick history characters, history backgrounds, props (sword, flag, ship, cannon, scroll...), and themes like old_film, golden, war_smoke, dust.'],
    edu: ['শিক্ষামূলক', 'KIND: educational explainer for learners. Clear step-by-step explanation; a teacher character plus narrator; use props and text titles to show key words.'],
    social: ['সমস্যা / সচেতনতা', 'KIND: social awareness video about a real-life problem (e.g. flood, traffic, pollution, drought). Show the problem, its effect on people, then a hopeful solution. Respectful, no graphic content.'],
  };
  FM.KINDS = KINDS;
  function systemPrompt(hasAudio, targetSec, kind) {
    const chars = FM.CHARS.map((c) => c.id + ' (' + c.name + ')').concat(FM.customList('char').map((c) => c.id + ' (' + c.name + ', custom)')).join(', ');
    const bgs = FM.BGS.map((b) => b.id + ' (' + b.name + ')').concat(FM.customList('bg').map((c) => c.id + ' (' + c.name + ', custom)')).join(', ');
    const themes = FM.THEMES.map((t) => t.id + ' (' + t.name + ')').join(', ');
    const props = FM.PROPS.map((p) => p.id).concat(FM.customList('prop').map((c) => c.id)).join(', ');
    const voices = FM.VOICES.map((v) => v.id).join(', '), tones = Object.keys(FM.TONES).join('|'), holds = Object.keys(FM.HOLDS || {}).filter((k) => k !== 'none').join('|');
    return [
      'You are the director of a 2D cartoon studio. Convert the request into a JSON storyboard. Output ONLY valid JSON, no markdown.',
      'Schema: {"title":string,"scenes":[{"bg":id,"theme":id,"dur":seconds,"cam":"none|zoomIn|zoomOut|panLeft|panRight|shake",' +
      '"start":seconds(optional),"end":seconds(optional),' +
      '"actors":[{"ch":id,"x":0-1,"toX":0-1,"act":"idle|walk|run|jump|wave|dance|clap|talk","exp":"happy|neutral|sad|angry|surprised|laugh","flip":bool,"s":0.6-1.4,"voice":"optional voice name","hold":"optional item in hand: ' + holds + '"}],' +
      '"props":[{"pr":id,"x":0-1,"toX":0-1,"y":0.8-0.95,"s":0.6-2,"anim":"none|float|bounce|spin|sway"}],' +
      '"text":"optional big title text for the scene",' +
      '"lines":[{"actor":index in this scene\'s actors array, or -1 for an off-screen narrator,"text":string,"tone":"' + tones + '"}]}],' +
      '"custom_assets":[{"id":"short_id","type":"char|bg|prop","name":"short bangla name","description":"detailed ENGLISH visual description for an image generator"}]}',
      'Allowed character ids: ' + chars,
      'Allowed background ids: ' + bgs,
      'Allowed theme ids: ' + themes,
      'Allowed prop ids: ' + props,
      'Allowed voice names (optional, otherwise chosen automatically by character): ' + voices,
      'If something important to the story is NOT in the allowed lists (a specific landmark, person, vehicle, object), do not substitute silently: add it to custom_assets (max 5, only when truly needed) and reference it in scenes as "custom:<id>" (in ch, bg or pr). Always prefer allowed ids when a good match exists.',
      (KINDS[kind] || KINDS.story)[1],
      'Rules: 1-3 actors per scene, spread x so characters do not overlap (differ by at least 0.25). Choose backgrounds and themes that match the story mood. Every scene needs 1-3 short lines of dialogue or narration. Use a walking move (toX different from x) when a character should travel. Write dialogue in the same language as the user request (Bangla stays Bangla). Keep a consistent main character across scenes.',
      hasAudio
        ? 'An audio recording is attached. Listen to it, transcribe what is said, and split it into scenes in order. Every scene MUST have "start" and "end" (seconds in the recording) covering the whole recording without gaps; "lines" are the exact spoken sentences of that segment. Pick characters/backgrounds that illustrate what is being said. The user prompt below adds style/story instructions.'
        : 'Target total length about ' + (targetSec || 40) + ' seconds (sum of "dur"; each scene 4-9 seconds).',
    ].join('\n');
  }

  function parseJSON(txt) {
    txt = String(txt || '').replace(/```json|```/g, '').trim();
    try { return JSON.parse(txt); } catch (e) { const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); if (a >= 0 && b > a) return JSON.parse(txt.slice(a, b + 1)); throw new Error('AI এর উত্তর JSON আকারে আসেনি, আবার চেষ্টা করো।'); }
  }

  async function callGemini(parts) {
    if (!FM.hasKey()) throw new Error('আগে ⚙ Settings এ Gemini API key দাও (একবারই লাগবে)।');
    const first = (S.settings.model || FM.MODELS[0]).trim();
    const order = [first].concat(FM.MODELS.filter((m) => m !== first));
    let lastErr;
    for (const model of order) {
      const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
      const res = await FM.gfetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json' } }) });
      if (res.ok) {
        const j = await res.json();
        const txt = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map((p) => p.text || '').join('');
        if (!txt) { lastErr = new Error('AI খালি উত্তর দিয়েছে (' + model + ')'); continue; }
        FM.lastModel = model;
        return parseJSON(txt);
      }
      const t = await res.text();
      lastErr = new Error('Gemini error ' + res.status + ' (' + model + '): ' + t.slice(0, 220));
      if (![404, 429, 500, 503].includes(res.status)) throw lastErr; /* key/আর্জি ভুল হলে আর চেষ্টা নয় */
    }
    throw lastErr;
  }
  /* আগে topic নিয়ে research (Google Search grounding), তারপর storyboard */
  FM.research = async function (topic, kind, onStatus) {
    if (!FM.hasKey()) throw new Error('API key নেই');
    const first = (S.settings.model || FM.MODELS[0]).trim();
    const order = [first].concat(FM.MODELS.filter((m) => m !== first));
    const prompt = 'Research this topic thoroughly for a Bangla ' + (kind === 'social' ? 'awareness' : 'documentary') + ' video: "' + topic + '".\nWrite a factual brief (about 600-900 words, in Bangla with names/dates also in English where useful): background, a clear chronological timeline, key people, places, causes and effects, interesting verified details, and why it matters. Clearly mark anything uncertain or disputed. Do not invent facts.';
    let lastErr = '';
    for (const withSearch of [true, false]) {
      for (const model of order) {
        try {
          const body = { contents: [{ role: 'user', parts: [{ text: prompt }] }] };
          if (withSearch) body.tools = [{ google_search: {} }];
          const res = await FM.gfetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          if (!res.ok) { lastErr = 'HTTP ' + res.status; if (res.status === 400 && withSearch) break; if ([404, 429, 500, 503].includes(res.status)) continue; break; }
          const j = await res.json();
          const txt = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map((p) => p.text || '').join('').trim();
          if (txt.length > 200) return { text: txt.slice(0, 9000), searched: withSearch };
        } catch (e) { lastErr = e.message; }
      }
    }
    throw new Error('Research হয়নি (' + lastErr + ')');
  };
  FM.MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash', 'gemini-3.6-flash', 'gemini-3.7-flash'];

  const okChar = (id) => (FM.CHARS.some((c) => c.id === id) || FM.customs[id] ? id : 'boy');
  const okBg = (id) => (FM.BGS.some((c) => c.id === id) || FM.customs[id] ? id : 'ghor');
  const okTheme = (id) => (FM.THEMES.some((c) => c.id === id) ? id : 'day');
  const okProp = (id) => (FM.PROPS.some((c) => c.id === id) || FM.customs[id] ? id : null);

  function normalize(json, narrDur, cmap, warns) {
    cmap = cmap || {}; warns = warns || [];
    const mp = (id) => { id = String(id || ''); if (id.startsWith('custom:')) { const k = id.slice(7); return cmap[k] || null; } return FM.customs[id] ? id : id; };
    const arr = Array.isArray(json) ? json : json.scenes || [];
    let scenes = arr.map((s) => {
      const na = Math.max(1, Math.min(3, (s.actors || []).length));
      let dur = clamp(num(+s.dur, 5), 2, 40);
      if (num(+s.start, null) != null && num(+s.end, null) != null && +s.end > +s.start) dur = clamp(+s.end - +s.start, 1, 120);
      const sc = FM.newScene({ bg: okBg(mp(s.bg)), theme: okTheme(s.theme), dur, cam: ['none', 'zoomIn', 'zoomOut', 'panLeft', 'panRight', 'shake'].includes(s.cam) ? s.cam : 'none' });
      sc.actors = (s.actors || []).slice(0, 4).map((a, i) => {
        const dx = (i + 1) / (na + 1);
        const x = clamp(num(+a.x, dx), 0.08, 0.92), toX = clamp(num(+a.toX, x), 0.08, 0.92);
        return FM.newActor(okChar(mp(a.ch)), { voice: FM.VOICES.some((v) => v.id === a.voice) ? a.voice : '', hold: (a.hold && a.hold !== 'none' && FM.HOLDS && FM.HOLDS[a.hold]) ? a.hold : '', x, toX, act: FM.ACTIONS[a.act] ? a.act : 'idle', exp: FM.EXPS[a.exp] ? a.exp : 'happy', flip: !!a.flip, s: clamp(num(+a.s, 1), 0.5, 1.6) });
      });
      sc.props = (s.props || []).slice(0, 6).map((p) => Object.assign({}, p, { pr: okProp(mp(p.pr)) })).filter((p) => p.pr).map((p) => FM.newProp(p.pr, { x: clamp(num(+p.x, 0.5), 0.05, 0.95), toX: clamp(num(+p.toX, num(+p.x, 0.5)), 0.05, 0.95), y: clamp(num(+p.y, 0.87), 0.6, 0.97), s: clamp(num(+p.s, 1), 0.4, 2.5), anim: FM.PROP_ANIMS[p.anim] ? p.anim : 'none' }));
      sc.lines = (s.lines || []).slice(0, 6).map((l) => { const ai = parseInt(l.actor, 10); return { actor: ai === -1 || !sc.actors.length ? -1 : clamp(isNaN(ai) ? 0 : ai, 0, sc.actors.length - 1), text: String(l.text || '').trim(), tone: FM.TONES[l.tone] ? l.tone : '', audio: null }; }).filter((l) => l.text);
      if (s.text) sc.texts = [FM.newText(String(s.text).slice(0, 60))];
      return sc;
    }).filter((sc) => sc.actors.length || sc.props.length);
    scenes.warns = warns;
    if (!scenes.length) throw new Error('AI কোনো scene বানাতে পারেনি, prompt আরেকটু পরিষ্কার করে আবার চেষ্টা করো।');
    if (narrDur) {
      const sum = scenes.reduce((a, s) => a + s.dur, 0), f = narrDur / sum;
      scenes.forEach((s) => (s.dur = Math.max(1, +(s.dur * f).toFixed(2))));
    }
    return { title: json.title || '', scenes, warns };
  }

  /* opts: {prompt, useAudio, targetSec} */
  FM.aiGenerate = async function (opts) {
    const hasAudio = !!(opts.useAudio && S.narr);
    let notes = '';
    if (opts.research && opts.prompt && !hasAudio) {
      try { if (opts.onStatus) opts.onStatus('🔎 Topic নিয়ে research করছি…'); const r = await FM.research(opts.prompt, opts.kind); notes = '\n\nRESEARCH NOTES (base the facts on these; do not add facts that are not here or that you are unsure about):\n' + r.text; if (opts.onWarn) opts.onWarn('✅ Research শেষ' + (r.searched ? ' (web search সহ)' : '') + ' — এবার video সাজাচ্ছি…'); }
      catch (e) { if (opts.onWarn) opts.onWarn('⚠ Research হয়নি, নিজের জানা তথ্য দিয়ে বানাচ্ছি…'); }
    }
    const userText = 'USER REQUEST:\n' + (opts.prompt || '(no extra instructions, just illustrate the recording)') + notes;
    const parts = [{ text: systemPrompt(hasAudio, opts.targetSec, opts.kind) + '\n\n' + userText }];
    if (hasAudio) {
      if (S.narr.duration > 480) throw new Error('Voice ৮ মিনিটের বেশি হলে AI audio শুনতে পারবে না। ছোট করো বা "Voice শুনো" বন্ধ করো।');
      parts.unshift({ inline_data: { mime_type: 'audio/wav', data: bufferToWavBase64(S.narr.buffer, 16000) } });
    }
    let json;
    try { json = await callGemini(parts); }
    catch (e) {
      if (hasAudio && !/API key/.test(e.message)) { opts.onWarn && opts.onWarn('Audio পাঠিয়ে হয়নি, শুধু prompt দিয়ে বানাচ্ছি…'); json = await callGemini([{ text: systemPrompt(false, S.narr.duration, opts.kind) + '\n\n' + userText }]); }
      else throw e;
    }
    const cmap = {}, warns = [], typeMap = { char: 'char', character: 'char', bg: 'bg', background: 'bg', prop: 'prop' };
    for (const ca of (json.custom_assets || []).slice(0, 5)) {
      const type = typeMap[ca.type]; if (!type || !ca.id || !ca.description) continue;
      try { const a = await FM.makeAsset({ type, name: String(ca.name || ca.id).slice(0, 30), desc: String(ca.description), onStatus: opts.onStatus }); cmap[ca.id] = a.id; }
      catch (e) { warns.push('"' + (ca.name || ca.id) + '" বানানো যায়নি (' + e.message.slice(0, 80) + ') — library থেকে বিকল্প বসানো হয়েছে'); }
    }
    return normalize(json, S.narr ? S.narr.duration : 0, cmap, warns);
  };

  /* প্রতিটা key আলাদা করে পরীক্ষা */
  FM.testKeys = async function () {
    const ks = FM.keyList(); if (!ks.length) throw new Error('Key খালি');
    const model = (S.settings.model || FM.MODELS[0]).trim(), out = [];
    for (const k of ks) {
      try {
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k }, body: JSON.stringify({ contents: [{ parts: [{ text: 'Say OK' }] }] }) });
        if (res.ok) out.push('✅ ঠিক'); else { let m = ''; try { m = (await res.json()).error.message; } catch (e) { } out.push('❌ ' + res.status + ' ' + String(m).slice(0, 70)); }
      } catch (e) { out.push('❌ ' + e.message); }
    }
    return out;
  };
})(window.FM);
