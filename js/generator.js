// Sinh bài có cấu trúc câu, hòa âm ngầm và câu kết. Sinh rồi kiểm tra, không đạt thì sinh lại.
(function (G) {
  const { T } = G;
  // âm hình tiết tấu: số âm = dấu lặng
  const CELL = { q: [12], h: [24], ee: [6, 6], 'q.e': [18, 6], 'e.s': [9, 3], ess: [6, 3, 3], sse: [3, 3, 6], ssss: [3, 3, 3, 3], ses: [3, 6, 3], eqe: [6, 12, 6], 'eq.': [6, 18], trip: [4, 4, 4], qr: [-12], er: [6, -6], re: [-6, 6] };
  const WEIGHT = { q: 5, h: 2, ee: 5, 'q.e': 3, 'e.s': 2, ess: 2, sse: 2, ssss: 2, ses: 1, eqe: 1.5, 'eq.': 1, trip: 1.5, qr: .5, er: .7, re: 1 };
  const COMP = [[[18], 2], [[12, 6], 5], [[6, 6, 6], 5], [[9, 3, 6], 2], [[6, 6, 3, 3], 1.5], [[12, 3, 3], 1.5]];
  const sum = a => a.reduce((s, x) => s + Math.abs(x), 0);
  const pickW = (r, arr) => { let t = arr.reduce((s, x) => s + x[1], 0) * r(); for (const x of arr) if ((t -= x[1]) <= 0) return x[0]; return arr[arr.length - 1][0]; };

  function barRhythm(r, meter, cells, first) {
    const M = T.METERS[meter], out = [];
    if (M.sub) { for (let i = 0; i < M.beats; i++) out.push(...pickW(r, cells.includes('ssss') ? COMP : COMP.slice(0, 3))); return out; }
    let pos = 0;
    while (pos < M.bar) {
      const left = M.bar - pos, two = left >= 24 && (!/^(4\/4|2\/2)$/.test(meter) || pos % 24 === 0);
      const opt = cells.filter(c => { const s = sum(CELL[c]); return s <= left && (s < 24 || two) && !(first && pos === 0 && CELL[c][0] < 0); }).map(c => [c, WEIGHT[c]]);
      const c = CELL[pickW(r, opt)]; out.push(...c); pos += sum(c);
    }
    return out;
  }
  const FINAL = { '2/4': [[24], [12, -12]], '3/4': [[36], [24, -12]], '4/4': [[48], [24, 12, -12], [36, -12]], '3/8': [[18]], '6/8': [[36], [18, 12, -6]], '2/2': [[48], [24, 12, -12], [36, -12]], '9/8': [[36, -18], [18, 18, -18]], '12/8': [[36, -36], [36, 18, -18]], '6/4': [[36, -36], [36, 24, -12]] };
  const HALF = { '2/4': [[24], [12, 12]], '3/4': [[36], [24, 12]], '4/4': [[24, 24], [36, 12]], '3/8': [[18]], '6/8': [[36], [18, 18]], '2/2': [[24, 24], [36, 12]], '9/8': [[36, 18], [18, 36]], '12/8': [[36, 36], [36, 18, 18]], '6/4': [[36, 36], [36, 24, 12]] };

  // hòa âm từng ô nhịp: bậc của hợp âm (0 = I); 'D' = át của át, 'S6' = át của vi/VI
  function harmony(r, bars, maj, chrom) {
    const P = (maj ? [[0, 3, 4, 0], [0, 5, 3, 4], [0, 0, 3, 4], [0, 4, 0, 4], [0, 5, 1, 4]] : [[0, 3, 4, 0], [0, 5, 3, 4], [0, 0, 3, 4], [0, 4, 0, 4], [0, 3, 0, 4]]);
    const E = [[0, 3, 4, 0], [5, 3, 4, 0], [3, 0, 4, 0], [0, maj ? 1 : 3, 4, 0]];
    const n = Math.max(1, bars / 4), h = [];
    for (let i = 0; i < n; i++) {
      let p = (i === n - 1 ? E : P)[Math.floor(r() * (i === n - 1 ? E : P).length)].slice();
      if (chrom && maj && i < n - 1 && (chrom > 1 || r() < .7)) p = [0, 3, 'D', 4];
      if (chrom > 1 && maj && i === n - 1 && r() < .5) p = [4, 3, 4, 0];
      h.push(...p);
    }
    return h;
  }
  const tones = c => c === 'D' ? [1, 3, 5] : [c, (c + 2) % 7, (c + 4) % 7];

  function attempt(r, L, o) {
    const [sig, mode] = o.key, meter = o.meter, M = T.METERS[meter], bars = o.bars, maj = mode === 'maj';
    const cells = L.cells.split(' '), H = harmony(r, bars, maj, maj ? L.chrom : 0);
    const A = barRhythm(r, meter, cells, true), B = barRhythm(r, meter, cells), C = barRhythm(r, meter, cells), Dd = barRhythm(r, meter, cells);
    const rh = [];
    for (let b = 0; b < bars; b++) {
      const k = b % 4, ph = Math.floor(b / 4);
      if (b === bars - 1) rh.push(FINAL[meter][Math.floor(r() * FINAL[meter].length)]);
      else if (k === 3) rh.push(HALF[meter][Math.floor(r() * HALF[meter].length)]);
      else rh.push(k === 0 ? A : k === 1 ? (ph % 2 ? Dd : B) : ph % 2 ? C : A === B ? C : (r() < .5 ? A : C));
    }
    const ton = T.tonic(sig, mode).l, base = o.base + ton - (o.base % 7 + 7) % 7 + ((ton < 5 || !maj && ton === 5) ? 0 : 0);
    let lo = base + L.span[0], hi = base + L.span[1];
    while (hi > o.top) { lo -= 1; hi -= 1; } while (lo < o.bottom) { lo += 1; }
    const deg = d => ((d - ton) % 7 + 7) % 7;
    const ev = []; let prev = null, prevBar = 0, run = 1, lastLeap = 0, dir = r() < .6 ? 1 : -1;
    const total = rh.reduce((s, x) => s + x.length, 0); let idx = 0;
    for (let b = 0; b < bars; b++) {
      let pos = 0; const ch = tones(H[b]);
      rh[b].forEach((dur, i) => {
        idx++;
        const t = b * M.bar + pos, strong = pos % M.beat === 0;
        pos += Math.abs(dur);
        if (dur < 0) { ev.push({ r: true, d: -dur, t }); return; }
        const last = b === bars - 1, cand = [];
        for (let d = lo; d <= hi; d++) {
          const g = deg(d); let w = 1;
          if (last && g !== 0) continue;
          if (prev === null) { if (![0, 2, 4].includes(g)) continue; w = d > lo + 5 ? .3 : 1; }
          else {
            const mv = d - prev, am = Math.abs(mv);
            if (am > L.leap) continue;
            const pg = deg(prev), ht = !maj && L.minor === 'ht', rz = (x, gg, bar) => { const n = T.fromDia(x, sig); if ((ht && gg === 6) || (maj && H[bar] === 'D' && gg === 3)) n.a++; return n; };
            if (ht && pg === 6 && mv !== 1 && mv !== 0) continue;
            if (ht && pg === 5 && mv === 1) continue;
            const pr = rz(prev, pg, prevBar), iv = T.interval(pr, rz(d, g, b)).q;
            if (/tăng|giảm|khác/.test(iv)) continue;
            if (maj && pr.a > T.sigAcc(sig, pr.l) && !(mv === 1 || mv === 0 || (H[prevBar] === 'D' && am <= 2 && pos < M.bar))) continue;
            if (!mv && run >= 3) continue;
            w = [.45, 6, 1.8, .8, .6, .3, .12, .25][am];
            if (lastLeap && Math.sign(mv) === Math.sign(lastLeap) && am > 1) w *= .05;
            if (Math.abs(lastLeap) >= 3) w *= Math.sign(mv) === -Math.sign(lastLeap) && am <= 2 ? 3 : .3;
            if (Math.sign(mv) === dir) w *= 1.5;
            if (strong || Math.abs(dur) >= 12) w *= ch.includes(g) ? 4 : .12;
            if (am > 1 && !ch.includes(g)) w *= .1;
          }
          const arc = Math.sin(Math.PI * Math.min(1, idx / total * 1.15)), aim = lo + 1 + (hi - lo - 1) * (.25 + .65 * arc);
          w *= Math.exp(-Math.pow((d - aim) / (hi - lo), 2) * 1.6);
          cand.push([d, w]);
        }
        if (!cand.length) { ev.bad = true; ev.push({ r: true, d: dur, t }); return; }
        const d = pickW(r, cand);
        if (prev !== null) { const mv = d - prev; lastLeap = Math.abs(mv) > 1 ? mv : 0; if (mv) dir = Math.sign(mv); run = mv ? 1 : run + 1; }
        prev = d; prevBar = b; ev.push({ D: d, d: dur, t, b, trip: dur === 4 });
      });
    }
    if (ev.bad) return null;
    // dấu hóa: biến âm và các dạng thứ
    const notes = ev.filter(e => !e.r);
    notes.forEach((e, i) => {
      const n = T.fromDia(e.D, sig), g = deg(e.D), nx = notes[i + 1], pv = notes[i - 1];
      if (!maj && L.minor && L.minor !== 'tn') {
        const up = nx && nx.D > e.D;
        if (g === 6 && ((L.minor === 'ht') || up || (nx && nx.D === e.D) || H[e.b] === 4)) n.a++;
        if (g === 5 && L.minor === 'gd' && nx && deg(nx.D) === 6 && nx.D === e.D + 1) n.a++;
      }
      if (maj && H[e.b] === 'D' && g === 3) n.a++;
      e.n = n;
    });
    if (!maj && L.minor === 'gd') notes.forEach((e, i) => { // 7 nâng chỉ khi về chủ âm
      const nx = notes[i + 1], g = deg(e.D); if (g === 6 && !(nx && [0, 6].includes(deg(nx.D)) && nx.D >= e.D)) e.n = T.fromDia(e.D, sig);
      if (g === 5) { const ok = nx && nx.D === e.D + 1 && nx.n.a > T.sigAcc(sig, nx.n.l); if (!ok) e.n = T.fromDia(e.D, sig); }
    });
    return { sig, mode, meter, bars, ev: ev.map(e => e.r ? { r: true, d: e.d, t: e.t } : { n: e.n, d: e.d, t: e.t, ...(e.trip ? { trip: true } : {}) }), H };
  }

  function check(p, L) {
    const M = T.METERS[p.meter], ns = p.ev.filter(e => !e.r), err = [];
    if (p.ev.reduce((s, e) => s + e.d, 0) !== p.bars * M.bar) err.push('phách');
    let same = 1;
    for (let i = 1; i < ns.length; i++) {
      const a = ns[i - 1].n, b = ns[i].n, iv = T.interval(a, b), st = Math.abs(T.dia(a) - T.dia(b));
      if (/tăng|giảm|khác/.test(iv.q)) err.push('quãng ' + iv.name);
      if (st > L.leap) err.push('nhảy xa');
      same = T.midi(a) === T.midi(b) ? same + 1 : 1; if (same > 3) err.push('lặp');
      if (a.a > T.sigAcc(p.sig, a.l)) { const d = T.dia(b) - T.dia(a); if (!(d === 1 || d === 0 || (d === -1 && b.a > T.sigAcc(p.sig, b.l) && false) || (p.H[Math.floor(ns[i].t / M.bar)] === 'D' && Math.abs(d) <= 2))) err.push('âm dẫn'); }
    }
    const l = ns[ns.length - 1].n, t = T.tonic(p.sig, p.mode); if (l.l !== t.l || l.a !== t.a) err.push('kết');
    const m = ns.map(e => T.midi(e.n)); if (Math.max(...m) - Math.min(...m) < 7) err.push('hẹp');
    const pen = ns[ns.length - 2]; if (pen && Math.abs(T.dia(pen.n) - T.dia(l)) > 4) err.push('kết xa');
    return err;
  }
  // bậc khó 1..10
  function difficulty(p) {
    const ns = p.ev.filter(e => !e.r); let s = 0;
    for (let i = 1; i < ns.length; i++) { const st = Math.abs(T.dia(ns[i].n) - T.dia(ns[i - 1].n)); s += st > 1 ? .3 * st : 0; if (ns[i].n.a !== T.sigAcc(p.sig, ns[i].n.l)) s += 1.5; if (ns[i].d < 6) s += .5; if (ns[i].t % 12 && ns[i].d >= 12) s += 1; if (ns[i].trip) s += .4; }
    return Math.min(10, Math.max(1, Math.round((s / ns.length) * 5 + Math.abs(p.sig) * .8 + (p.mode === 'min' ? .7 : 0) + 1)));
  }
  const RANGE = { sol: { base: 28, bottom: 26, top: 38 }, fa: { base: 21, bottom: 15, top: 27 } };
  function make(level, seed, opt = {}) {
    const L = typeof level === 'number' ? G.LEVELS[level - 1] : level, clef = opt.clef || 'sol';
    for (let k = 0; k < 4000; k++) {
      const r = T.rng(seed * 7919 + k * 104729);
      const R0 = T.rng(seed); // giọng và nhịp cố định theo seed
      const key = opt.key || L.keys[Math.floor(R0() * L.keys.length)], meter = opt.meter || L.meters[Math.floor(R0() * L.meters.length)];
      const p = attempt(r, L, { key, meter, bars: opt.bars || 8, ...RANGE[clef] });
      if (p && !check(p, L).length) { return Object.assign(p, { clef, level: L.id, seed, bpm: L.bpm, diff: difficulty(p) }); }
    }
    throw new Error('Không sinh được bài: cấp ' + L.id + ' seed ' + seed);
  }
  // Đọc gam, đọc quãng: viết như Giáo trình Xướng âm (mục 3. Các cách đọc gam)
  const PATTERNS = { gam: 'Đọc gam', m2: 'Mô típ 2 nốt', m3: 'Mô típ 3 nốt', m4: 'Mô típ 4 nốt', q3: 'Quãng 3', q4: 'Quãng 4', rai: 'Gam rải' };
  function scale(kind, sig, mode, minor, clef = 'sol') {
    const t = T.tonic(sig, mode); let b = (clef === 'sol' ? 28 : 21) + t.l; if (t.l >= 4) b -= 7;
    const N = (i, up) => { const n = T.fromDia(b + i, sig), g = (i % 7 + 7) % 7; if (mode === 'min' && minor && minor !== 'tn') { if (g === 6 && (minor === 'ht' || up)) n.a++; if (g === 5 && minor === 'gd' && up) n.a++; } return n; };
    const ev = []; let tt = 0; const put = (i, d, up, x) => { ev.push({ n: N(i, up), d, t: tt, ...x }); tt += d; }, rest = d => { ev.push({ r: true, d, t: tt }); tt += d; };
    const meter = kind === 'gam' ? '4/4' : kind === 'm3' || kind === 'rai' ? '3/4' : '2/4', tie = { tie: true };
    const run = (seq, up) => seq.forEach((i, k) => put(i, 12, up, k === seq.length - 1 ? tie : null));
    if (kind === 'gam') { for (let i = 0; i < 8; i++) put(i, 12, 1); for (let i = 7; i >= 0; i--) put(i, 12, 0); }
    if (kind === 'm2') { for (let i = 0; i < 7; i++) { put(i, 12, 1); put(i, 12, 1); } put(7, 24, 1); for (let i = 7; i > 0; i--) { put(i, 12, 0); put(i, 12, 0); } put(0, 24, 0); }
    const grp = (n, last) => { const u = [], d = []; for (let i = 0; i <= last; i++) for (let k = 0; k < n; k++) { u.push(i + k); d.push(7 - i - k); } return [u, d]; };
    if (kind === 'm3') { const [u, d] = grp(3, 5); run(u, 1); put(7, 24, 1); rest(12); run(d, 0); put(0, 24, 0); rest(12); }
    if (kind === 'm4') { const [u, d] = grp(4, 4); run(u, 1); put(7, 24, 1); run(d, 0); put(0, 24, 0); }
    if (kind === 'q3' || kind === 'q4') { const q = kind === 'q3' ? 2 : 3, u = [], d = []; for (let i = 0; i + q <= 7; i++) { u.push(i, i + q); d.push(7 - i, 7 - i - q); } run(u, 1); put(7, 24, 1); run(d, 0); put(0, 24, 0); }
    if (kind === 'rai') { [0, 2, 4].forEach(i => put(i, 12, 1)); put(7, 24, 1); rest(12); [7, 4, 2].forEach(i => put(i, 12, 0)); put(0, 24, 0); rest(12); }
    return { sig, mode, meter, bars: tt / T.METERS[meter].bar, ev, clef, level: 0, seed: 0, bpm: 72, diff: 1, title: PATTERNS[kind], drill: true };
  }
  // Bè hai (khóa Fa) cho ghi âm hợp điệu: theo hòa âm từng ô nhịp, quãng thuận với bè trên, kết ở âm chủ
  function duet(p, seed) {
    const r = T.rng(seed + 5), M = T.METERS[p.meter], ton = T.tonic(p.sig, p.mode).l, maj = p.mode === 'maj', out = []; let prev = null, pt = null;
    const unit = M.sub ? 18 : 12, long = /^(4\/4|2\/2)$/.test(p.meter) ? 24 : unit, raised = p.ev.some(e => !e.r && !maj && (e.n.l - ton + 7) % 7 === 6 && e.n.a > T.sigAcc(p.sig, e.n.l));
    for (let b = 0; b < p.bars; b++) {
      const last = b === p.bars - 1, c = p.H[b], ch = tones(c), step = last ? M.bar : r() < .45 ? long : unit;
      for (let q = 0; q < M.bar; q += step) {
        const t = b * M.bar + q, on = p.ev.filter(e => !e.r && e.t < t + step && e.t + e.d > t), top = on[0], cand = [];
        for (let d = 15; d <= 28; d++) {
          const n = T.fromDia(d, p.sig), g = (n.l - ton + 7) % 7; if (!ch.includes(g)) continue;
          if (raised && c === 4 && g === 6) n.a++; if (maj && c === 'D' && g === 3) n.a++;
          if ((last || t === 0) && g !== 0) continue;
          let bad = 0, w = g === ch[0] ? (q === 0 ? 4 : 1.5) : g === ch[2] ? .7 : 1.2;
          if (top) { const iv = T.interval(n, top.n), k = (T.dia(top.n) - d) % 7; if (T.dia(top.n) <= d || /tăng|giảm|khác/.test(iv.q)) bad = 1; if (![0, 2, 4, 5].includes(k)) w *= .15; if (prev && pt && prev.d !== d && pt !== T.dia(top.n) && (k === 0 || k === 4) && (pt - prev.d) % 7 === k) w *= .01; if (n.a > T.sigAcc(p.sig, n.l) && top.n.l === n.l) w *= .02; }
          if (prev) { const m = Math.abs(d - prev.d), q2 = T.interval(prev.n, n).q; w *= [.5, 3, 1.8, 1.4, 1, .3, .08, .4][m] || .001; if (/tăng|giảm/.test(q2)) w *= .01; } else w *= Math.exp(-Math.abs(d - 23) / 3);
          cand.push([{ d, n }, w, bad]);
        }
        const good = cand.filter(x => !x[2]), x = pickW(r, good.length ? good : cand); out.push({ n: x.n, d: step, t }); prev = x; pt = top ? T.dia(top.n) : pt;
      }
    }
    return out;
  }
  function rhythm(level, seed, bars = 4, meter) {
    const L = G.LEVELS[level - 1], r = T.rng(seed * 31 + level); meter = meter || L.meters[Math.floor(r() * L.meters.length)];
    const ev = []; let t = 0;
    for (let b = 0; b < bars; b++) (b === bars - 1 ? FINAL[meter][0] : barRhythm(r, meter, L.cells.split(' '), b === 0)).forEach(d => { ev.push(d < 0 ? { r: true, d: -d, t } : { n: { l: 6, a: 0, o: 4 }, d, t, ...(d === 4 ? { trip: true } : {}) }); t += Math.abs(d); });
    return { sig: 0, mode: 'maj', meter, bars, ev, clef: 'sol', bpm: L.bpm, level, seed };
  }
  G.Gen = { make, check, scale, duet, rhythm, difficulty, PATTERNS, CELL };
})(typeof window !== 'undefined' ? window : globalThis);
