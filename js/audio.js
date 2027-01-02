// Âm thanh: đàn piano và bộ gõ thu âm thật, micro. Mọi thời điểm theo đồng hồ AudioContext.
(function (G) {
  const { T, Score } = G; let ctx, out, dan, go, nen, wave, live = []; const vol = { go: 1, nen: 1, dan: 1 }, DR = .36; // dan: đàn piano, nen: máy đếm nhịp, go: bộ gõ
  function on() {
    if (!ctx) {
      sess('playback'); ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      const c = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = .74; out.connect(c); c.connect(ctx.destination); dan = ctx.createGain(); dan.connect(out);
      // tiếng gõ đi thẳng ra loa, không nén và không thêm vang để giữ độ gọn
      const ws = ctx.createWaveShaper(), cv = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1, a = Math.abs(x); cv[i] = Math.sign(x) * (a < .7 ? a : .7 + .28 * Math.tanh((a - .7) / .28)); } ws.curve = cv; ws.connect(ctx.destination); // chỉ bo tròn đỉnh khi vặn to quá
      go = ctx.createGain(); nen = ctx.createGain(); go.connect(ws); nen.connect(ws); setVol({});
      const h = [0, 1, .55, .32, .2, .11, .08, .04, .03]; wave = ctx.createPeriodicWave(new Float32Array(h.length), Float32Array.from(h));
    }
    if (ctx.state !== 'running') ctx.resume(); return ctx;
  }
  function setVol(v) { Object.assign(vol, v); if (go) { go.gain.value = DR * vol.go; nen.gain.value = DR * vol.nen; dan.gain.value = vol.dan; } }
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
      s.buffer = k.b; s.playbackRate.value = Math.pow(2, (m - k.m) / 12); g.gain.setValueAtTime(v * 2.3, at); g.gain.setTargetAtTime(0, e, .055); s.connect(g); g.connect(dan); s.start(at, k.o); return keep(s, e + .4);
    }
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.setPeriodicWave(wave); o.frequency.value = T.freq(m);
    f.type = 'lowpass'; f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(1500, t + .7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.setTargetAtTime(v * .45, t + .01, .22); g.gain.setTargetAtTime(v * .2, t + .5, 1.2);
    const e = t + Math.max(.09, d - .03); g.gain.setTargetAtTime(0, e, .04); o.connect(f); f.connect(g); g.connect(dan); o.start(t); keep(o, e + .35);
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
  // name: một tiếng, hoặc nhiều tiếng chồng nhau [[tên, độ to], …]
  function hit(name, t = 0, v = 1) {
    if (Array.isArray(name)) return name.forEach(([n, a]) => hit(n, t, v * a));
    on(); if (!ready() || !G.SAMPLES.data[name]) return; const N = G.SAMPLES.data[name].length, i = turn[name] = ((turn[name] || 0) + 1) % N, s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf(name, i); g.gain.value = v; s.connect(g); g.connect(go); s.onended = () => { live = live.filter(x => x !== s); }; live.push(s); s.start(Math.max(t, ctx.currentTime));
  }
  // gõ cả câu; các nốt nối trường độ chỉ gõ một lần
  function beat(ev, t0, bpm, name, meter, v = 1) { const M = T.METERS[meter].bar, s = spt(bpm); T.sound(ev).forEach(e => hit(name, t0 + e.t * s, v * (e.t % M === 0 ? 1 : .88))); }
  // độ trễ loa do trình duyệt báo, tính bằng mili giây
  const lag = () => ctx ? Math.round(1000 * Math.min(.4, ctx.outputLatency || ctx.baseLatency || 0)) : 0;
  // thời điểm thật của một lần chạm, lấy theo dấu thời gian của sự kiện
  const when = e => now() - Math.max(0, Math.min(.12, (performance.now() - (e && e.timeStamp || performance.now())) / 1000));
  function stop() { live.forEach(n => { try { n.onended = null; n.stop(0); n.disconnect(); } catch (e) { } }); live = []; }
  const spt = bpm => 60 / bpm / 12;
  function events(ev, t0, bpm, from = 0, to = 1e9, v, tr = 0) { const s = spt(bpm); T.sound(ev).forEach(e => { if (e.t >= from && e.t < to) note(T.midi(e.n) + tr, t0 + (e.t - from) * s, e.d * s, v); }); }
  // ---------- Máy đếm nhịp: mỗi phách đúng một tiếng "tích" ngắn, mảnh, cao, khác hẳn mọi tiếng trống nên không lẫn với nốt đang gõ ----------
  // phách của từng loại nhịp: nhịp có số 8 ở dưới đếm theo móc đơn, 2/2 đếm theo nốt trắng, còn lại đếm theo nốt đen
  const phach = meter => T.METERS[meter].sub || (meter === '2/2' ? 24 : 12), nhom = meter => /^(6|9|12)\/8$/.test(meter) ? 18 : meter === '6/4' ? 36 : meter === '4/4' ? 24 : 0;
  // đếm vào: ít nhất ba tiếng và gần hai giây để kịp bắt tốc độ
  const vao = (meter, bpm) => { const M = T.METERS[meter].bar, n = M / phach(meter); let k = 1; while (k * n < 3 || k * M * spt(bpm) < 1.9) k++; return k; };
  const TICH = [[[2400, .5, .0062], [3950, .45, .0045], [6200, .28, .003]], [[3200, .62, .013], [4800, .42, .0085], [7900, .22, .0045]]], tich = [];
  function tiengMay(k) { if (tich[k]) return tich[k]; const sr = 48000, n = sr * (k ? .09 : .05), b = new AudioBuffer({ numberOfChannels: 1, length: n, sampleRate: sr }), d = b.getChannelData(0), r = T.rng(7); let top = 0; for (let i = 0; i < n; i++) { const t = i / sr; let x = .22 * (2 * r() - 1) * Math.exp(-t / .0012); TICH[k].forEach(([f, a, e]) => { x += a * Math.exp(-t / e) * Math.sin(2 * Math.PI * f * t); }); d[i] = x * Math.min(1, t / .0003); top = Math.max(top, Math.abs(d[i])); } for (let i = 0; i < n; i++) d[i] /= top; return tich[k] = b; }
  // k: 2 đầu ô nhịp, 1 đầu nhóm, 0 phách thường
  function tick(t, k = 0, v = 1) { on(); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = tiengMay(k === 2 ? 1 : 0); g.gain.value = v * [.82, 1.05, .95][k]; s.connect(g); g.connect(nen); s.onended = () => { live = live.filter(x => x !== s); }; live.push(s); s.start(Math.max(t, ctx.currentTime)); }
  function metro(meter, t0, bpm, bars, v = 1) { const M = T.METERS[meter].bar, u = phach(meter), g = nhom(meter), s = spt(bpm); for (let t = 0; t < bars * M; t += u) { const p = t % M; tick(t0 + t * s, !p ? 2 : g && p % g === 0 ? 1 : 0, v); } }
  // hợp âm chủ (thứ hòa thanh dùng bậc V trưởng) để xác lập giọng
  function cadence(p, t0, full) {
    const t = T.tonic(p.sig, p.mode); let r = T.midi({ ...t, o: 4 }); if (r > 67) r -= 12; if (p.clef === 'fa') r -= 12;
    const I = p.mode === 'maj' ? [0, 4, 7] : [0, 3, 7], IV = p.mode === 'maj' ? [0, 5, 9] : [0, 5, 8], V = [-1, 2, 7], seq = full ? [I, IV, V, I] : [I];
    seq.forEach((c, i) => { c.forEach(x => note(r + x, t0 + i * .6, i === seq.length - 1 ? 1.1 : .58, .16)); note(r - 12, t0 + i * .6, .6, .1); }); return seq.length * .6 + .6;
  }
  // ---------- Micro ----------
  // iPhone: báo cho máy biết lúc nào đang thu, lúc nào chỉ phát. Nhờ vậy nghe lại ra loa ngoài đủ to, và gạt im lặng vẫn có tiếng.
  const sess = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) { } };
  // Luồng riêng gom tiếng micro thành từng mẩu 1024 mẫu kèm số thứ tự, máy yếu hay đang vẽ hình cũng không rơi mẫu nào.
  const WORK = "registerProcessor('thu',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0;this.f=0}process(I){const c=I[0]&&I[0][0],m=c?c.length:128;if(!this.n)this.f=currentFrame;for(let i=0;i<m;i++){this.b[this.n++]=c?c[i]:0;if(this.n===1024){this.port.postMessage({b:this.b,f:this.f},[this.b.buffer]);this.b=new Float32Array(1024);this.n=0;this.f=currentFrame+i+1}}return true}})"; let mod = null;
  async function tap(src, got) {
    const mute = ctx.createGain(); mute.gain.value = 0; mute.connect(ctx.destination);
    if (ctx.audioWorklet && window.AudioWorkletNode) try {
      if (!mod) { const u = URL.createObjectURL(new Blob([WORK], { type: 'text/javascript' })); mod = ctx.audioWorklet.addModule(u); } await mod; const n = new AudioWorkletNode(ctx, 'thu', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1], channelCount: 1, channelCountMode: 'explicit' }); n.port.onmessage = e => got(e.data.b, e.data.f / ctx.sampleRate); src.connect(n); n.connect(mute); return () => { n.port.onmessage = null; src.disconnect(); n.disconnect(); mute.disconnect(); };
    } catch (e) { mod = null; }
    const p = ctx.createScriptProcessor(1024, 1, 1); let t = null; p.onaudioprocess = e => { const c = ctx.currentTime - 1024 / ctx.sampleRate; if (t === null || Math.abs(c - t) > .06) t = c; got(new Float32Array(e.inputBuffer.getChannelData(0)), t); t += 1024 / ctx.sampleRate; }; src.connect(p); p.connect(mute); return () => { p.onaudioprocess = null; src.disconnect(); p.disconnect(); mute.disconnect(); };
  }
  let stream = null, mic = null, opening = null, ear = null, last = [], tape = null, raw = null;
  function got(b, t) { // mỗi mẩu tiếng: cất vào băng nếu đang thu, rồi đưa cho bộ dò cao độ
    if (tape && t + b.length / ctx.sampleRate > tape.t) { if (!tape.b.length) tape.t0 = t; tape.b.push(b); } if (raw) raw(b, t); if (!ear) return; const e = ear; if (e.level) { let pk = 0, q = 0; for (let i = 0; i < b.length; i += 2) { const a = Math.abs(b[i]); q += a * a; if (a > pk) pk = a; } e.level(10 * Math.log10(2 * q / b.length + 1e-10), pk, t); } if (t + b.length / ctx.sampleRate < e.from) return; if (!e.tr) e.tr = Voice.tracker(ctx.sampleRate, t); for (const f of e.tr.feed(b)) { if (e !== ear) return; e.cb(f); }
  }
  function openMic() { on(); return mic ? Promise.resolve(mic) : opening = opening || (async () => {
    const md = navigator.mediaDevices; if (!md || !md.getUserMedia) throw Object.assign(new Error('no'), { name: 'NotFoundError' }); sess('play-and-record');
    // Khử vọng và lọc ồn của máy được làm cho giọng nói, chúng bóp méo tiếng hát nên phải tắt. Riêng tự tăng độ nhạy thì bật.
    const A = { echoCancellation: false, noiseSuppression: false, autoGainControl: true }, id = Au.device; let st; try { st = await md.getUserMedia({ audio: id ? { ...A, deviceId: { ideal: id } } : A }); } catch (e) { if (/Allowed|Security|NotFound/.test(e.name)) { sess('playback'); throw e; } st = await md.getUserMedia({ audio: true }); }
    if (ctx.state !== 'running') try { await ctx.resume(); } catch (e) { } const tr = st.getAudioTracks()[0], label = tr && tr.label || '', src = ctx.createMediaStreamSource(st); stream = st; const off = await tap(src, got); if (stream !== st) { off(); st.getTracks().forEach(t => t.stop()); throw Object.assign(new Error('off'), { name: 'AbortError' }); }
    return mic = { off, label, bt: /bluetooth|airpods|buds|hands-?free|\bhfp\b|headset|tai nghe không dây/i.test(label) };
  })().finally(() => { opening = null; }); }
  function closeMic() { hush(); tape = raw = null; if (mic) mic.off(); if (stream) { stream.getTracks().forEach(t => t.stop()); sess('playback'); } stream = null; mic = null; }
  // cb({t, m, c, db}): 100 khung mỗi giây, t là đúng lúc tiếng tới micro. from: bỏ qua phần đàn lấy giọng và đếm nhịp; level(db, đỉnh, t): mức tiếng thô
  function listen(cb, o = {}) { ear = { cb, tr: null, from: o.from || 0, level: o.level }; last = []; }
  function hush() { if (ear && ear.tr) last = ear.tr; ear = null; }
  // toàn bộ đường giọng của lượt vừa rồi, đã nối liền và bỏ nhiễu, dùng để chấm
  const heard = () => { const t = ear && ear.tr || last; return t && t.finish ? t.finish() : []; };
  function record() { tape = { t: now(), t0: 0, b: [] }; }
  // dừng thu và trả về bản nghe lại đã làm to
  async function endRecord() { const k = tape; tape = null; if (!k || !k.b.length) return null; const cut = Math.max(0, Math.round((k.t - k.t0) * ctx.sampleRate)), n = k.b.reduce((a, b) => a + b.length, 0) - cut; if (n < ctx.sampleRate * .2) return null; const x = new Float32Array(n); let o = -cut; for (const b of k.b) { if (o >= 0) x.set(b, o); else if (o + b.length > 0) x.set(b.subarray(-o), 0); o += b.length; } const V = new Set(heard().filter(f => f.m !== null).map(f => Math.round((f.t - k.t) * 50))), q = Voice.loud(x, ctx.sampleRate, V.size > 15 ? t => V.has(Math.round(t * 50)) : null); return Object.assign(new Blob([Voice.wav(q.y, ctx.sampleRate)], { type: 'audio/wav' }), { gain: q.gain, level: q.level }); }
  // danh sách micro, chỉ có tên sau khi đã được cho phép
  const devices = async () => { try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.deviceId); } catch (e) { return []; } };
  // đo độ trễ khứ hồi: loa phát tiếng gõ, micro nghe lại
  async function calibrate() {
    await openMic(); stop(); const t0 = now() + .5, K = 8, gap = .5, hits = [], P = []; for (let i = 0; i < K; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 1500; g.gain.setValueAtTime(.7, t0 + i * gap); g.gain.exponentialRampToValueAtTime(.001, t0 + i * gap + .03); o.connect(g); g.connect(out); o.start(t0 + i * gap); keep(o, t0 + i * gap + .05); }
    raw = (b, t) => { for (let i = 0; i < b.length; i += 64) { let m = 0; for (let j = i; j < i + 64; j++) m = Math.max(m, Math.abs(b[j] - (j ? b[j - 1] : b[j]))); P.push([t + i / ctx.sampleRate, m]); } }; await new Promise(r => setTimeout(r, (K * gap + 1) * 1000)); closeMic();
    const floor = Score.med(P.map(x => x[1])), max = Math.max(...P.map(x => x[1]));
    for (let i = 0; i < K; i++) { const w = P.filter(x => x[0] > t0 + i * gap && x[0] < t0 + i * gap + .45), top = Math.max(...w.map(x => x[1])); if (top > Math.max(.2 * max, floor * 5)) hits.push((w.find(x => x[1] > top * .4)[0] - t0 - i * gap) * 1000); }
    if (hits.length < 5) return null; const m = Score.med(hits); return hits.filter(h => Math.abs(h - m) < 25).length >= 5 ? Math.round(m) : null;
  }
  const Au = G.Au = { on, now, note, hit, beat, tick, phach, vao, warm, ready, setVol, lag, when, stop, spt, events, metro, cadence, openMic, closeMic, listen, hush, heard, record, endRecord, calibrate, devices, device: '', get mic() { return mic; }, get dang() { return live.length > 0; } };
})(window);
