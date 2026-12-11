/* FM Cartoon Studio - কিছু না থাকলে Gemini image model দিয়ে নতুন asset বানানো */
(function (FM) {
  const S = FM.S;
  FM.customs = FM.customs || {};
  const IMG = {};

  const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('image load হয়নি')); i.src = src; });

  function keyOut(img, crop) {
    const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, cv.width, cv.height), p = d.data;
    let x0 = cv.width, y0 = cv.height, x1 = 0, y1 = 0;
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2], gd = g - Math.max(r, b);
      if (gd > 60 && g > 120) p[i + 3] = 0;
      else if (gd > 25 && g > 100) { p[i + 3] = Math.max(0, 255 - (gd - 25) * 7); p[i + 1] = Math.min(g, Math.max(r, b) + 10); }
      if (p[i + 3] > 40) { const k = i / 4, px = k % cv.width, py = (k / cv.width) | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; }
    }
    x.putImageData(d, 0, 0);
    if (!crop || x1 <= x0 || y1 <= y0) return cv;
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
    o.getContext('2d').drawImage(cv, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
    return o;
  }
  const shrink = (cv, max) => {
    const k = Math.min(1, max / Math.max(cv.width, cv.height)); if (k === 1) return cv;
    const o = document.createElement('canvas'); o.width = Math.round(cv.width * k); o.height = Math.round(cv.height * k); o.getContext('2d').drawImage(cv, 0, 0, o.width, o.height); return o;
  };

  const PROMPTS = {
    char: (d) => 'A single full-body 2D cartoon character, flat vector sticker style with thick dark outlines, friendly kid-safe look, standing front-facing in a neutral pose, whole body visible head to feet, centered. Character: ' + d + '. Plain solid pure green (#00FF00) background, no shadow, no text, no ground, nothing else in the image.',
    prop: (d) => 'A single 2D cartoon object, flat vector sticker style with thick dark outlines, centered, fully visible. Object: ' + d + '. Plain solid pure green (#00FF00) background, no shadow, no text, nothing else in the image.',
    bg: (d) => 'A wide 2D cartoon background scene, flat vector illustration, bright colors, no people, no text, empty foreground so characters can be placed on the ground. Scene: ' + d + '.',
  };
  FM.CUSTOM_TYPES = { char: 'ক্যারেক্টার', bg: 'ব্যাকগ্রাউন্ড', prop: 'প্রপ' };

  async function callImage(model, prompt, ratio) {
    for (const withAR of ratio ? [true, false] : [false]) {
      const gc = { responseModalities: ['TEXT', 'IMAGE'] };
      if (withAR) gc.imageConfig = { aspectRatio: ratio };
      const r = await FM.gfetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: gc }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 400 && withAR) continue;
      if (!r.ok) { const e = new Error((j.error && j.error.message) || 'HTTP ' + r.status); e.status = r.status; throw e; }
      const parts = (((j.candidates || [])[0] || {}).content || {}).parts || [];
      const im = parts.map((x) => x.inlineData || x.inline_data).find((x) => x && x.data);
      if (!im) { const e = new Error('image আসেনি'); e.status = 0; throw e; }
      return 'data:' + (im.mimeType || im.mime_type || 'image/png') + ';base64,' + im.data;
    }
  }

  FM.makeAsset = async function (o) {
    if (!FM.hasKey()) throw new Error('আগে Settings এ Gemini API key দাও।');
    const type = o.type, desc = (o.desc || o.name || '').trim();
    if (!PROMPTS[type] || !desc) throw new Error('বর্ণনা লাগবে');
    const id = 'cu_' + FM.hash(type + '|' + desc);
    if (FM.customs[id]) return FM.customs[id];
    const models = [...new Set([S.settings.imageModel, 'gemini-3.1-flash-image', 'gemini-3.1-flash-lite-image', 'gemini-3-pro-image'].filter(Boolean))];
    let url = null, last = '';
    for (const m of models) {
      if (o.onStatus) o.onStatus('বানাচ্ছি: ' + (o.name || desc) + ' (' + m + ')');
      try { url = await callImage(m, PROMPTS[type](desc), type === 'bg' ? '16:9' : '1:1'); break; } catch (e) { last = e.message; if (e.status && ![404, 429, 500, 503, 400].includes(e.status)) break; }
    }
    if (!url) throw new Error('Asset বানানো যায়নি: ' + last);
    const img = await loadImg(url);
    let cv;
    if (type === 'bg') { cv = document.createElement('canvas'); const k = Math.min(1, 1600 / img.naturalWidth); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); }
    else cv = shrink(keyOut(img, true), 768);
    const png = cv.toDataURL(type === 'bg' ? 'image/jpeg' : 'image/png', 0.9);
    const rec = { id, type, name: o.name || desc.slice(0, 24), desc, png };
    FM.customs[id] = Object.assign({}, rec, { img: cv });
    FM.idb.put('assets', id, rec);
    return FM.customs[id];
  };

  FM.loadCustoms = async function () {
    const all = await FM.idb.all('assets');
    for (const [id, rec] of all) {
      try { const im = await loadImg(rec.png); FM.customs[id] = Object.assign({}, rec, { img: im }); } catch (e) { }
    }
    return Object.keys(FM.customs).length;
  };
  FM.deleteAsset = (id) => { delete FM.customs[id]; return FM.idb.del('assets', id); };
  FM.customList = (type) => Object.values(FM.customs).filter((a) => !type || a.type === type);

  FM.drawCustomBG = (c, a) => {
    const im = a.img, s = Math.max(1280 / im.width, 720 / im.height), w = im.width * s, h = im.height * s;
    c.drawImage(im, (1280 - w) / 2, (720 - h) / 2, w, h);
  };
  FM.drawCustomProp = (c, a) => {
    const im = a.img, h = 150, w = im.width * h / im.height;
    c.drawImage(im, -w / 2, -h, w, h);
  };
})(window.FM);
