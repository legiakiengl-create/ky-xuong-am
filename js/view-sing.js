// Xướng âm: soi bài, lấy giọng, hát có chấm bằng micro hoặc tự chấm; gam, quãng, thị tấu và bài tự soạn.
(function () {
  const { h, add, btn, ibtn, sel, chk, seg, say, mark, ten, pct, V } = K, { T, Au, Gen, Score, Score2: Staff, SONGS, BOOK, LEVELS, LESSONS } = window, nm = n => K.nm(n);
  const RN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  K.gamOf = (lv, kind, ki, clef) => { const L = LEVELS[lv - 1], k = L.keys[ki % L.keys.length]; return { ...Gen.scale(kind, k[0], k[1], L.minor, clef || 'sol'), lv, kind }; };
  K.sight = (lv, k, o = {}) => ({ ...Gen.make(lv, o.seed || 4000 + k * 37, { bars: o.bars || 8, clef: o.clef || 'sol' }), title: o.seed ? 'Bài lạ, chặng ' + lv : 'Thị tấu số ' + k });
  // ---------- Soi bài: phân tích tính từ chính bản nhạc ----------
  K.study = p => {
    const W = T.sound(p.ev), M = T.METERS[p.meter].bar, pk = p.ev[0].x, bar = t => { const b = Math.floor(t / M) + (pk ? 0 : 1); return b ? 'ô ' + b : 'ô lấy đà'; }, tn = T.tonic(p.sig, p.mode), deg = n => (n.l - tn.l + 7) % 7, by = W.map(e => T.midi(e.n)), lo = W[by.indexOf(Math.min(...by))].n, hi = W[by.indexOf(Math.max(...by))].n;
    let big = null; const hard = {}; const bump = (t, w) => { const b = Math.floor(t / M); hard[b] = (hard[b] || 0) + w; }; const odd = [], dao = new Set();
    W.forEach((e, j) => {
      const own = T.sigAcc(p.sig, e.n.l), dg = deg(e.n); if (e.n.a !== own) { bump(e.t, 1.6); const lead = p.mode === 'min' && dg === 6 && e.n.a === own + 1; if (!odd.some(x => x.k === nm(e.n))) odd.push({ k: nm(e.n), t: e.t, lead, nx: W[j + 1] && nm(W[j + 1].n) }); }
      if (e.d <= 4) bump(e.t, .5); if (e.t % 12 && e.d > 3 && e.t + e.d > (Math.floor(e.t / 12) + 1) * 12 && !/8$/.test(p.meter)) { dao.add(bar(e.t)); bump(e.t, 1.2); }
      if (j) { const iv = T.interval(W[j - 1].n, e.n); if (iv.semi > 4) bump(e.t, iv.semi / 5); if (!big || iv.semi > big.iv.semi) big = { iv, a: W[j - 1].n, b: e.n, t: e.t }; }
    });
    const D = new Set(p.ev.filter(e => !e.r).map(e => e.d)), shapes = [D.has(6) && 'móc đơn', D.has(3) && 'móc kép', (D.has(4) || D.has(2)) && 'chùm ba', D.has(18) && !/8$/.test(p.meter) && 'đen chấm dôi', D.has(9) && 'móc đơn chấm dôi', dao.size && 'đảo phách', p.ev.some(e => e.r && !e.x) && 'dấu lặng'].filter(Boolean);
    const br = []; for (let b = 4; b < p.bars; b += 4) { const at = b * M, E = p.ev.filter(e => e.t < at && e.t + e.d > at - M), r = E.find(e => e.r && !e.x), l = W.find(e => e.t < at && e.t + e.d === at && e.d >= 12); if (r) br.push('dấu lặng ' + bar(r.t)); else if (l) br.push('cuối ' + bar(at - 1)); }
    const hb = Object.entries(hard).sort((a, b) => b[1] - a[1])[0], hot = hb && hb[1] >= 1.4 ? bar(+hb[0] * M) : null;
    return { tn: nm(tn), first: nm(W[0].n) + ', bậc\u00a0' + RN[deg(W[0].n)], range: nm(lo) + ' đến ' + nm(hi) + ' (' + T.interval(lo, hi).name.replace(/^(\d+) /, 'quãng $1 ') + ')', big: big && big.iv.num > 1 ? 'quãng ' + big.iv.name + ' từ ' + nm(big.a) + (T.midi(big.b) > T.midi(big.a) ? ' lên ' : ' xuống ') + nm(big.b) + ', ' + bar(big.t) : null, odd: odd.map(x => x.k + (x.lead ? ' (âm dẫn)' : x.nx ? ' (đi tới ' + x.nx + ')' : '')), shapes, br, hot, pk: !!pk };
  };
  const hint = (p, A) => { const L = []; if (p.drill) return ({ gam: 'Đọc chậm, nốt nào cũng đủ dài. Nghe chỗ nửa cung thật sát.', m2: 'Hai nốt một, nốt sau nối liền nốt trước.', m3: 'Ba nốt liền bậc rồi lùi về. Tai nghe trước nốt sắp hát.', m4: 'Bốn nốt một hơi, đừng ngắt giữa nhóm.', q3: 'Nhảy quãng 3: nghĩ thầm nốt ở giữa rồi bước qua.', q4: 'Nhảy quãng 4: hát nhẩm hai nốt ở giữa cho chắc.', rai: 'Ba âm bậc I, III, V là chỗ tựa của cả bài sắp hát.' })[p.drill === true ? p.kind : p.drill] || 'Đọc chậm và đều.'; L.push('Âm chủ là ' + A.tn + ', nốt đầu là ' + A.first + '.'); if (A.pk) L.push('Bài có nhịp lấy đà, đếm đủ phách rồi mới vào.'); if (A.hot) L.push('Tập riêng ' + A.hot + ' trước, đó là chỗ khó nhất.'); return L.join(' '); };
  // ---------- Khung hát ----------
  // o: {id, next, nextLabel, exam(kết quả)}
  K.sing = (box, full, o = {}) => {
    const S = K.S, u = S.ui, ex = o.exam, M = T.METERS[full.meter], id = full.song ? 's' + full.no : full.drill ? 'gam' : 'l' + full.level, tr = S.set.oct, lvl = full.level || full.lv || u.lv;
    let p = full, part = 0, vo = 0, bpm = !ex && u.bpms[id] || full.bpm, st = {}, marks = {}, Vw, frames = [], url = null, busy = '', W, nomic = !ex && !!u.nomic, graded = false;
    const sc = h('div'), out = h('div'), tune = h('div', { cls: 'tune', hidden: true }), acts = h('div', { cls: 'row' }), more = h('div', { cls: 'row' }), parts = h('div'), rh = h('div'), A = ex ? null : K.study(full);
    const evs = () => vo ? p.ev2 : p.ev, load = () => { W = T.sound(evs()); }, s = () => Au.spt(bpm);
    const paint = () => { Vw = Staff.draw(sc, p, vo ? { st2: st, marks, mv: 1 } : { st, marks }); if (frames.length) Vw.voice(frames, vo); };
    const clear = () => { st = {}; marks = {}; frames = []; graded = false; out.textContent = ''; }, put = (w, c, m) => w.is.forEach((i, k) => { st[i] = c; if (m && !k) marks[i] = m; });
    const reset = () => { K.halt(); busy = ''; tune.hidden = true; if (Vw) Vw.cursor(null); buttons(); };
    function follow(t0, end, done) { const r = K.now(); let b0 = -9, y0 = -1; (function f() { if (r !== K.now()) return; const t = (Au.now() - t0) / s(), b = Math.floor(t / M.beat); if (t >= 0) { const y = Vw.cursor(Math.min(t, p.bars * M.bar)); if (y !== y0) { y0 = y; const at = sc.getBoundingClientRect().top + y; if (at < 70 || at > innerHeight - 190) scrollBy({ top: at - innerHeight * .38, behavior: 'smooth' }); } } if (b !== b0) { b0 = b; K.beat(((b % 4) + 4) % 4); } if (Au.now() < end) requestAnimationFrame(f); else done(); })(); }
    function hear() { reset(); busy = 1; buttons(); const t0 = Au.now() + .15; Au.events(p.ev, t0, bpm, 0, 1e9, .28, tr); if (p.ev2) Au.events(p.ev2, t0, bpm, 0, 1e9, .2, tr); follow(t0, t0 + p.bars * M.bar * s() + .2, reset); }
    function tone(all) { reset(); const t0 = Au.now() + .08, d = Au.cadence(p, t0, all); if (all) Au.note(T.midi(W[0].n) + tr, t0 + d, 1); }
    async function mic() { try { await Au.openMic(); return true; } catch (e) { K.toast(K.micErr(e) + (ex ? '' : ' Em vẫn hát và tự chấm được.')); if (!ex) { nomic = true; buttons(); } return false; } }
    // đếm vào chung cho mọi kiểu hát: hợp âm chủ, nốt đầu, một ô nhịp gõ
    function lead() { let t = Au.now() + .25; t += Au.cadence(p, t, false); Au.note(T.midi(W[0].n) + tr, t - .3, .8); t += .7; const pre = M.bar < 20 ? 2 : 1; Au.metro(p.meter, t, bpm, pre); return t + pre * M.bar * s(); }
    async function sing() {
      reset(); Au.on(); if (!await mic()) return; const my = K.now(); clear(); paint(); busy = 1; buttons();
      const t0 = lead(), end = t0 + p.bars * M.bar * s(); if (u.met && !ex) Au.metro(p.meter, t0, bpm, p.bars, .7); if (p.ev2 && u.other) Au.events(vo ? p.ev : p.ev2, t0, bpm, 0, 1e9, .2, tr);
      const lat = S.set.lat / 1000; let tick = 0; K.later(() => Au.record(), Math.max(0, (t0 - Au.now() - .1) * 1000));
      Au.listen(q => { const x = { t: q.t - lat - t0, m: q.m, r: q.r }; if (x.t < -.5) return; x.k = x.t / s(); frames.push(x); if (!ex && ++tick % 6 === 0) Vw.voice(frames.map(shift), vo); });
      follow(t0, end + lat + .15, async () => { if (my !== K.now()) return; const b = await Au.endRecord(); if (url) URL.revokeObjectURL(url); url = b ? URL.createObjectURL(b) : null; Au.closeMic(); reset(); grade(); });
    }
    // không có micro: hát cùng đàn hoặc chỉ với nhịp gõ, rồi tự chấm
    function alone(withPiano) { reset(); clear(); paint(); busy = 1; buttons(); const t0 = lead(); Au.metro(p.meter, t0, bpm, p.bars, .6); if (withPiano) { Au.events(p.ev, t0, bpm, 0, 1e9, .2, tr); if (p.ev2) Au.events(p.ev2, t0, bpm, 0, 1e9, .14, tr); } follow(t0, t0 + p.bars * M.bar * s() + .3, () => { reset(); selfCheck(); }); }
    function selfCheck() {
      const Q = [['Cao độ', ['Lệch nhiều', 'Lệch vài nốt', 'Đúng hết'], .55], ['Tiết tấu', ['Sai nhiều', 'Vấp một hai chỗ', 'Vững'], .3], ['Liền mạch', ['Phải dừng lại', 'Có chỗ ngập ngừng', 'Hát liền'], .15]], v = [null, null, null], res = h('div', { cls: 'row' }), VAL = [45, 74, 95]; out.textContent = '';
      const row = (q, i) => { const b = h('div'), dr = () => b.replaceChildren(h('h4', {}, q[0]), seg(q[1].map((t, j) => [j, t]), v[i], x => { v[i] = +x; dr(); done(); }, q[0])); dr(); return b; }, done = () => { res.textContent = ''; if (v.includes(null)) return; const t = v.reduce((a, x, i) => a + VAL[x] * Q[i][2], 0); add(res, btn('Ghi ' + ten(t) + ' điểm, em tự chấm', () => { if (!part) K.rec(o.id, t, { self: 1 }); K.log('xa', lvl, t); graded = true; buttons(); out.textContent = ''; add(out, say(t >= 85 ? 'Thầy tin em. Có micro thì hát lại một lần để máy kiểm giúp.' : t >= 70 ? 'Chấm thật lòng như thế là tốt. Hát lại chỗ vấp rồi mình đi tiếp.' : 'Biết mình sai ở đâu là đi được nửa đường. Bấm nghe mẫu, rồi tập từng câu bốn ô nhịp.', 'day', { res: 1 })); }, 'go')); };
      add(out, say('Em nghe lại trong đầu và chấm thật lòng nhé.', 'nghi', { res: 1 }), Q.map(row), res); out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    let oc = 0; const shift = f => { if (f.m === null) return f; if (f.k >= 0) { const n = W.find(e => f.k >= e.t && f.k < e.t + e.d); if (n) oc = 12 * Math.round((f.m - T.midi(n.n)) / 12); } return { ...f, m: f.m - oc }; };
    function grade() {
      const r = Score.sing(frames, W.map(e => ({ t0: e.t * s(), t1: (e.t + e.d) * s(), m: T.midi(e.n) })), ex ? 'thi' : S.set.tol); if (ex) return ex(r);
      out.textContent = ''; if (!r.ok) { frames = []; paint(); add(out, say(r.why + ' Em lại gần micro hơn, tắt bớt tiếng ồn rồi hát lại nhé.', 'nghi', { res: 1 })); return; }
      const rel = S.set.ref === 'rel', Kk = rel ? 'stRel' : 'st', C = rel ? 'rel' : 'cents', G = r.notes.map(n => n[Kk] || n.st); frames = frames.map(f => f.m === null ? f : { ...f, m: f.m - r.oct });
      r.notes.forEach((n, j) => { const c = n[C], g = G[j]; put(W[j], g, g === 'mat' ? '?' : g === 'dung' || c === null || c === undefined ? null : Math.abs(c) >= 60 ? 'sai' : c > 0 ? 'cao' : 'thấp'); }); paint();
      const pt = rel ? r.pitchRel : r.pitch, tot = r.rhythm === null ? pt * .75 + r.flow * .25 : pt * .55 + r.rhythm * .3 + r.flow * .15; graded = true; K.log('xa', lvl, tot); if (!part) K.rec(o.id, tot);
      const bad = {}; r.notes.forEach((n, j) => { if (!j) return; const a = W[j - 1].n, b = W[j].n, iv = T.interval(a, b); if (iv.num < 2) return; const q = S.iv[iv.name] = S.iv[iv.name] || { ok: 0, n: 0 }; q.n++; if (G[j] === 'dung') q.ok++; else { const k = 'quãng ' + iv.name + (T.midi(b) > T.midi(a) ? ' đi lên' : ' đi xuống'); (bad[k] = bad[k] || []).push(nm(a) + '–' + nm(b)); } }); K.save();
      const tips = [], miss = G.filter(x => x !== 'dung').length; if (Math.abs(r.bias) > 18) tips.push('Cả bài ' + (r.bias > 0 ? 'cao' : 'thấp') + ' hơn chuẩn khoảng ' + Math.round(Math.abs(r.bias)) + ' cent. Nghe kỹ âm chủ rồi hãy vào.'); if (Math.abs(r.drift) > 25) tips.push('Giọng ' + (r.drift > 0 ? 'lên' : 'tụt') + ' dần khoảng ' + Math.round(Math.abs(r.drift)) + ' cent từ đầu đến cuối bài.');
      Object.entries(bad).sort((a, b) => b[1].length - a[1].length).slice(0, 2).forEach(([k, v]) => tips.push('Hay lệch ở ' + k + ': ' + [...new Set(v)].slice(0, 3).join(', ') + '.'));
      if (miss > 1 && miss >= W.length * .3) tips.push('Đọc lại gam và gam rải của giọng này để tìm chỗ tựa, rồi hát từng câu bốn ô nhịp.'); if (r.rhythm !== null && r.rhythm < 70) tips.push('Nhịp chưa chắc. Bấm Gõ tiết tấu bài này, gõ sạch rồi hát lại.');
      const on = r.notes.filter(n => n.onset !== null), lm = on.length > 3 ? Score.med(on.map(n => n.onset)) : 0; if (Math.abs(lm) > 80) tips.push('Em vào nốt ' + (lm > 0 ? 'muộn' : 'sớm') + ' khoảng ' + Math.round(Math.abs(lm)) + ' ms. Nếu chắc mình đúng nhịp, em đo độ trễ micro trong phần Của em.');
      const pr = tot >= 95 ? 'Sạch và đẹp. Thầy vỗ tay.' : tot >= 85 ? 'Hát rất tốt.' : tot >= 70 ? 'Đạt rồi. Sửa mấy chỗ này là bài gọn hẳn.' : 'Chưa sao. Hát chậm lại, từng câu một.';
      add(out, say([h('p', {}, h('b', {}, pr)), tips.length ? h('ul', {}, tips.slice(0, 4).map(x => h('li', {}, x))) : null].filter(Boolean), tot >= 85 ? 'khen' : tot >= 55 ? 'day' : 'nghi', { res: 1 }), h('div', { cls: 'marks' }, mark(ten(tot), part ? 'câu này' : 'điểm ước lượng', 1), mark(pct(r.pitch), 'cao độ theo La 440'), mark(pct(r.pitchRel), 'so với giọng mình'), mark(pct(r.rhythm), 'vào nhịp'), mark(pct(r.flow), 'liền mạch')));
      if (url) add(out, h('audio', { controls: true, src: url })); buttons(); out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    async function freeSing() {
      reset(); Au.on(); if (!await mic()) return; clear(); let k = 0, held = 0, lastT = 0; busy = 1; paint(); buttons(); tune.hidden = false;
      const C = Score.CFG[S.set.tol], z = C.ok / 2; tune.innerHTML = '<u></u><i></i><b></b><span></span>'; const [zone, pin, bb, sp] = tune.children; zone.style.left = 50 - z / 1.5 + '%'; zone.style.width = 2 * z / 1.5 + '%';
      const show = () => { bb.textContent = nm(W[k].n); Vw.cursor(W[k].t); }; show();
      Au.listen(q => { const dt = Math.min(.1, q.t - lastT); lastT = q.t; if (q.m === null) { sp.textContent = 'Hát nốt này'; pin.style.opacity = .25; held = 0; return; } let d = q.m - T.midi(W[k].n); d = 100 * (d - 12 * Math.round(d / 12)); pin.style.opacity = 1; pin.style.left = Math.max(2, Math.min(98, 50 + d / 3)) + '%'; sp.textContent = Math.abs(d) <= C.ok ? 'Đúng, giữ nguyên' : d > 0 ? 'Cao quá' : 'Thấp quá'; held = Math.abs(d) <= C.ok ? held + dt : 0;
        if (held > .4) { put(W[k], 'dung'); held = -.25; if (++k >= W.length) { Au.closeMic(); reset(); paint(); K.toast('Đúng hết các nốt rồi. Giờ em thử hát theo nhịp nhé.'); return; } paint(); show(); } });
    }
    function tapIt() { reset(); if (rh.firstChild) { rh.textContent = ''; K.keys = null; buttons(); return; } add(rh, h('h3', {}, 'Gõ tiết tấu của bài')); K.rhythm(rh, { ...K.flat(p), bpm, lv: lvl }, { noTip: 1 }); buttons(); rh.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    function buttons() {
      acts.textContent = ''; more.textContent = ''; if (busy) return add(acts, ibtn('stop', 'Dừng', () => { Au.closeMic(); reset(); }, 'stop'));
      if (ex) return add(acts, btn('Nghe hợp âm chủ', () => tone(false)), ibtn('mic', 'Hát, chỉ một lần', sing, 'go big'));
      add(acts, ibtn('ear', 'Lấy giọng', () => tone(true)), ibtn('play', 'Nghe mẫu', hear), nomic ? [ibtn('mic', 'Hát cùng đàn', () => alone(true), 'go'), btn('Hát với nhịp gõ', () => alone(false))] : ibtn('mic', graded ? 'Hát lại' : 'Hát theo nhịp', sing, graded && o.next ? '' : 'go'), o.next ? btn(o.nextLabel || 'Bài khác', o.next, graded ? 'go' : '') : null);
      add(more, nomic ? null : btn('Hát từng nốt', freeSing, 'sm'), btn('La 440', () => { reset(); Au.note(69, Au.now() + .05, 1.6); }, 'sm'), full.drill ? null : btn(rh.firstChild ? 'Đóng phần gõ' : 'Gõ tiết tấu bài này', tapIt, 'sm'), chk('nomic', 'Không dùng micro, em tự chấm', nomic, v => { nomic = v; u.nomic = v; K.save(); buttons(); }));
    }
    function setPart(i) { reset(); part = i; clear(); p = i ? K.slice(full, (i - 1) * 4, Math.min(full.bars, i * 4)) : full; load(); if (!W.length) { K.toast('Câu này chỉ có dấu lặng.'); return setPart(0); } chips(); paint(); }
    function chips() { parts.textContent = ''; if (!ex && full.bars > 5) add(parts, seg(['Cả bài', ...Array.from({ length: Math.ceil(full.bars / 4) }, (_, i) => 'Câu ' + (i + 1))].map((t, i) => [i, t]), part, v => setPart(+v), 'Chọn câu')); if (full.ev2 && !ex) add(parts, seg([[0, 'Hát bè 1'], [1, 'Hát bè 2']], vo, v => { vo = +v; setPart(part); }, 'Chọn bè')); }
    const lab = h('b', { cls: 'num' }, K.tempo(full.meter, bpm)); load(); chips();
    const sheet = h('article', { cls: 'sheet' }, h('div', { cls: 'sh' }, full.song ? h('span', { cls: 'no' }, String(full.num)) : null, h('span', { cls: 'tp' }, full.song ? full.tempo : full.title || full.name || 'Bài lạ'), h('span', { cls: 'au' }, full.author ? h('b', {}, full.author) : null, full.song && full.title ? h('i', {}, full.title) : null)), sc);
    if (!ex) add(box, say(hint(full, A), 'day'));
    add(box, ex ? null : acts, parts, tune, sheet, h('div', { cls: 'meta' }, h('b', {}, K.desc(full)), h('span', {}, full.bars + ' ô nhịp'), full.song ? h('span', {}, BOOK[full.book]) : null, full.clef === 'fa' ? h('span', {}, 'Khóa Fa') : null), ex ? acts : full.song ? K.book(full.book, full.num) : full.drill ? K.book('G', lvl) : null, out, more, rh);
    if (!ex) add(box, h('details', {}, h('summary', {}, 'Soi bài trước khi hát'), h('ul', {}, h('li', {}, h('b', {}, 'Giọng và âm chủ: '), K.key(full.sig, full.mode) + ', âm chủ ' + A.tn + '. Nốt đầu là ' + A.first + '.'), h('li', {}, h('b', {}, 'Âm vực: '), 'từ ' + A.range + '.'), A.big ? h('li', {}, h('b', {}, 'Bước nhảy rộng nhất: '), A.big + '.') : null, h('li', {}, h('b', {}, 'Tiết tấu: '), (A.shapes.length ? A.shapes.join(', ') : 'chỉ có nốt trắng, nốt đen') + '.'), A.odd.length ? h('li', {}, h('b', {}, 'Dấu hóa bất thường: '), A.odd.join(', ') + '.') : null, A.br.length ? h('li', {}, h('b', {}, 'Chỗ lấy hơi nên chọn: '), A.br.join(', ') + '.') : null, A.hot ? h('li', {}, h('b', {}, 'Tập riêng trước: '), A.hot + '.') : null)),
      h('details', {}, h('summary', {}, 'Tốc độ và nhịp gõ'), h('div', { cls: 'ctl' }, h('label', {}, lab, h('input', { type: 'range', id: 'xa-bpm', min: 40, max: 132, step: 2, value: String(bpm), oninput: e => { bpm = +e.target.value; u.bpms[id] = bpm; lab.textContent = K.tempo(full.meter, bpm); K.save(); } })), chk('xa-met', 'Gõ nhịp trong lúc hát, nên đeo tai nghe', u.met, v => { u.met = v; K.save(); }), full.ev2 ? chk('xa-oth', 'Đàn bè kia trong lúc hát, cần tai nghe', u.other, v => { u.other = v; K.save(); }) : null)));
    buttons(); K.onDraw(sc, paint);
  };
  // ---------- Chọn bài trong sách ----------
  const okS = s => K.st('xa:' + s.no) === 'ok';
  function picker(box, lv) {
    const u = K.S.ui, all = lv === 15 ? SONGS.filter(s => s.level >= 13 && Math.abs(s.sig) >= 2) : K.songsOf(lv), kn = s => K.key(s.sig, s.mode);
    const F = [['', 'Tất cả'], ...[...new Set(all.map(kn))].map(k => ['k' + k, k]), ...[...new Set(all.map(s => s.meter))].map(m => ['m' + m, 'Nhịp ' + m]), all.some(s => s.clef === 'fa') ? ['cfa', 'Khóa Fa'] : null, all.some(s => s.ev2) ? ['v2', 'Hai bè'] : null, all.some(K.named) ? ['ten', 'Có tên bài'] : null, all.some(okS) ? ['chua', 'Chưa đạt'] : null].filter(Boolean);
    const test = s => { const f = u.flt || ''; return !f || !F.some(x => x[0] === f) || (f[0] === 'k' ? kn(s) === f.slice(1) : f[0] === 'm' ? s.meter === f.slice(1) : f === 'cfa' ? s.clef === 'fa' : f === 'v2' ? !!s.ev2 : f === 'ten' ? K.named(s) : !okS(s)); };
    let L = all.filter(test); if (!L.length) { u.flt = ''; L = all; } let i = L.findIndex(s => s.no === u.no); if (i < 0) i = 0;
    const to = k => { u.no = L[(k + L.length) % L.length].no; K.save(); K.refresh(); }, opt = s => h('option', { value: String(s.no), selected: s === L[i] }, (okS(s) ? '✓ ' : '') + 'Bài ' + s.num + (s.title ? ', ' + s.title : '') + (s.author ? ', ' + s.author.replace(/ \(.*/, '') : '') + ' (' + kn(s) + ', ' + s.meter + ')');
    const pick1 = h('select', { id: 'song', onchange: e => { u.no = L.find(s => String(s.no) === e.target.value).no; K.save(); K.refresh(); } }, Object.keys(BOOK).sort().reverse().map(b => { const g = L.filter(s => s.book === b); return g.length ? h('optgroup', { label: BOOK[b] + ' (' + g.length + ' bài)' }, g.map(opt)) : null; }));
    add(box, h('div', { cls: 'ctl songs' }, h('label', { cls: 'wide' }, 'Bài trong sách, đã đạt ' + L.filter(okS).length + '/' + L.length, pick1), h('div', { cls: 'pn' }, btn(K.ic('back', 20), () => to(i - 1), 'ico', { 'aria-label': 'Bài trước' }), btn(K.ic('next', 20), () => to(i + 1), 'ico', { 'aria-label': 'Bài sau' })), F.length > 2 ? sel('song-f', 'Lọc', F, u.flt || '', v => { u.flt = v; K.save(); K.refresh(); }) : null));
    return { p: L[i], next: () => { to(i + 1); scrollTo(0, 0); } };
  }
  // ---------- Trang Xướng âm ----------
  K.clefSel = () => sel('clef', 'Khóa', [['sol', 'Khóa Son'], ['fa', 'Khóa Fa']], K.S.ui.clef, v => { K.S.ui.clef = v; K.save(); K.refresh(); });
  K.barSel = () => sel('bars', 'Độ dài', [[4, '4 ô nhịp'], [8, '8 ô nhịp'], [12, '12 ô nhịp'], [16, '16 ô nhịp']], K.S.ui.bars, v => { K.S.ui.bars = +v; K.save(); K.refresh(); });
  V.xa = m => {
    const u = K.S.ui, lv = u.lv, L = LEVELS[lv - 1], mode = ['sach', 'gam', 'moi', 'soan'].includes(u.xam) ? u.xam : 'sach', set = o => { Object.assign(u, o); K.save(); K.refresh(); }, w = h('div', { cls: 'wrap' }), b = h('div');
    K.stage(m, 'xa', { size: 'mid', title: 'Xướng âm', pose: 'hat', say: 'Soi bài, lấy giọng, gõ tiết tấu, rồi mới hát. Bốn việc đó thành thói quen thì vào phòng thi không run.' });
    add(m, K.skills('xa'), add(w, mode === 'soan' ? null : h('div', { cls: 'ctl' }, K.lvSel()), seg([['sach', 'Bài trong sách'], ['gam', 'Gam và quãng'], ['moi', 'Bài lạ để thị tấu'], ['soan', 'Bài em soạn']], mode, v => set({ xam: v, mine: null }), 'Dạng bài xướng âm'), b));
    if (mode === 'soan') { const q = u.mine !== null && u.mine !== undefined && K.S.mine[u.mine]; if (q) return K.sing(b, { ...q, level: 0, title: q.name }, { next: () => set({ mine: null }), nextLabel: 'Về danh sách bài' }); return K.compose(b); }
    if (mode === 'sach') { const x = picker(b, lv); return K.sing(b, x.p, { id: 'xa:' + x.p.no, next: x.next, nextLabel: 'Bài sau' }); }
    if (mode === 'gam') {
      const g = Gen.PATTERNS[u.gk] ? u.gk : 'gam', ki = (u.gi || 0) % L.keys.length, id = 'gam:' + lv + ':' + g + ':' + ki; add(b, L.keys.length > 1 ? sel('gi', 'Giọng', L.keys.map((k, i) => [i, K.key(k[0], k[1])]), ki, v => set({ gi: +v }), 'inl') : null, seg(Object.entries(Gen.PATTERNS).map(([k, t]) => [k, t + (K.st('gam:' + lv + ':' + k + ':' + ki) === 'ok' ? ' ✓' : '')]), g, v => set({ gk: v }), 'Mẫu gam'), h('div', { cls: 'ctl' }, K.clefSel()));
      const ks = Object.keys(Gen.PATTERNS), nx = ks[(ks.indexOf(g) + 1) % ks.length]; return K.sing(b, { ...K.gamOf(lv, g, ki, u.clef), kind: g }, { id, next: () => set({ gk: nx }), nextLabel: Gen.PATTERNS[nx] });
    }
    const k = Math.max(0, Math.min(10, u.xgk === undefined ? 1 : u.xgk)), L2 = Array.from({ length: 10 }, (_, i) => ({ n: i + 1, id: 'xg:' + lv + ':' + (i + 1), t: 'Thị tấu số ' + (i + 1) }));
    add(b, h('p', { cls: 'sub' }, 'Bài app soạn theo giọng, nhịp và tiết tấu của chặng. Nhìn 60 giây, hát một lần như lúc thi, sau đó mới sửa.'), K.shelf(L2, k ? 'xg:' + lv + ':' + k : '', x => set({ xgk: x.n })), h('div', { cls: 'ctl' }, btn('Bài ngẫu nhiên', () => set({ xgk: 0, seed: K.seed() }), '', { 'aria-pressed': String(!k) }), k ? null : [K.barSel(), K.clefSel()]));
    K.sing(b, k ? K.sight(lv, k) : K.sight(lv, 0, { seed: u.seed, bars: +u.bars, clef: u.clef }), k ? { id: 'xg:' + lv + ':' + k, next: () => { set({ xgk: k % 10 + 1 }); scrollTo(0, 0); }, nextLabel: 'Bài ' + (k % 10 + 1) } : { next: () => set({ seed: K.seed() }), nextLabel: 'Bài khác' });
  };
})();
