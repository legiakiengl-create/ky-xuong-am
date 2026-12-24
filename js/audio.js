// Âm thanh: đàn piano và bộ gõ thu âm thật, micro. Mọi thời điểm theo đồng hồ AudioContext.
(function (G) {
  const { T, Score } = G; let ctx, out, go, nen, wave, live = [], stream, an, rec, chunks = [], loop = 0, mic = null; const vol = { go: 1, nen: 1 }, DR = .36;
  function on() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      const c = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = .74; out.connect(c); c.connect(ctx.destination);
      // tiếng gõ đi thẳng ra loa, không nén và không thêm vang để giữ độ gọn
      const ws = ctx.createWaveShaper(), cv = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1, a = Math.abs(x); cv[i] = Math.sign(x) * (a < .7 ? a : .7 + .28 * Math.tanh((a - .7) / .28)); } ws.curve = cv; ws.connect(ctx.destination); // chỉ bo tròn đỉnh khi vặn to quá
      go = ctx.createGain(); nen = ctx.createGain(); go.connect(ws); nen.connect(ws); setVol({});
      const h = [0, 1, .55, .32, .2, .11, .08, .04, .03]; wave = ctx.createPeriodicWave(new Float32Array(h.length), Float32Array.from(h));
    }
    if (ctx.state !== 'running') ctx.resume(); return ctx;
  }
  function setVol(v) { Object.assign(vol, v); if (go) { go.gain.value = DR * vol.go; nen.gain.value = DR * vol.nen; } }
  const now = () => on().currentTime;
  function keep(n, end) { live.push(n); n.onended = () => { live = live.filter(x => x !== n); }; n.stop(end); }
  const bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return a; };
  // ---------- Đàn piano: 13 nốt thật, nốt ở giữa đổi tốc độ phát từ nốt gần nhất. Chưa tải xong thì dùng tiếng tổng hợp ----------
  const keys = []; let loading = false;
  async function loadPiano() {
    if (!G.PIANO || loading) return; loading = true; const C = window.OfflineAudioContext || window.webkitOfflineAudioContext, oc = new C(1, 1, 44100), K = [];
    for (const m in G.PIANO) try { const b = await new Promise((r, j) => { const p = oc.decodeAudioData(bytes(G.PIANO[m]).buffer, r, j); if (p && p.catch) p.catch(() => { }); }), d = b.getChannelData(0); let pk = 0, i = 0; for (let k = 0; k < d.length; k++) pk = Math.max(pk, Math.abs(d[k])); while (Math.abs(d[i]) < pk * .02) i++; K.push({ m: +m, b, o: Math.max(0, i / b.sampleRate - .0015) }); } catch (e) { }
    if (K.length > 9) keys.push(...K.sort((a, b) => a.m - b.m)); G.PIANO = null;
  }
  G.onPiano = loadPiano; loadPiano();
  function note(m, t, d, v = .28) {
    on(); if (keys.length) {
      const k = keys.reduce((a, b) => Math.abs(b.m - m) < Math.abs(a.m - m) ? b : a), s = ctx.createBufferSource(), g = ctx.createGain(), at = Math.max(t, ctx.currentTime), e = at + Math.max(.13, d - .02);
      s.buffer = k.b; s.playbackRate.value = Math.pow(2, (m - k.m) / 12); g.gain.setValueAtTime(v * 2.3, at); g.gain.setTargetAtTime(0, e, .055); s.connect(g); g.connect(out); s.start(at, k.o); return keep(s, e + .4);
    }
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.setPeriodicWave(wave); o.frequency.value = T.freq(m);
    f.type = 'lowpass'; f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(1500, t + .7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.setTargetAtTime(v * .45, t + .01, .22); g.gain.setTargetAtTime(v * .2, t + .5, 1.2);
    const e = t + Math.max(.09, d - .03); g.gain.setTargetAtTime(0, e, .04); o.connect(f); f.connect(g); g.connect(out); o.start(t); keep(o, e + .35);
  }
  // ---------- Bộ gõ: mỗi tiếng có ba, bốn lần gõ thật đánh luân phiên ----------
  const bank = {}, turn = {}, ready = () => !!G.SAMPLES;
  function buf(name, i) {
    const k = name + i; if (bank[k]) return bank[k]; const D = G.SAMPLES, a = bytes(D.data[name][i]), n = a.length >> 1, b = new AudioBuffer({ numberOfChannels: 1, length: n, sampleRate: D.rate }), d = b.getChannelData(0), g = D.gain[name] / 32768;
    for (let j = 0; j < n; j++) d[j] = ((a[2 * j] | a[2 * j + 1] << 8) << 16 >> 16) * g; return bank[k] = b;
  }
  // mở sẵn các tiếng sắp dùng để lần gõ đầu tiên không bị trễ
  let want = []; function warm(names) { want = names; if (!ready()) return; const L = names.flatMap(n => (G.SAMPLES.data[n] || []).map((_, i) => [n, i])).filter(([n, i]) => !bank[n + i]); (function f() { const x = L.shift(); if (!x) return; try { buf(...x); } catch (e) { return; } setTimeout(f, 0); })(); }
  G.onSamples = () => warm(want);
  function hit(name, t = 0, v = 1, pan = 0, back) {
    on(); if (!ready() || !G.SAMPLES.data[name]) return; const N = G.SAMPLES.data[name].length, i = turn[name] = ((turn[name] || 0) + 1) % N, s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf(name, i); g.gain.value = v; s.connect(g);
    let n = g; if (pan && ctx.createStereoPanner) { n = ctx.createStereoPanner(); n.pan.value = pan; g.connect(n); } n.connect(back ? nen : go); s.onended = () => { live = live.filter(x => x !== s); }; live.push(s); s.start(Math.max(t, ctx.currentTime));
  }
  // gõ cả câu; các nốt nối trường độ chỉ gõ một lần
  function beat(ev, t0, bpm, name, meter, v = 1, pan = 0, from = 0, to = 1e9) { const M = T.METERS[meter].bar, s = spt(bpm); T.sound(ev).forEach(e => { if (e.t >= from && e.t < to) hit(name, t0 + (e.t - from) * s, v * (e.t % M === 0 ? 1 : .84), pan); }); }
  // độ trễ loa do trình duyệt báo, tính bằng mili giây
  const lag = () => ctx ? Math.round(1000 * Math.min(.4, ctx.outputLatency || ctx.baseLatency || 0)) : 0;
  // thời điểm thật của một lần chạm, lấy theo dấu thời gian của sự kiện
  const when = e => now() - Math.max(0, Math.min(.12, (performance.now() - (e && e.timeStamp || performance.now())) / 1000));
  function stop() { live.forEach(n => { try { n.onended = null; n.stop(0); n.disconnect(); } catch (e) { } }); live = []; }
  const spt = bpm => 60 / bpm / 12;
  function events(ev, t0, bpm, from = 0, to = 1e9, v, tr = 0) { const s = spt(bpm); T.sound(ev).forEach(e => { if (e.t >= from && e.t < to) note(T.midi(e.n) + tr, t0 + (e.t - from) * s, e.d * s, v); }); }
  const mid = meter => meter === '4/4' ? 24 : meter === '6/8' ? 18 : -1;
  // đếm phách: phách mạnh có tiếng gỗ, các phách còn lại là hi-hat khép nhẹ
  function metro(meter, t0, bpm, bars, v = 1, snd = 'vanh') { const M = T.METERS[meter], u = M.sub || M.beat, s = spt(bpm), md = mid(meter); for (let t = 0; t < bars * M.bar; t += u) { const p = t % M.bar, w = t0 + t * s; if (!p) hit(snd, w, v * .8, 0, 1); else if (p === md) hit(snd, w, v * .42, 0, 1); hit('hat', w, v * (!p ? .3 : M.sub && p % 18 ? .28 : .5), 0, 1); } }
  // nhịp nền: hi-hat khép nhẹ từng phách, trống lớn chạm khẽ ở phách mạnh; lite: chỉ hi-hat, dùng cho bài hai tay
  function bed(meter, t0, bpm, bars, v = 1, lite) { const M = T.METERS[meter], u = M.sub || M.beat, s = spt(bpm), md = mid(meter); for (let t = 0; t < bars * M.bar; t += u) { const p = t % M.bar, w = t0 + t * s; hit('hat', w, v * (!p ? .55 : M.sub && p % 18 ? .22 : .38), 0, 1); if (lite) continue; if (!p) hit('kick', w, v, 0, 1); else if (p === md) hit('kick', w, v * .55, 0, 1); } }
  // hợp âm chủ (thứ hòa thanh dùng bậc V trưởng) để xác lập giọng
  function cadence(p, t0, full) {
    const t = T.tonic(p.sig, p.mode); let r = T.midi({ ...t, o: 4 }); if (r > 67) r -= 12; if (p.clef === 'fa') r -= 12;
    const I = p.mode === 'maj' ? [0, 4, 7] : [0, 3, 7], IV = p.mode === 'maj' ? [0, 5, 9] : [0, 5, 8], V = [-1, 2, 7], seq = full ? [I, IV, V, I] : [I];
    seq.forEach((c, i) => { c.forEach(x => note(r + x, t0 + i * .6, i === seq.length - 1 ? 1.1 : .58, .16)); note(r - 12, t0 + i * .6, .6, .1); }); return seq.length * .6 + .6;
  }
  async function openMic() {
    on(); if (mic) return mic;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error('no'), { name: 'NotFoundError' });
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const s = ctx.createMediaStreamSource(stream); an = ctx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = 0; s.connect(an); mic = { an }; return mic;
  }
  function closeMic() { cancelAnimationFrame(loop); if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; mic = null; }
  // cb({t, m, r, c}); t đã lùi về giữa cửa sổ phân tích
  function listen(cb, raw) {
    const buf = new Float32Array(2048), C = Score.CFG, last = [];
    cancelAnimationFrame(loop);
    (function f() { if (!mic) return; an.getFloatTimeDomainData(buf); const t = ctx.currentTime; if (raw) raw(buf, t); else { const p = Score.pitch(buf, ctx.sampleRate); let m = p.c >= C.clarity && p.rms >= C.rms && p.f > 65 && p.f < 1300 ? T.toMidi(p.f) : null; last.push(m); if (last.length > 3) last.shift(); if (m !== null && last.length === 3 && last.every(x => x !== null)) m = Score.med(last); cb({ t: t - 1024 / ctx.sampleRate, m, r: p.rms, c: p.c }); } loop = requestAnimationFrame(f); })();
  }
  const hush = () => cancelAnimationFrame(loop);
  function record() { chunks = []; rec = null; try { rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && chunks.push(e.data); rec.start(); } catch (e) { rec = null; } }
  const endRecord = () => new Promise(r => { if (!rec || rec.state === 'inactive') return r(null); rec.onstop = () => r(chunks.length ? new Blob(chunks, { type: rec.mimeType }) : null); rec.stop(); });
  // đo độ trễ khứ hồi: loa phát tiếng gõ, micro nghe lại
  async function calibrate() {
    await openMic(); stop(); const t0 = now() + .5, K = 8, gap = .5, hits = []; for (let i = 0; i < K; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 1500; g.gain.setValueAtTime(.7, t0 + i * gap); g.gain.exponentialRampToValueAtTime(.001, t0 + i * gap + .03); o.connect(g); g.connect(out); o.start(t0 + i * gap); keep(o, t0 + i * gap + .05); }
    const pk = []; listen(null, (b, t) => { let m = 0, k = 0; for (let i = 0; i < b.length; i++) { const x = Math.abs(b[i]); if (x > m) { m = x; k = i; } } let j = 0; while (Math.abs(b[j]) < m * .5) j++; pk.push([t - (b.length - j) / ctx.sampleRate, m]); });
    await new Promise(r => setTimeout(r, (K * gap + 1) * 1000)); hush(); closeMic();
    const floor = Score.med(pk.map(x => x[1])), max = Math.max(...pk.map(x => x[1]));
    for (let i = 0; i < K; i++) { const w = pk.filter(x => x[0] > t0 + i * gap && x[0] < t0 + i * gap + .42 && x[1] > Math.max(.3 * max, floor * 2)); if (w.length) hits.push((Math.min(...w.map(x => x[0])) - t0 - i * gap) * 1000); }
    if (hits.length < 5) return null; const m = Score.med(hits); return hits.filter(h => Math.abs(h - m) < 25).length >= 5 ? Math.round(m) : null;
  }
  G.Au = { on, now, note, hit, beat, bed, warm, ready, setVol, lag, when, stop, spt, events, metro, cadence, openMic, closeMic, listen, hush, record, endRecord, calibrate, get mic() { return mic; } };
})(window);
