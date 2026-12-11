/* FM Cartoon Studio - state, timeline, renderer, audio player, video export */
(function (FM) {
  FM.RATIOS = { '16:9': [1280, 720], '9:16': [720, 1280], '1:1': [960, 960], '4:5': [768, 960], '4:3': [960, 720], '21:9': [1280, 548] };
  FM.RATIO_NAMES = { '16:9': '16:9 YouTube', '9:16': '9:16 Reels/Shorts/TikTok', '1:1': '1:1 Square', '4:5': '4:5 Instagram', '4:3': '4:3 Classic', '21:9': '21:9 Cinema' };
  FM.size = { id: '16:9', w: 1280, h: 720, u: 1, q: 1 };
  FM.setRatio = (id, q) => {
    const r = FM.RATIOS[id] || FM.RATIOS['16:9']; if (!FM.RATIOS[id]) id = '16:9';
    q = q || 1;
    FM.W = r[0]; FM.Hh = r[1];
    FM.size = { id, w: r[0], h: r[1], u: Math.sqrt(r[0] * r[1]) / 960, q };
    if (FM.canvas) { FM.canvas.width = Math.round(r[0] * q); FM.canvas.height = Math.round(r[1] * q); }
    if (FM.onResize) FM.onResize();
  };
  const S = (FM.S = { scenes: [], cur: 0, sel: null, narr: null, music: null, settings: { key: '', model: 'gemini-3.8-flash', ttsModel: 'gemini-3.8-flash-tts', imageModel: 'gemini-3.1-flash-image', narrVoice: 'Charon', autoVoice: true, ratio: '16:9', q: 1, subs: true, musicVol: 0.25 } });
  const A = (FM.A = {});
  let uidN = 0, aidN = 0;
  FM.uid = () => 'i' + ++uidN + Math.random().toString(36).slice(2, 6);

  FM.newScene = (o) => Object.assign({ id: FM.uid(), bg: 'ghor', theme: 'day', dur: 5, cam: 'none', trans: 'fade', speaker: 0, actors: [], props: [], texts: [], lines: [] }, o || {});
  FM.newActor = (ch, o) => Object.assign({ id: FM.uid(), ch, x: 0.5, toX: 0.5, y: 0.87, s: 1, flip: false, act: 'idle', exp: 'happy', hold: '', voice: '' }, o || {});
  FM.newProp = (pr, o) => Object.assign({ id: FM.uid(), pr, x: 0.5, toX: 0.5, y: 0.87, s: 1, anim: 'none', flip: false }, o || {});
  FM.newText = (text, o) => Object.assign({ id: FM.uid(), text, x: 0.5, y: 0.18, size: 56, color: '#ffffff' }, o || {});
  FM.CAMS = { none: 'কিছু না', zoomIn: 'জুম ইন', zoomOut: 'জুম আউট', panLeft: 'বামে প্যান', panRight: 'ডানে প্যান', shake: 'কাঁপুনি' };
  FM.TRANS = { fade: 'ফেড', slide: 'স্লাইড', zoom: 'জুম', cut: 'কাট' };

  /* ---------- একাধিক API key (একটার limit শেষ হলে পরেরটা) ---------- */
  FM.keyList = () => { const st = S.settings; const ks = (st.keys || []).map((k) => String(k || '').trim()).filter(Boolean); if (!ks.length && st.key) ks.push(String(st.key).trim()); return [...new Set(ks)]; };
  FM.hasKey = () => FM.keyList().length > 0;
  const bad = {}; /* key -> কখন পর্যন্ত বাদ */
  FM.keyStatus = () => FM.keyList().map((k, i) => ({ i, k, ok: !(bad[k] > Date.now()), until: bad[k] || 0, cur: k === FM._curKey }));
  FM.gfetch = async (url, init) => {
    const ks = FM.keyList();
    if (!ks.length) throw new Error('আগে ⚙ Settings এ Gemini API key দাও।');
    const now = Date.now();
    let order = ks.filter((k) => !(bad[k] > now)).concat(ks.filter((k) => bad[k] > now));
    let last = null;
    for (let n = 0; n < order.length; n++) {
      const k = order[n];
      const headers = Object.assign({}, init.headers, { 'x-goog-api-key': k });
      const res = await fetch(url, Object.assign({}, init, { headers }));
      last = res;
      if (res.status === 429 || res.status === 403 || res.status === 401 || (res.status === 400 && n < order.length - 1 && false)) {
        let msg = ''; try { msg = (await res.clone().json()).error.message || ''; } catch (e) { }
        const quota = /quota|exceeded|billing/i.test(msg) || res.status !== 429;
        bad[k] = Date.now() + (res.status === 429 && !quota ? 20000 : res.status === 429 ? 600000 : 3600000);
        if (n < order.length - 1) { FM._curKey = order[n + 1]; if (FM.onKeySwitch) FM.onKeySwitch(order.indexOf(k) + 1, n + 2, ks.length); continue; }
      } else { FM._curKey = k; return res; }
    }
    return last;
  };

  /* ---------- audio ---------- */
  FM.getCtx = () => {
    if (!FM.actx) FM.actx = new (window.AudioContext || window.webkitAudioContext)();
    if (FM.actx.state === 'suspended') FM.actx.resume();
    return FM.actx;
  };
  FM.addBuffer = (buffer, name) => { const id = 'a' + ++aidN; A[id] = { buffer, blob: null, mime: 'audio/wav', name: name || 'tts', duration: buffer.duration }; return id; };
  FM.addAudio = async (blob, name) => {
    const buf = await blob.arrayBuffer();
    const buffer = await FM.getCtx().decodeAudioData(buf.slice(0));
    const id = 'a' + ++aidN;
    A[id] = { buffer, blob, mime: blob.type, name: name || 'audio', duration: buffer.duration };
    return id;
  };

  /* ---------- timeline math ---------- */
  FM.lineDur = (l) => (l.audio && A[l.audio] ? A[l.audio].duration + 0.25 : Math.max(1.2, (l.text || '').length * 0.075 + 0.4));
  FM.sceneDur = (sc) => {
    if (S.narr) return Math.max(1, sc.dur);
    const sum = sc.lines.reduce((a, l) => a + FM.lineDur(l), 0);
    return Math.max(sc.dur, sum, 1);
  };
  FM.lineTimes = (sc) => {
    if (S.narr) { const n = sc.lines.length || 1, d = FM.sceneDur(sc) / n; return sc.lines.map((l, i) => ({ s: i * d, d })); }
    let t = 0;
    return sc.lines.map((l) => { const d = FM.lineDur(l), o = { s: t, d }; t += d; return o; });
  };
  FM.starts = () => { let t = 0; return S.scenes.map((sc) => { const s = t; t += FM.sceneDur(sc); return s; }); };
  FM.total = () => {
    let t = S.scenes.reduce((a, sc) => a + FM.sceneDur(sc), 0);
    if (S.narr) t = Math.max(t, S.narr.duration);
    return Math.max(t, 1);
  };
  FM.sceneAt = (t) => {
    const st = FM.starts();
    let i = S.scenes.length - 1;
    for (let k = 0; k < st.length; k++) if (t < st[k] + FM.sceneDur(S.scenes[k])) { i = k; break; }
    return { i: Math.max(0, i), ts: t - (st[i] || 0) };
  };

  /* ---------- renderer ---------- */
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const flap = (ts) => Math.abs(Math.sin(ts * 13)) * 0.75 * (0.55 + 0.45 * Math.sin(ts * 4.1));

  function wrap(c, text, maxW) {
    const words = String(text).split(/\s+/), lines = [];
    let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur);
    return lines;
  }
  const FONT = '"Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif';

  FM.itemPos = (o, p) => {
    const W = FM.W, H = FM.Hh;
    const tx = o.toX == null ? o.x : o.toX;
    const x = (o.x + (tx - o.x) * ease(p)) * W;
    return { x, y: o.y * H, moving: Math.abs(tx - o.x) > 0.01 && p < 0.985, dir: tx < o.x };
  };

  FM.renderScene = function (c, sc, ts, opt) {
    opt = opt || {};
    const W = FM.W, H = FM.Hh, u = FM.size.u;
    const dur = FM.sceneDur(sc), p = Math.max(0, Math.min(1, ts / dur));
    c.save();
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    const tr = sc.trans || 'fade', ti = Math.min(1, ts / 0.5), te = 1 - Math.pow(1 - ti, 3);
    let z = 1, tx = 0, ty = 0;
    const pe = p * p * (3 - 2 * p); /* smooth ease in-out */
    z = 1.02 + 0.012 * Math.sin(ts * 0.5); tx = Math.sin(ts * 0.37) * 0.004 * W; ty = Math.cos(ts * 0.31) * 0.004 * H; /* soft handheld drift */
    switch (sc.cam) {
      case 'zoomIn': z = 1.02 + 0.15 * pe; break;
      case 'zoomOut': z = 1.17 - 0.15 * pe; break;
      case 'panLeft': z = 1.12; tx = 0.05 * W - 0.1 * W * pe; break;
      case 'panRight': z = 1.12; tx = -0.05 * W + 0.1 * W * pe; break;
      case 'shake': tx = Math.sin(ts * 40) * 6 * u; ty = Math.cos(ts * 37) * 4 * u; break;
    }
    if (tr === 'zoom' && ti < 1) z *= 1 + (1 - te) * 0.25;
    if (tr === 'slide' && ti < 1) tx += (1 - te) * W * 0.4;
    c.translate(W / 2 + tx, H / 2 + ty); c.scale(z, z); c.translate(-W / 2, -H / 2);

    /* background: 1280x720 কে cover করে বসানো */
    c.save();
    const bs = Math.max(W / 1280, H / 720);
    c.translate(W / 2, H / 2); c.scale(bs, bs); c.translate(-640, -360);
    c.beginPath(); c.rect(0, 0, 1280, 720); c.clip();
    FM.W = 1280; FM.Hh = 720;
    try { FM.drawBG(c, sc.bg, ts); } finally { FM.W = W; FM.Hh = H; }
    c.restore();

    const items = [];
    sc.props.forEach((o) => items.push({ k: 'p', o, y: o.y }));
    sc.actors.forEach((o, i) => items.push({ k: 'a', o, y: o.y, i }));
    items.sort((a, b) => a.y - b.y);
    const sp = opt.speak || { idx: -1, amt: null };
    for (const it of items) {
      const o = it.o, pos = FM.itemPos(o, p);
      if (it.k === 'p') {
        FM.drawProp(c, { pr: o.pr, x: pos.x, y: pos.y, s: o.s * u, anim: o.anim, flip: o.flip }, ts);
      } else {
        let act = o.act || 'idle';
        if (act === 'idle' && pos.moving) act = 'walk';
        const speaking = sp.idx === it.i;
        const mouth = speaking ? (sp.amt != null ? sp.amt : flap(ts)) : 0;
        const pin = Math.max(0, Math.min(1, (ts - 0.1 * it.i) / 0.55)), k1 = 1.70158, e1 = pin - 1, eb = 1 + (k1 + 1) * e1 * e1 * e1 + k1 * e1 * e1;
        c.save(); c.globalAlpha = 0.55 + 0.45 * Math.min(1, pin * 2);
        FM.drawChar(c, o.ch, { x: pos.x, y: pos.y, s: o.s * u * (0.82 + 0.18 * eb), flip: !!o.flip !== (pos.moving && pos.dir), act, exp: o.exp, mouth, t: ts, seed: it.i, hold: o.hold });
        c.restore();
      }
    }
    FM.drawTheme(c, sc.theme, ts);
    { const vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.22)'); c.fillStyle = vg; c.fillRect(-W, -H, W * 3, H * 3); }

    for (const tx of sc.texts || []) {
      const sz = tx.size * u;
      c.save(); c.font = 'bold ' + sz + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineWidth = Math.max(4, sz / 8); c.strokeStyle = 'rgba(0,0,0,.75)'; c.lineJoin = 'round'; c.strokeText(tx.text, tx.x * W, tx.y * H); c.fillStyle = tx.color; c.fillText(tx.text, tx.x * W, tx.y * H); c.restore();
    }

    if (opt.sel) {
      const f = items.find((it) => it.o.id === opt.sel.id);
      if (f) {
        const pos = FM.itemPos(f.o, p);
        const b = f.k === 'a' ? FM.charBox(f.o.ch, { x: pos.x, y: pos.y, s: f.o.s * u }) : FM.propBox({ x: pos.x, y: pos.y, s: f.o.s * u });
        c.save(); c.setLineDash([10, 7]); c.lineWidth = 3; c.strokeStyle = '#22d3ee'; c.strokeRect(b.x, b.y, b.w, b.h); c.restore();
      }
    }
    c.restore();

    /* subtitle (camera বাইরে) */
    if (FM.S.settings.subs && opt.speak && opt.speak.text) {
      const fsz = Math.max(24, Math.min(44, W / 30)), bw = W * 0.88, lh = fsz * 1.33;
      c.save(); c.font = 'bold ' + fsz + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      const lines = wrap(c, opt.speak.text, bw - 40), bh = lines.length * lh + 22, by = H - H * 0.04 - bh;
      c.fillStyle = 'rgba(0,0,0,.6)'; FM.d.rr(c, W / 2 - bw / 2, by, bw, bh, 16); c.fill();
      c.fillStyle = '#fff'; lines.forEach((l, i) => c.fillText(l, W / 2, by + 11 + lh * i + lh / 2));
      c.restore();
    }
    if (tr === 'fade' && ti < 1) { c.fillStyle = 'rgba(0,0,0,' + (1 - te) + ')'; c.fillRect(0, 0, W, H); }
  };

  FM.hitTest = (sc, px, py) => {
    const W = FM.W, H = FM.Hh, u = FM.size.u;
    const items = [];
    sc.props.forEach((o) => items.push({ k: 'p', o, y: o.y }));
    sc.actors.forEach((o) => items.push({ k: 'a', o, y: o.y }));
    items.sort((a, b) => b.y - a.y);
    for (const it of items) {
      const pos = { x: it.o.x * W, y: it.o.y * H };
      const b = it.k === 'a' ? FM.charBox(it.o.ch, { x: pos.x, y: pos.y, s: it.o.s * u }) : FM.propBox({ x: pos.x, y: pos.y, s: it.o.s * u });
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return { type: it.k === 'a' ? 'actor' : 'prop', id: it.o.id };
    }
    return null;
  };

  /* ---------- player ---------- */
  const P = (FM.P = { playing: false, frozen: false, dragging: false, t: 0, from: 0, t0: 0, nodes: [], amp: 0, recording: false, pvBase: 0 });
  let G = null;
  function graph() {
    const ctx = FM.getCtx();
    if (G && G.ctx === ctx) return G;
    const master = ctx.createGain(), voice = ctx.createGain(), music = ctx.createGain(), analyser = ctx.createAnalyser(), spk = ctx.createGain(), mute = ctx.createGain();
    analyser.fftSize = 1024; mute.gain.value = 0;
    voice.connect(master); music.connect(master); master.connect(spk); spk.connect(ctx.destination);
    voice.connect(analyser); analyser.connect(mute); mute.connect(ctx.destination);
    const rec = ctx.createMediaStreamDestination(); master.connect(rec);
    G = { ctx, master, voice, music, analyser, spk, rec, buf: new Float32Array(analyser.fftSize) };
    return G;
  }
  function addSrc(buffer, when, offset, dest, loop) {
    const s = G.ctx.createBufferSource(); s.buffer = buffer; s.loop = !!loop; s.connect(dest);
    s.start(when, offset); P.nodes.push(s);
  }
  function stopNodes() { P.nodes.forEach((n) => { try { n.stop(); } catch (e) { } try { n.disconnect(); } catch (e) { } }); P.nodes = []; }

  FM.play = function (from) {
    if (!S.scenes.length) return;
    const g = graph(), ctx = g.ctx;
    stopNodes();
    from = from || 0; if (from >= FM.total() - 0.05) from = 0;
    P.from = from; P.t = from; P.playing = true; P.frozen = false;
    const now = ctx.currentTime + 0.08; P.t0 = now;
    g.music.gain.value = S.settings.musicVol;
    const place = (buffer, st, dest) => {
      const d = buffer.duration;
      if (st + d <= from) return;
      if (st >= from) addSrc(buffer, now + (st - from), 0, dest); else addSrc(buffer, now, from - st, dest);
    };
    if (S.narr) place(S.narr.buffer, 0, g.voice);
    else { const stt = FM.starts(); S.scenes.forEach((sc, i) => { const lt = FM.lineTimes(sc); sc.lines.forEach((l, j) => { if (l.audio && A[l.audio]) place(A[l.audio].buffer, stt[i] + lt[j].s, g.voice); }); }); }
    if (S.music) addSrc(S.music.buffer, now, from % S.music.buffer.duration, g.music, true);
    if (FM.onPlayState) FM.onPlayState(true);
  };
  FM.stop = function (ended) {
    const was = P.playing;
    stopNodes(); P.playing = false; P.amp = 0;
    if (FM.onPlayState) FM.onPlayState(false);
    if (was && ended && P.onEnd) { const f = P.onEnd; P.onEnd = null; f(); }
  };
  FM.seek = (t) => { const was = P.playing; P.t = Math.max(0, Math.min(FM.total(), t)); if (was) FM.play(P.t); else { P.frozen = true; const r = FM.sceneAt(P.t); S.cur = r.i; if (FM.onSceneChange) FM.onSceneChange(); } };

  FM.speakInfo = function (sc, ts) {
    const lt = FM.lineTimes(sc);
    let li = -1;
    for (let j = 0; j < lt.length; j++) if (ts >= lt[j].s && ts < lt[j].s + lt[j].d) { li = j; break; }
    let idx = li >= 0 ? sc.lines[li].actor : -1;
    if (S.narr && idx < 0 && sc.speaker >= 0 && sc.lines.length === 0) idx = sc.speaker;
    let amt = null;
    if (P.playing && G && (S.narr || (li >= 0 && sc.lines[li].audio && A[sc.lines[li].audio]))) amt = Math.min(1, P.amp * 5);
    return { idx, li, amt, text: li >= 0 ? sc.lines[li].text : '' };
  };

  function measure() {
    if (!G || !P.playing) { P.amp = 0; return; }
    G.analyser.getFloatTimeDomainData(G.buf);
    let s = 0; for (let i = 0; i < G.buf.length; i++) s += G.buf[i] * G.buf[i];
    const r = Math.sqrt(s / G.buf.length);
    P.amp = Math.max(r, P.amp * 0.75);
  }

  FM.startLoop = function (canvas) {
    FM.canvas = canvas;
    const c = canvas.getContext('2d');
    P.pvBase = performance.now() / 1000;
    let lastDraw = 0;
    function frame(nowMs) {
      requestAnimationFrame(frame);
      if (document.hidden) return;
      const minGap = P.recording ? 30 : P.playing ? 33 : 110; /* export/play ~30fps, বসে থাকলে ~9fps — ফোন হালকা থাকে */
      if (nowMs - lastDraw < minGap) return;
      lastDraw = nowMs;
      c.setTransform(FM.size.q, 0, 0, FM.size.q, 0, 0);
      if (!S.scenes.length) { c.fillStyle = '#1e1b4b'; c.fillRect(0, 0, FM.W, FM.Hh); return; }
      let idx, ts;
      if (P.playing) {
        P.t = P.from + (G.ctx.currentTime - P.t0);
        if (P.t >= FM.total()) { P.t = FM.total(); FM.stop(true); }
        const r = FM.sceneAt(Math.min(P.t, FM.total() - 0.001)); idx = r.i; ts = r.ts;
        if (S.cur !== idx) { S.cur = idx; if (FM.onSceneChange) FM.onSceneChange(); }
        measure();
      } else if (P.frozen) { const r = FM.sceneAt(P.t); idx = r.i; ts = r.ts; }
      else {
        idx = Math.min(S.cur, S.scenes.length - 1); const sc0 = S.scenes[idx];
        ts = P.dragging ? 0.3 : ((nowMs / 1000 - P.pvBase) % Math.max(0.5, FM.sceneDur(sc0)));
      }
      const sc = S.scenes[idx];
      const info = FM.speakInfo(sc, ts);
      FM.renderScene(c, sc, ts, { speak: info, sel: P.playing || P.recording ? null : S.sel });
      if (FM.onTick) FM.onTick(P);
    }
    requestAnimationFrame(frame);
  };

  /* ---------- export ---------- */
  FM.exportVideo = async function (onStatus) {
    if (P.recording) return;
    const g = graph();
    try { await g.ctx.resume(); } catch (e) { }
    for (let i = 0; i < 20 && g.ctx.state !== 'running'; i++) { await new Promise((r) => setTimeout(r, 100)); try { await g.ctx.resume(); } catch (e) { } }
    if (g.ctx.state !== 'running') throw new Error('Audio চালু হয়নি। Screen এ একবার ট্যাপ করে আবার ⬇ Video চাপো।');
    const types = ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    const mime = types.find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
    if (!window.MediaRecorder) throw new Error('এই browser এ video record সাপোর্ট নেই। Chrome ব্যবহার করো।');
    const stream = FM.canvas.captureStream(30);
    g.rec.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: Math.round(FM.size.w * FM.size.h * FM.size.q * FM.size.q * 3) } : {});
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const done = new Promise((res) => (rec.onstop = res));
    P.recording = true; g.spk.gain.value = 1;
    rec.start(500);
    const ended = new Promise((res) => (P.onEnd = res));
    let stuck = false;
    FM.play(0);
    const wd = setTimeout(() => { if (P.t < 0.15) { stuck = true; FM.stop(true); } }, 6000);
    const total = FM.total();
    const iv = setInterval(() => { if (onStatus) onStatus(Math.min(100, Math.round((P.t / total) * 100))); }, 300);
    await ended;
    clearTimeout(wd);
    if (stuck) { clearInterval(iv); try { rec.stop(); } catch (e) { } P.recording = false; g.spk.gain.value = 1; throw new Error('Video শুরু হয়নি (audio আটকে গেছে)। আবার ⬇ Video চাপো।'); }
    await new Promise((r) => setTimeout(r, 600));
    clearInterval(iv);
    rec.stop(); await done;
    P.recording = false; g.spk.gain.value = 1;
    const type = (rec.mimeType || mime || 'video/webm').split(';')[0];
    const ext = type.includes('mp4') ? 'mp4' : 'webm';
    const blob = new Blob(chunks, { type });
    return { blob, ext };
  };
})(window.FM);
