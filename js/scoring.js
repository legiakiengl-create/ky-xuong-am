// Nhận diện cao độ và chấm điểm. Không đụng tới giao diện hay micro.
(function (G) {
  const { T } = G;
  const CFG = { luyen: { ok: 40, near: 65, name: 'Luyện (≤ 40 cent)' }, thi: { ok: 30, near: 50, name: 'Thi (≤ 30 cent)' }, kho: { ok: 20, near: 40, name: 'Khắt khe (≤ 20 cent)' }, clarity: .86, rms: .006, onsetOk: 90, onsetNear: 170 };
  const med = a => { if (!a.length) return NaN; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  // McLeod Pitch Method. Trả về {f, c: độ rõ, rms}
  function pitch(buf, sr) {
    const N = buf.length, W = N >> 1; let e = 0; for (let i = 0; i < N; i++) e += buf[i] * buf[i];
    const rms = Math.sqrt(e / N); if (rms < .002) return { f: 0, c: 0, rms };
    const max = Math.min(W, Math.floor(sr / 65)), nsdf = new Float32Array(max);
    for (let t = 0; t < max; t++) { let ac = 0, m = 0; for (let i = 0; i < W; i++) { const a = buf[i], b = buf[i + t]; ac += a * b; m += a * a + b * b; } nsdf[t] = m ? 2 * ac / m : 0; }
    const peaks = []; let t = 1; while (t < max && nsdf[t] > 0) t++;
    while (t < max - 1) {
      while (t < max - 1 && nsdf[t] <= 0) t++;
      let b = -1; while (t < max - 1 && nsdf[t] > 0) { if (nsdf[t] > nsdf[t - 1] && nsdf[t] >= nsdf[t + 1] && (b < 0 || nsdf[t] > nsdf[b])) b = t; t++; }
      if (b > 0) peaks.push(b);
    }
    if (!peaks.length) return { f: 0, c: 0, rms };
    const top = Math.max(...peaks.map(p => nsdf[p])), p = peaks.find(x => nsdf[x] >= .92 * top);
    const a = nsdf[p - 1], b = nsdf[p], c = nsdf[p + 1], sh = (a - c) / (2 * (a - 2 * b + c) || 1);
    return { f: sr / (p + sh), c: Math.min(1, b), rms };
  }
  // frames: [{t giây, m midi thực hoặc null, r: rms}], notes: [{t0,t1,m}] giây (đã bù trễ)
  function sing(frames, notes, tol) {
    const C = CFG[tol] || CFG.luyen, V = frames.filter(f => f.m !== null);
    const off = []; for (const n of notes) for (const f of V) if (f.t >= n.t0 && f.t < n.t1) off.push(f.m - n.m);
    if (off.length < 6) return { ok: false, why: 'Không nghe được giọng hát.' };
    const oct = 12 * Math.round(med(off) / 12);
    let sung = null; const res = notes.map((n, i) => {
      const was = sung; sung = null;
      const len = n.t1 - n.t0, skip = Math.min(.09, len * .3), a = n.t0 + skip, b = n.t1 - Math.min(.05, len * .12);
      const F = V.filter(f => f.t >= a && f.t < b), all = frames.filter(f => f.t >= a && f.t < b), cover = all.length ? F.length / all.length : 0;
      const o = { i, m: n.m, cover, cents: null, onset: null, st: 'mat' };
      if (F.length < 2 || cover < .3) return o;
      const D = F.map(f => (f.m - oct - n.m) * 100), c = med(D); o.cents = c; sung = n.m + c / 100;
      // khởi âm: chỉ đo khi khác cao độ nốt trước (kể cả khi nốt trước hát nhầm thành nốt này), hoặc trước đó có khoảng lặng
      const pv = notes[i - 1];
      const from = pv ? Math.max(pv.t0 + (pv.t1 - pv.t0) * .5, n.t0 - .25) : n.t0 - .4, W = frames.filter(f => f.t >= from && f.t < n.t1);
      const real = n.m + Math.round(c / 100), same = pv && n.t0 - pv.t1 < .02 && (Math.abs(pv.m - n.m) < .5 || was !== null && Math.abs(was - sung) < .6);
      const near = f => f.m !== null && Math.abs(f.m - oct - n.m - c / 100) < .6; void real;
      if (!same) for (let k = 0; k + 2 < W.length; k++) if (near(W[k]) && near(W[k + 1]) && near(W[k + 2])) { o.onset = (W[k].t - n.t0) * 1000; break; }
      return o;
    });
    const got = res.filter(x => x.cents !== null); if (got.length < Math.max(2, notes.length * .25)) return { ok: false, why: 'Tín hiệu quá yếu hoặc nhiều tạp âm, không đủ tin cậy để chấm.' };
    // chuẩn tương đối: trừ độ lệch chung của giọng, chỉ lấy các nốt gần đúng
    const nearN = got.filter(x => Math.abs(x.cents) < 150), bias = nearN.length ? med(nearN.map(x => x.cents)) : 0;
    let drift = 0; if (nearN.length > 5) { const k = Math.floor(nearN.length / 3); drift = med(nearN.slice(-k).map(x => x.cents)) - med(nearN.slice(0, k).map(x => x.cents)); }
    for (const x of res) { if (x.cents === null) continue; x.rel = x.cents - bias; const grade = v => Math.abs(v) <= C.ok ? 'dung' : Math.abs(v) <= C.near ? 'lech' : 'sai'; x.st = grade(x.cents); x.stRel = grade(x.rel); }
    const P = k => 100 * res.reduce((s, x) => s + ({ dung: 1, lech: .6 }[x[k]] || 0), 0) / res.length;
    const on = res.filter(x => x.onset !== null), rs = x => Math.abs(x.onset) <= CFG.onsetOk ? 1 : Math.abs(x.onset) <= CFG.onsetNear ? .5 : 0;
    const flow = 100 * res.filter(x => x.st !== 'mat').length / res.length;
    return { ok: true, notes: res, pitch: P('st'), pitchRel: P('stRel'), rhythm: on.length >= 3 ? 100 * on.reduce((s, x) => s + rs(x), 0) / on.length : null, flow, bias, drift, oct };
  }
  // Ghi âm: căn chỉnh hai chuỗi nốt để thiếu một nốt không kéo sai cả bài
  function dictation(ans, got) {
    const A = ans.map((e, i) => ({ ...e, i })).filter(e => !e.x), B = got.map((e, i) => ({ ...e, i })).filter(e => !e.x), n = A.length, m = B.length;
    const cost = (a, b) => { if (!!a.r !== !!b.r) return 1.6; const d = a.d === b.d ? 0 : .5, w = Math.min(.3, Math.abs(a.t - b.t) / 80); return (a.r ? 0 : T.midi(a.n) === T.midi(b.n) ? 0 : Math.min(1, .5 + Math.abs(T.midi(a.n) - T.midi(b.n)) * .08)) + d + w; };
    const D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i ? (j ? 0 : i) : j));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j - 1] + cost(A[i - 1], B[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1);
    const pairs = []; let i = n, j = m;
    while (i || j) { if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - cost(A[i - 1], B[j - 1])) < 1e-9) pairs.push([--i, --j]); else if (i && Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-9) pairs.push([--i, null]); else pairs.push([null, --j]); }
    pairs.reverse(); let ps = 0, pt = 0, rs = 0, extra = 0; const am = {}, bm = {};
    for (const [x, y] of pairs) {
      if (x === null) { extra++; bm[B[y].i] = 'thua'; continue; }
      const a = A[x], ai = a.i; if (!a.r) pt++;
      if (y === null) { am[ai] = 'thieu'; continue; }
      const b = B[y], bi = b.i; if (!!a.r !== !!b.r) { am[ai] = bm[bi] = 'sai'; continue; }
      const dur = a.d === b.d && !!a.trip === !!b.trip; if (dur) rs++;
      if (a.r) { am[ai] = bm[bi] = dur ? 'dung' : 'tiettau'; continue; }
      const same = T.midi(a.n) === T.midi(b.n), sp = same && a.n.l === b.n.l; if (sp) ps++; else if (same) ps += .5;
      am[ai] = bm[bi] = sp ? (dur ? 'dung' : 'tiettau') : same ? 'chinhta' : 'caodo';
    }
    const den = 1 + extra * .5 / Math.max(1, n);
    return { pitch: pt ? 100 * ps / pt / den : 0, rhythm: n ? 100 * rs / n / den : 0, ans: am, got: bm, extra, missing: pairs.filter(p => p[1] === null).length };
  }
  // Gõ tiết tấu: ghép lần gõ gần nhất với từng nốt (ms)
  function taps(target, hits, offset = 0) {
    const H = hits.map(h => h - offset), used = new Set();
    const r = target.map((t, i) => { const gap = Math.min(i ? t - target[i - 1] : 400, i < target.length - 1 ? target[i + 1] - t : 400), lim = Math.min(200, gap / 2); let b = -1; H.forEach((h, k) => { if (!used.has(k) && Math.abs(h - t) <= lim && (b < 0 || Math.abs(h - t) < Math.abs(H[b] - t))) b = k; }); if (b < 0) return null; used.add(b); return H[b] - t; });
    const g = r.filter(x => x !== null), ok = x => x === null ? 0 : Math.abs(x) <= 50 ? 1 : Math.abs(x) <= 90 ? .6 : .2;
    const extra = H.length - used.size; return { dev: r, extra, more: H.filter((_, k) => !used.has(k)), bias: g.length ? med(g) : 0, score: Math.max(0, 100 * r.reduce((s, x) => s + ok(x), 0) / target.length - extra * 100 / target.length * .5) };
  }
  // Tách tiếng hát không theo nhịp thành các nốt ổn định
  function segments(frames) {
    const out = []; let cur = [], off = [], lastT = -9; const end = () => { if (cur.length > 2 && cur[cur.length - 1].t - cur[0].t >= .17) out.push({ m: med(cur.slice(Math.floor(cur.length * .25)).map(f => f.m)), t0: cur[0].t, t1: cur[cur.length - 1].t }); cur = []; off = []; };
    for (const f of frames) { if (f.m === null) { if (f.t - lastT > .12) end(); continue; } if (cur.length && f.t - lastT > .12) end(); lastT = f.t; if (!cur.length) { cur = [f]; continue; } const c = med(cur.slice(-12).map(x => x.m)); if (Math.abs(f.m - c) > .7) { off.push(f); if (off.length >= 4) { const o = off; end(); cur = o; } } else { off = []; cur.push(f); } }
    end(); return out;
  }
  // So các nốt hát lại với mẫu (chấp nhận hát khác quãng tám)
  function echo(segs, want, tol) {
    const C = CFG[tol] || CFG.luyen, n = want.length, m = segs.length; if (!m) return { ok: false, why: 'Không nghe được giọng hát.' };
    let best = null; const base = Math.round((med(segs.map(s => s.m)) - med(want)) / 12);
    for (const oc of [base - 1, base, base + 1]) {
      const c = (i, j) => Math.min(3, Math.abs(segs[j].m - 12 * oc - want[i])), D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i * 3 + j * .2));
      for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j - 1] + c(i - 1, j - 1), D[i - 1][j] + 3, D[i][j - 1] + .2);
      if (!best || D[n][m] < best.d) { const r = Array(n).fill(null); let i = n, j = m; while (i && j) { if (Math.abs(D[i][j] - D[i - 1][j - 1] - c(i - 1, j - 1)) < 1e-9) { r[--i] = 100 * (segs[--j].m - 12 * oc - want[i]); } else if (Math.abs(D[i][j] - D[i][j - 1] - .2) < 1e-9) j--; else i--; } best = { d: D[n][m], r }; }
    }
    const st = best.r.map(x => x === null ? 'mat' : Math.abs(x) <= C.ok ? 'dung' : Math.abs(x) <= C.near ? 'lech' : 'sai');
    return { ok: true, cents: best.r, st, score: 100 * st.reduce((s, x) => s + ({ dung: 1, lech: .6 }[x] || 0), 0) / n };
  }
  G.Score = { segments, echo, CFG, med, pitch, sing, dictation, taps };
})(typeof window !== 'undefined' ? window : globalThis);
