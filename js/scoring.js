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
  // ---------- Dò theo bài: tìm xem mỗi nốt thật ra được hát từ lúc nào tới lúc nào ----------
  // Micro trễ, vào nốt sớm muộn hay hát chậm dần đều không làm nốt này bị chấm nhầm sang nốt kia. Quy hoạch động trên từng đoạn, bước 20 ms.
  const H = .02, off1 = x => Math.min(1, Math.max(0, x - .35) / 1.65);
  function follow(frames, notes, oct) {
    const g0 = Math.min(-.4, frames[0].t), J = Math.ceil((frames[frames.length - 1].t - g0) / H) + 1, M = new Float32Array(J).fill(NaN); for (const f of frames) if (f.m !== null) M[Math.max(0, Math.min(J - 1, Math.round((f.t - g0) / H)))] = f.m - oct;
    const sum = {}, cum = p => sum[p] || (sum[p] = (() => { const c = new Float64Array(J + 1); for (let j = 0; j < J; j++) { const m = M[j]; c[j + 1] = c[j] + (p === 'r' ? (m === m ? .45 : 0) : m === m ? off1(Math.abs(m - p)) : .12); } return c; })()), ix = t => Math.round((t - g0) / H);
    // độ trễ chung: dời cả bài cho khớp nhất, chỉ xét phần đầu vì về sau có thể đã trôi nhịp
    let d0 = 0, best = 1e9; const N = notes.filter(n => n.t0 < notes[0].t0 + 10); for (let d = -.2; d <= .62; d += H) { let c = Math.abs(d) * 4, v = 0; for (const n of N) { const a = Math.max(0, Math.min(J, ix(n.t0 + d))), b = Math.max(a, Math.min(J, ix(n.t1 + d))), q = cum(n.m); c += q[b] - q[a]; v++; } if (c < best) { best = c; d0 = d; } }
    const it = []; notes.forEach((n, i) => { const e = i ? notes[i - 1].t1 : n.t0; if (n.t0 - e > .06) it.push({ p: 'r', d: n.t0 - e, t: e }); it.push({ i, p: n.m, d: n.t1 - n.t0, t: n.t0 }); });
    let D = new Float64Array(J + 1).fill(1e9); const T0 = notes[0].t0; for (let j = Math.max(0, ix(T0 + d0 - .3)); j <= Math.min(J, ix(T0 + d0 + .9)); j++) D[j] = Math.abs((j - ix(T0 + d0)) * H) * 3;
    const back = []; for (const x of it) {
      const C = cum(x.p), E = new Float64Array(J + 1).fill(1e9), bk = new Int32Array(J + 1).fill(-1), nom = Math.max(1, x.d / H), lo = Math.max(2, Math.round(nom * .3)), hi = Math.round(nom * 2.2 + .24 / H), lam = x.p === 'r' ? 4 : 9, pen = new Float64Array(hi + 1); for (let k = lo; k <= hi; k++) pen[k] = lam * Math.abs(Math.log(k / nom));
      const end = x.t + x.d + d0, B = Math.min(4, .5 + .14 * (end - T0)), e0 = Math.max(0, ix(end - B)), e1 = Math.min(J, ix(end + B)); for (let s = 0; s <= J; s++) { const v = D[s]; if (v > 1e8) continue; for (let k = Math.max(lo, e0 - s); k <= hi && s + k <= e1; k++) { const y = v + C[s + k] - C[s] + pen[k]; if (y < E[s + k]) { E[s + k] = y; bk[s + k] = s; } } } back.push(bk); D = E;
    }
    let e = 0; for (let j = 0; j <= J; j++) if (D[j] < D[e]) e = j; if (D[e] > 1e8) return null; const cost = D[e], seg = Array(notes.length); for (let k = it.length - 1; k >= 0; k--) { const s = back[k][e]; if (it[k].i !== undefined) seg[it[k].i] = { a: g0 + (s - .5) * H, b: g0 + (e - .5) * H }; e = s; } return { seg, lag: d0, cost };
  }
  // frames: [{t giây, m midi thực hoặc null}], notes: [{t0,t1,m}] giây (đã bù trễ)
  function sing(frames, notes, tol) {
    const C = CFG[tol] || CFG.luyen, V = frames.filter(f => f.m !== null), len = notes[notes.length - 1].t1 - notes[0].t0;
    if (V.length < 6 || V[V.length - 1].t - V[0].t < Math.min(1, len * .15)) return { ok: false, why: 'Không nghe được giọng hát.' };
    const off = []; for (const n of notes) for (const f of V) if (f.t >= n.t0 && f.t < n.t1 + .2) off.push(f.m - n.m); const oct = 12 * Math.round(med(off.length > 5 ? off : V.map(f => f.m - notes[0].m)) / 12);
    const T9 = notes[notes.length - 1].t1 + 1; for (let t = frames[frames.length - 1].t + H; t < T9; t += H) frames = frames.concat({ t, m: null }); // dừng sớm thì phần sau coi như im lặng
    let al = follow(frames, notes, oct), key = 0; if (!al) return { ok: false, why: 'Tiếng thu được quá ngắn so với bài.' };
    // cả bài lệch hẳn sang giọng khác (lấy giọng chưa đúng): tìm xem đang hát cao hay thấp hơn mấy nửa cung
    if (al.cost > V.length * .5 * .3) { let b = al; for (let k = -6; k <= 6; k++) if (k) { const x = follow(frames, notes, oct + k); if (x && x.cost < b.cost) { b = x; if (x.cost < al.cost * .5) key = k; } } if (key) al = b; }
    // nhịp chung của người hát chỗ đó, cộng thêm một chút sớm muộn riêng của từng nốt; lệch quá mức ấy thì không dời theo nữa, để nốt hát sai không mượn được nốt bên cạnh
    const dv = al.seg.map((s, i) => s.a - notes[i].t0), tr = dv.map((_, i) => med(dv.slice(Math.max(0, i - 4), i + 5))), lim = (x, d) => Math.max(-d, Math.min(d, x)), tol1 = i => Math.min(.14, .4 * Math.min(notes[i].t1 - notes[i].t0, i ? notes[i - 1].t1 - notes[i - 1].t0 : 9)), at = i => notes[i].t0 + tr[i] + lim(dv[i] - tr[i], tol1(i));
    const res = notes.map((n, i) => {
      const nx = notes[i + 1], a = at(i), b = nx && nx.t0 - n.t1 < .06 ? at(i + 1) : n.t1 + tr[i] + lim(al.seg[i].b - n.t1 - tr[i], .14), L = b - a, F = V.filter(f => f.t >= a + Math.min(.08, L * .25) && f.t < b - Math.min(.05, L * .12)), all = frames.filter(f => f.t >= a && f.t < b), cover = all.length ? all.filter(f => f.m !== null).length / all.length : 0, o = { i, m: n.m, a, b, cover, cents: null, onset: null, st: 'mat' };
      if (F.length < 2 || cover < .15) return o; let c = 100 * (med(F.map(f => f.m)) - oct - n.m); const w = 1200 * Math.round(c / 1200); if (w && Math.abs(c - w) < 150) { c -= w; o.oct = w / 1200; } o.cents = c; return o;
    });
    const got = res.filter(x => x.cents !== null); if (got.length < Math.max(2, notes.length * .25)) return { ok: false, why: 'Tín hiệu quá yếu hoặc nhiều tạp âm, không đủ tin cậy để chấm.' };
    // lúc vào nốt: chỉ đo khi nghe được ranh giới, tức là đổi cao độ hoặc trước đó có khoảng ngắt
    res.forEach((o, i) => {
      if (o.cents === null) return; const goal = o.m + oct + (o.oct || 0) * 12 + o.cents / 100, pv = res[i - 1], W = frames.filter(f => f.t >= o.a - .12 && f.t < o.a + Math.min(.3, (o.b - o.a) * .6)), near = f => f && f.m !== null && Math.abs(f.m - goal) < .6; let k = -1; for (let j = 0; j + 2 < W.length; j++) if (near(W[j]) && near(W[j + 1]) && near(W[j + 2])) { k = j; break; } if (k < 0) return;
      let g = k; while (g > 0 && W[g - 1].m === null) g--; const gap = W[k].t - W[g].t; if (k === 0 && pv && pv.cents !== null) return; if (gap < .03 && pv && pv.cents !== null && Math.abs(pv.m + pv.cents / 100 - o.m - o.cents / 100) < .5) return; o.onset = 1000 * (W[k].t - Math.min(gap, .12) / 2 - notes[i].t0);
    });
    // tách phần trễ chung và phần nhịp trôi dần ra khỏi lỗi vào nốt
    const on = res.filter(x => x.onset !== null); on.forEach((x, i) => { x.dev = x.onset - med(on.slice(Math.max(0, i - 3), i + 4).map(y => y.onset)); }); const lag = on.length > 3 ? med(on.slice(0, Math.max(4, on.length >> 1)).map(x => x.onset)) : al.lag * 1000;
    let slope = 0; if (on.length > 5) { const S = []; for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) { const d = notes[on[j].i].t0 - notes[on[i].i].t0; if (d > len * .3) S.push((on[j].onset - on[i].onset) / 1000 / d); } slope = S.length ? med(S) : 0; }
    // chuẩn tương đối: trừ độ lệch chung của giọng, chỉ lấy các nốt gần đúng
    const nearN = got.filter(x => Math.abs(x.cents - 100 * key) < 150), bias = nearN.length ? med(nearN.map(x => x.cents)) : 0;
    let drift = 0; if (nearN.length > 5) { const k = Math.floor(nearN.length / 3); drift = med(nearN.slice(-k).map(x => x.cents)) - med(nearN.slice(0, k).map(x => x.cents)); }
    for (const x of res) { if (x.cents === null) continue; x.rel = x.cents - bias; const grade = v => Math.abs(v) <= C.ok ? 'dung' : Math.abs(v) <= C.near ? 'lech' : 'sai'; x.st = grade(x.cents); x.stRel = grade(x.rel); }
    const P = k => 100 * res.reduce((s, x) => s + ({ dung: 1, lech: .6 }[x[k]] || 0), 0) / res.length, rs = x => Math.abs(x.dev) <= CFG.onsetOk ? 1 : Math.abs(x.dev) <= CFG.onsetNear ? .5 : 0;
    return { ok: true, notes: res, pitch: P('st'), pitchRel: P('stRel'), rhythm: on.length >= 3 ? Math.max(0, 100 * on.reduce((s, x) => s + rs(x), 0) / on.length - Math.min(25, Math.max(0, Math.abs(slope) - .04) * 250)) : null, flow: 100 * res.filter(x => x.st !== 'mat').length / res.length, bias, drift, oct, key, lag, slope, spread: on.length > 3 ? med(on.map(x => Math.abs(x.dev))) : null };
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
  // lần gõ cách nốt thứ i bao xa (ms) thì vẫn tính là gõ nốt đó: không quá nửa đường tới nốt bên cạnh
  const near = (target, i) => Math.min(200, Math.min(i ? target[i] - target[i - 1] : 400, i < target.length - 1 ? target[i + 1] - target[i] : 400) / 2);
  // Gõ tiết tấu: ghép lần gõ gần nhất với từng nốt (ms)
  function taps(target, hits, offset = 0) {
    const H = hits.map(h => h - offset), used = new Set();
    const r = target.map((t, i) => { const lim = near(target, i); let b = -1; H.forEach((h, k) => { if (!used.has(k) && Math.abs(h - t) <= lim && (b < 0 || Math.abs(h - t) < Math.abs(H[b] - t))) b = k; }); if (b < 0) return null; used.add(b); return H[b] - t; });
    const g = r.filter(x => x !== null), ok = x => x === null ? 0 : Math.abs(x) <= 50 ? 1 : Math.abs(x) <= 90 ? .6 : .2;
    const extra = H.length - used.size; return { dev: r, extra, more: H.filter((_, k) => !used.has(k)), bias: g.length ? med(g) : 0, score: Math.max(0, 100 * r.reduce((s, x) => s + ok(x), 0) / target.length - extra * 100 / target.length) }; // gõ thừa một cái trừ bằng bỏ sót một nốt
  }
  // Tách tiếng hát không theo nhịp thành các nốt ổn định. Nốt lặp lại cùng cao độ được tách ở chỗ tiếng hạ xuống giữa hai âm tiết.
  function segments(frames) {
    const out = []; let cur = [], off = [], lastT = -9, top = -99, dip = null; const end = () => { if (cur.length > 2 && cur[cur.length - 1].t - cur[0].t >= .13) out.push({ m: med(cur.slice(Math.floor(cur.length * .25)).map(f => f.m)), t0: cur[0].t, t1: cur[cur.length - 1].t }); cur = []; off = []; top = -99; dip = null; };
    for (const f of frames) {
      if (f.m === null) { if (f.t - lastT > .1) end(); continue; } const hole = f.t - lastT; if (cur.length && hole > .1) end(); lastT = f.t; if (!cur.length) { cur = [f]; top = f.db === undefined ? -99 : f.db; continue; }
      const c = med(cur.slice(-12).map(x => x.m)); if (Math.abs(f.m - c) > .7) { off.push(f); if (off.length > 2 && off[off.length - 1].t - off[0].t >= .045) { const o = off; end(); cur = o; } continue; } off = [];
      if (f.db !== undefined && cur[cur.length - 1].t - cur[0].t > .12) { if (f.db < top - 7 && (!dip || f.db < dip.db)) dip = { db: f.db, n: cur.length, t: f.t }; else if (dip && f.db > dip.db + 5 && f.t - dip.t < .16) { const r = cur.slice(dip.n); cur = cur.slice(0, dip.n); end(); cur = r; top = f.db; } else if (dip && f.t - dip.t >= .16) { dip = null; top = f.db; } }
      top = Math.max(top - .05, f.db === undefined ? -99 : f.db); cur.push(f);
    }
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
  G.Score = { segments, echo, CFG, med, pitch, sing, dictation, taps, near };
})(typeof window !== 'undefined' ? window : globalThis);
