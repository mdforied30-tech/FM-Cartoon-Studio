/* FM Cartoon Studio - AI voice-over (Gemini TTS) + cache */
(function (FM) {
  const S = FM.S;
  FM.VOICES = [
    ['Zephyr', 'নারী', 'উজ্জ্বল'], ['Kore', 'নারী', 'দৃঢ়'], ['Leda', 'নারী', 'তরুণ'], ['Aoede', 'নারী', 'হালকা'], ['Callirrhoe', 'নারী', 'সহজ'], ['Autonoe', 'নারী', 'উজ্জ্বল'],
    ['Despina', 'নারী', 'মসৃণ'], ['Erinome', 'নারী', 'পরিষ্কার'], ['Laomedeia', 'নারী', 'প্রাণবন্ত'], ['Achernar', 'নারী', 'নরম'], ['Gacrux', 'নারী', 'পরিণত'], ['Pulcherrima', 'নারী', 'স্পষ্ট'],
    ['Vindemiatrix', 'নারী', 'কোমল'], ['Sulafat', 'নারী', 'উষ্ণ'],
    ['Puck', 'পুরুষ', 'চনমনে'], ['Charon', 'পুরুষ', 'তথ্যবহুল'], ['Fenrir', 'পুরুষ', 'উত্তেজিত'], ['Orus', 'পুরুষ', 'দৃঢ়'], ['Enceladus', 'পুরুষ', 'নরম'], ['Iapetus', 'পুরুষ', 'পরিষ্কার'],
    ['Umbriel', 'পুরুষ', 'সহজ'], ['Algieba', 'পুরুষ', 'মসৃণ'], ['Algenib', 'পুরুষ', 'ভারী'], ['Rasalgethi', 'পুরুষ', 'তথ্যবহুল'], ['Alnilam', 'পুরুষ', 'দৃঢ়'], ['Schedar', 'পুরুষ', 'সমান'],
    ['Achird', 'পুরুষ', 'বন্ধুসুলভ'], ['Zubenelgenubi', 'পুরুষ', 'সাধারণ'], ['Sadachbia', 'পুরুষ', 'প্রাণবন্ত'], ['Sadaltager', 'পুরুষ', 'জ্ঞানী'],
  ].map(([id, g, tr]) => ({ id, g, tr }));
  FM.TONES = {
    normal: ['স্বাভাবিক', ''], cheerful: ['খুশি', 'Say in a cheerful, happy way'], excited: ['উত্তেজিত', 'Say in an excited, energetic way'], sad: ['দুঃখী', 'Say in a sad, sorrowful voice'],
    angry: ['রাগী', 'Say in an angry, forceful way'], whisper: ['ফিসফিস', 'Whisper softly'], serious: ['গম্ভীর', 'Say in a serious, firm tone'], calm: ['শান্ত', 'Say in a calm, soothing way'],
    dramatic: ['নাটকীয়', 'Say in a dramatic, theatrical way'], storytelling: ['গল্প বলা', 'Say like a warm storyteller narrating a tale'], fearful: ['ভীত', 'Say in a frightened, trembling voice'],
    proud: ['গর্বিত', 'Say in a proud, confident voice'], royal: ['রাজকীয়', 'Say in a majestic, royal, commanding voice'], wise: ['জ্ঞানী', 'Say in a slow, wise, elderly voice'],
    documentary: ['ডকুমেন্টারি', 'Say like a documentary narrator, clear and measured'],
  };

  /* ---- IndexedDB ---- */
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res) => {
      try {
        const r = indexedDB.open('fmcs', 1);
        r.onupgradeneeded = () => { r.result.createObjectStore('tts'); r.result.createObjectStore('assets'); };
        r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
    return dbp;
  }
  const op = async (store, mode, fn) => {
    const d = await db(); if (!d) return undefined;
    return new Promise((res) => { try { const tx = d.transaction(store, mode), rq = fn(tx.objectStore(store)); tx.oncomplete = () => res(rq && rq.result); tx.onerror = () => res(undefined); tx.onabort = () => res(undefined); } catch (e) { res(undefined); } });
  };
  FM.idb = {
    get: (s, k) => op(s, 'readonly', (o) => o.get(k)),
    put: (s, k, v) => op(s, 'readwrite', (o) => o.put(v, k)),
    del: (s, k) => op(s, 'readwrite', (o) => o.delete(k)),
    all: async (s) => { const d = await db(); if (!d) return []; return new Promise((res) => { try { const out = []; const rq = d.transaction(s, 'readonly').objectStore(s).openCursor(); rq.onsuccess = () => { const cur = rq.result; if (cur) { out.push([cur.key, cur.value]); cur.continue(); } else res(out); }; rq.onerror = () => res(out); } catch (e) { res([]); } }); },
  };

  const b64ToBytes = (b64) => { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
  async function decode(b64, mime) {
    const bytes = b64ToBytes(b64), ctx = FM.getCtx();
    const riff = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
    if (riff) return await ctx.decodeAudioData(bytes.buffer.slice(0));
    const m = /rate=(\d+)/.exec(mime || ''), rate = m ? +m[1] : 24000;
    const n = Math.floor(bytes.length / 2), buf = ctx.createBuffer(1, n, rate), ch = buf.getChannelData(0), dv = new DataView(bytes.buffer);
    for (let i = 0; i < n; i++) ch[i] = dv.getInt16(i * 2, true) / 32768;
    return buf;
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const hash = (str) => { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  FM.hash = hash;

  function body(kind, text, voice, tone) {
    const style = (FM.TONES[tone] || FM.TONES.normal)[1];
    const gc = { responseModalities: ['AUDIO'] };
    if (kind === 'v38') {
      const part = { text };
      if (style) part.speech_metadata = { style };
      gc.speechConfig = { voiceConfig: { voice } };
      return { contents: [{ parts: [part] }], generationConfig: gc };
    }
    gc.speechConfig = { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } };
    return { contents: [{ parts: [{ text: style ? style + ': ' + text : text }] }], generationConfig: gc };
  }

  FM.tts = async function (text, voice, tone) {
    if (FM._quotaOut && Date.now() - FM._quotaOut < 120000) throw new Error('Gemini voice এর quota শেষ (এই API key তে)। কিছুক্ষণ/আগামীকাল চেষ্টা করো, বা billing চালু করো, বা নিজের voice record করো।');
    if (!FM.hasKey()) throw new Error('আগে Settings এ Gemini API key দাও।');
    voice = voice || 'Kore'; tone = tone || 'normal';
    const model = S.settings.ttsModel || 'gemini-3.8-flash-tts';
    const ck = hash([model, voice, tone, text].join('|'));
    const cached = await FM.idb.get('tts', ck);
    if (cached) { try { return await decode(cached.b64, cached.mime); } catch (e) { } }
    const attempts = [[model, 'v38'], [model, 'classic']];
    for (const m of [model === 'gemini-3.8-flash-lite-tts' ? 'gemini-3.8-flash-tts' : 'gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts']) if (!attempts.some((x) => x[0] === m)) attempts.push([m, m.includes('3.8') ? 'v38' : 'classic']);
    let quotaHits = 0;
    let lastErr = '';
    for (const [m, kind] of attempts) {
      for (let tries = 0; tries < 3; tries++) {
        if (FM._skipVoice) throw new Error('Voice বাদ দেওয়া হয়েছে');
        let r, j;
        if (FM._ttsPause && FM._ttsPause > Date.now()) await sleep(FM._ttsPause - Date.now());
        try {
          const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 45000);
          r = await FM.gfetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', { signal: ac.signal, method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body(kind, text, voice, tone)) });
          clearTimeout(to); j = await r.json().catch(() => ({}));
        } catch (e) { lastErr = e.message; await sleep(1500); continue; }
        if (r.status === 429 && /quota/i.test((j.error && j.error.message) || '')) { lastErr = (j.error && j.error.message) || 'quota'; quotaHits++; break; }
        if (r.status === 429 || r.status === 503 || r.status === 500) { lastErr = (j.error && j.error.message) || 'HTTP ' + r.status; const w = 4000 * Math.pow(2, tries); FM._ttsPause = Math.max(FM._ttsPause || 0, Date.now() + w); await sleep(w); continue; }
        if (!r.ok) { lastErr = (j.error && j.error.message) || 'HTTP ' + r.status; break; }
        const parts = (((j.candidates || [])[0] || {}).content || {}).parts || [];
        const ad = parts.map((x) => x.inlineData || x.inline_data).find(Boolean);
        if (!ad || !ad.data) { lastErr = 'audio পাওয়া যায়নি'; break; }
        const mime = ad.mimeType || ad.mime_type || '';
        try { const buf = await decode(ad.data, mime); FM.idb.put('tts', ck, { b64: ad.data, mime }); return buf; } catch (e) { lastErr = 'decode error: ' + e.message; break; }
      }
    }
    if (quotaHits >= 2) FM._quotaOut = Date.now();
    throw new Error('Voice বানানো যায়নি: ' + lastErr);
  };

  FM.resolveVoice = (sc, l) => {
    const narr = l.actor == null || l.actor < 0;
    if (narr) return { voice: S.settings.narrVoice || 'Charon', tone: l.tone || 'documentary' };
    const a = sc.actors[l.actor];
    const cv = a ? FM.charVoice(a.ch) : { voice: 'Kore', tone: 'normal' };
    return { voice: (a && a.voice) || cv.voice, tone: l.tone || cv.tone || 'normal' };
  };

  FM.makeLineVoice = async (sc, l) => {
    const { voice, tone } = FM.resolveVoice(sc, l);
    const buf = await FM.tts(l.text, voice, tone);
    l.audio = FM.addBuffer(buf, 'AI ' + voice); l.ai = true;
    return l.audio;
  };

  FM.makeVoices = async function (o) {
    o = o || {};
    if (S.narr) return 0;
    const jobs = [];
    S.scenes.forEach((sc) => sc.lines.forEach((l) => { if (l.text && l.text.trim() && !l.audio) jobs.push([sc, l]); }));
    let done = 0, fail = 0, firstErr = '', i = 0;
    const worker = async () => {
      while (i < jobs.length) {
        if (FM._skipVoice) return;
        const [sc, l] = jobs[i++];
        try { await FM.makeLineVoice(sc, l); } catch (e) { fail++; firstErr = firstErr || e.message; if (o.onError) o.onError(e.message); }
        done++; if (o.onProgress) o.onProgress(done, jobs.length);
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    /* যেগুলো হয়নি, একটা একটা করে আবার */
    const missing = jobs.filter(([sc, l]) => !l.audio);
    for (const [sc, l] of missing) { if (FM._skipVoice) break; try { await FM.makeLineVoice(sc, l); fail--; } catch (e) { firstErr = e.message; } if (o.onProgress) o.onProgress(done, jobs.length); }
    if (jobs.length && fail === jobs.length) throw new Error(firstErr);
    return { n: jobs.length, fail, err: firstErr };
  };
})(window.FM);
