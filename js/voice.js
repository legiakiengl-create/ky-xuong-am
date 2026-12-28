// Nhận giọng hát từ tiếng micro thô: lọc ù và nhiễu, dò cao độ 100 lần mỗi giây, nối thành một đường giọng liền, và làm to bản thu để nghe lại.
// Không đụng tới giao diện hay micro, chạy được cả trong Node để kiểm thử. Mọi ngưỡng đều so với chính giọng đang hát, nên hát to hay nhỏ đều nghe được.
(function (G) {
  const HOP = .01, LO = 70, HI = 1150, K = 5;
  // ---------- Dò cao độ theo dòng chảy: đưa từng mẩu tiếng vào, nhận ra từng khung ----------
  // khung: {t giây, m nốt midi hoặc null, c độ rõ 0..1, db mức tiếng}
  function tracker(sr, t0 = 0) {
    const D = Math.max(1, Math.round(sr / 16000)), fs = sr / D, W = Math.round(fs * .032), L1 = Math.ceil(fs / LO), L0 = Math.max(3, Math.floor(fs / HI)), N = W + L1 + 2, hop = fs * HOP;
    // lọc thông cao 70 Hz hai tầng (bỏ ù nền, tiếng chạm tay), rồi lọc thông thấp 3 kHz trước khi giảm số mẫu
    const w0 = 2 * Math.PI * 70 / sr, al = Math.sin(w0) / 1.4142, a0 = 1 + al, cs = Math.cos(w0), B = (1 + cs) / 2 / a0, A1 = -2 * cs / a0, A2 = (1 - al) / a0, z = [0, 0, 0, 0];
    const M = D > 1 ? 16 * D + 1 : 1, fir = new Float32Array(M); let q = 0; for (let i = 0; i < M; i++) { const x = i - (M - 1) / 2, f = 3000 / sr; fir[i] = M === 1 ? 1 : (x ? Math.sin(2 * Math.PI * f * x) / (Math.PI * x) : 2 * f) * (.5 - .5 * Math.cos(2 * Math.PI * (i + .5) / M)); q += fir[i]; } for (let i = 0; i < M; i++) fir[i] /= q;
    const line = new Float32Array(M * 2); let lp = 0, ph = 0, n = 0; // dây trễ của bộ lọc
    let buf = new Float32Array(1 << 15), len = 0, base = 0, next = N; // tiếng đã lọc, đang chờ phân tích
    const F = [], C = [], nf = new Float32Array(L1 + 2), E = new Float64Array(N + 1); let pk = -120, pm = null, pt = -9;
    function look(s) { // s: đầu cửa sổ trong buf; tâm cửa sổ không đổi theo chu kỳ nên thời điểm không bị lệch
      let e = 0; for (let i = 0; i < N; i++) { const v = buf[s + i]; E[i] = e; e += v * v; } E[N] = e; const db = 10 * Math.log10(e / N + 1e-13), P = []; if (db < -88) return { db, P };
      for (let t = L0 - 1; t <= L1; t++) { const o = s + ((L1 - t) >> 1), j = o - s; let ac = 0; for (let i = 0; i < W; i++) ac += buf[o + i] * buf[o + i + t]; const m = E[j + W] - E[j] + E[j + t + W] - E[j + t]; nf[t] = m > 0 ? 2 * ac / m : 0; }
      for (let t = L0; t < L1; t++) { const a = nf[t - 1], b = nf[t], c = nf[t + 1]; if (b < .3 || b <= a || b < c) continue; const d = a - 2 * b + c, h = d ? (a - c) / (2 * d) : 0; P.push({ l: t + h, c: Math.min(1, b - .25 * (a - c) * h) }); }
      if (!P.length) return { db, P }; const top = Math.max(...P.map(p => p.c)), pen = Math.min(.1, .012 + .27 * (1 - top)); let R = P.filter(p => p.c > .55 * top).sort((a, b) => b.c - a.c + pen * Math.log2(a.l / b.l)).slice(0, K);
      // Bội số của chu kỳ cũng khớp gần bằng, nên ưu tiên chu kỳ ngắn: càng ồn càng ưu tiên. Tiếng sạch thì chỉ nhích nhẹ, kẻo nhầm sang bồi âm to (giọng nam hát Rê, Mi hay có bồi âm 3 trội hẳn).
      R.forEach(p => { let l = p.l; for (let k = 2; k <= 4 && p.l * k < L1 - 1; k++) { const y = P.find(x => Math.abs(x.l - l * k) < Math.max(1.2, l * .06)); if (!y || y.c < .85 * p.c) break; l = y.l / k; } p.m = 69 + 12 * Math.log2(fs / l / 440); }); // đo thêm qua nhiều chu kỳ cho chính xác
      return { db, P: R.sort((a, b) => a.l - b.l), top: Math.max(...R.map(p => p.c)), pen };
    }
    function live(t, x) { // chọn ngay để vẽ lúc đang hát
      let m = null, c = 0; if (x.P.length) { const near = pm !== null && t - pt < .12 && x.P.find(p => Math.abs(p.m - pm) < 1 && p.c > .82 * x.top), p = near || x.P.reduce((a, b) => b.c - x.pen * Math.log2(b.l / x.P[0].l) > a.c - x.pen * Math.log2(a.l / x.P[0].l) ? b : a); c = p.c; if (c > .55 && x.db > Math.max(-82, pk - 30)) { m = p.m; pm = m; pt = t; } } if (m !== null && c > .8) pk = Math.max(pk - .03, x.db); return { t, m, c, db: x.db };
    }
    return {
      frames: F, feed(chunk) {
        const out = [];
        for (let i = 0; i < chunk.length; i++) {
          let x = chunk[i]; if (x !== x) x = 0; let y = B * x + z[0]; z[0] = -2 * B * x - A1 * y + z[1]; z[1] = B * x - A2 * y; x = y; y = B * x + z[2]; z[2] = -2 * B * x - A1 * y + z[3]; z[3] = B * x - A2 * y; n++;
          if (M > 1) { line[lp] = line[lp + M] = y; lp = (lp + 1) % M; if (++ph < D) continue; ph = 0; y = 0; for (let k = 0; k < M; k++) y += fir[k] * line[lp + k]; }
          if (len === buf.length) { const keep = Math.floor(next - N) - base, b = keep > buf.length / 2 ? buf : new Float32Array(buf.length * 2); b.set(buf.subarray(keep, len)); buf = b; len -= keep; base += keep; } buf[len++] = y;
          while (base + len >= next) { const s = Math.floor(next) - N, f = look(s - base), t = t0 + ((s + N / 2) * D - (M - 1) / 2) / sr, v = live(t, f); C.push(f); F.push(v); out.push(v); next += hop; }
        } return out;
      }, finish: () => smooth(F, C)
    };
  }
  // ---------- Nối đường giọng (Viterbi): mỗi khung chọn một ứng viên hoặc im lặng sao cho cả đường liền nhất, tránh nhảy nhầm quãng tám ----------
  function smooth(F, C) {
    const n = F.length; if (!n) return []; const lv = F.filter(f => f.c > .8).map(f => f.db).sort((a, b) => a - b), pk = lv.length ? lv[Math.floor(lv.length * .9)] : -60, back = []; let prev = [{ v: 0, m: null }];
    for (let i = 0; i < n; i++) {
      const x = C[i], cur = [{ m: null, e: .4 - Math.min(.25, Math.max(0, pk - 26 - x.db) * .03) }], l0 = x.P.length ? x.P[0].l : 1; x.P.forEach(p => cur.push({ m: p.m, c: p.c, e: 1 - p.c + x.pen * Math.log2(p.l / l0) + (x.db < pk - 34 ? .5 : 0) }));
      const bk = cur.map(s => { let b = 1e9, w = 0; prev.forEach((r, k) => { const tr = s.m === null || r.m === null ? (s.m === r.m ? 0 : .13) : Math.min(.7, .055 * Math.abs(s.m - r.m)), v = r.v + tr; if (v < b) { b = v; w = k; } }); s.v = b + s.e; return w; }); back.push(bk); C[i].S = cur; prev = cur;
    }
    let k = 0; prev.forEach((s, i) => { if (s.v < prev[k].v) k = i; }); const out = Array(n); for (let i = n - 1; i >= 0; i--) { const s = C[i].S[k]; out[i] = { t: F[i].t, m: s.m, c: s.c || 0, db: F[i].db, r: Math.pow(10, F[i].db / 20) }; k = back[i][k]; }
    for (let i = 0; i < n;) { if (out[i].m === null) { i++; continue; } let j = i; while (j < n && out[j].m !== null) j++; if (j - i < 4) for (let x = i; x < j; x++) out[x].m = null; i = j; } // mẩu ngắn hơn 40 ms là tiếng động, không phải giọng
    const med = i => { const w = []; for (let j = i - 1; j <= i + 1; j++) if (out[j] && out[j].m !== null) w.push(out[j].m); w.sort((a, b) => a - b); return w[w.length >> 1]; }; const mm = out.map((f, i) => f.m === null ? null : med(i)); out.forEach((f, i) => { f.m = mm[i]; }); return out;
  }
  // ---------- Bản thu để nghe lại: bỏ ù, hạ tiếng nền lúc nghỉ, đưa giọng lên mức to chuẩn, chặn đỉnh cho khỏi rè ----------
  // Micro để thô thường chỉ khoảng -45 dB, phát thẳng ra thì gần như không nghe thấy.
  // sung: hàm cho biết lúc t giây có đang hát không (lấy từ bộ dò cao độ), để tiếng gõ nhịp lọt vào micro không bị tưởng là giọng
  function loud(x, sr, sung, goal = -15) {
    const n = x.length, y = new Float32Array(n), w0 = 2 * Math.PI * 85 / sr, al = Math.sin(w0) / 1.4142, a0 = 1 + al, cs = Math.cos(w0), b = (1 + cs) / 2 / a0, a1 = -2 * cs / a0, a2 = (1 - al) / a0; let z1 = 0, z2 = 0; for (let i = 0; i < n; i++) { const v = x[i], o = b * v + z1; z1 = -2 * b * v - a1 * o + z2; z2 = b * v - a2 * o; y[i] = o; }
    const Hs = Math.round(sr * .02), N = Math.max(1, Math.ceil(n / Hs)), db = new Float32Array(N); for (let k = 0; k < N; k++) { let e = 0; const s = k * Hs, t = Math.min(n, s + Hs); for (let i = s; i < t; i++) e += y[i] * y[i]; db[k] = 10 * Math.log10(e / Math.max(1, t - s) + 1e-12); }
    const so = [...db].sort((p, q) => p - q), floor = so[Math.floor(N * .08)], mean = f => { let s = 0, c = 0; for (const d of db) if (d > f) { s += Math.pow(10, d / 10); c++; } return c ? 10 * Math.log10(s / c) : -120; }, mask = sung ? db.map((_, k) => sung((k + .5) * .02) ? 1 : 0) : null; let lv = mean(mean(-90) - 10), e1 = 0, c1 = 0; // độ to chỉ tính lúc có giọng
    if (mask) { for (let k = 0; k < N; k++) if (mask[k]) { e1 += Math.min(Math.pow(10, db[k] / 10), 1); c1++; } if (c1 > 15) { const v = [...db].filter((_, k) => mask[k]).sort((p, q) => p - q), m = v[v.length >> 1]; e1 = c1 = 0; for (const d of v) if (d > m - 12 && d < m + 9) { e1 += Math.pow(10, d / 10); c1++; } lv = 10 * Math.log10(e1 / c1 + 1e-12); } }
    const g0 = lv < -92 ? 0 : Math.max(-12, Math.min(52, goal - lv)), cut = Math.max(lv - 24, floor < lv - 9 ? floor + 5 : -200); let ride = 0, gate = 0, duck = 0; const G1 = new Float32Array(N + 1);
    for (let k = 0; k < N; k++) { const on = db[k] > cut, r = on ? Math.max(-5, Math.min(7, (lv - db[k]) * .5)) : ride; ride += (r - ride) * .06; const q = on ? 0 : -Math.min(14, 4 + (cut - db[k]) * 2.2); gate += (q - gate) * (q > gate ? .6 : .12); const o = -Math.max(0, db[k] - lv - 7); duck = o < duck ? o : duck + (o - duck) * .35; G1[k] = Math.pow(10, (g0 + ride + gate + duck) / 20); if (k && duck < -3 && G1[k] < G1[k - 1]) G1[k - 1] = G1[k]; } G1[N] = G1[N - 1];
    for (let i = 0; i < n; i++) { const p = i / Hs, k = Math.floor(p), g = G1[k] + (G1[Math.min(N, k + 1)] - G1[k]) * (p - k), v = y[i] * g, a = Math.abs(v); y[i] = a < .6 ? v : Math.sign(v) * (.6 + .37 * Math.tanh((a - .6) / .37)); }
    return { y, gain: g0, level: lv, floor };
  }
  function wav(y, sr) { const n = y.length, b = new ArrayBuffer(44 + 2 * n), v = new DataView(b), s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); }; s(0, 'RIFF'); v.setUint32(4, 36 + 2 * n, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, 2 * n, true); const a = new Int16Array(b, 44); for (let i = 0; i < n; i++) a[i] = Math.max(-1, Math.min(1, y[i])) * 32767; return b; }
  G.Voice = { tracker, smooth, loud, wav, HOP };
})(typeof window !== 'undefined' ? window : globalThis);
