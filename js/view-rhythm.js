// Tiết tấu: gõ trên mặt trống. Mẫu, nhịp nền và lần gõ của người học đều là tiếng gõ, không có cao độ.
(function () {
  const { h, add, btn, ibtn, sel, chk, seg, svg, ic, say, mark, ten, V } = K, { T, Au, Score, Score2: Staff, Drum, Gen, RX, RHY, LESSONS, LEVELS, drumhead } = window;
  const RL = { 1: [1, 2], 2: [3, 4], 3: [10], 4: [7, 8, 9], 6: [5, 6], 10: [11, 12, 13, 14, 15, 16, 17] }; K.rhyLv = no => +Object.keys(RL).find(l => RL[l].includes(no)) || 1;
  // ---------- Âm tiết tiết tấu: ta, ti-ti, ti-ri-ti-ri, tim-ri, tri-o-la ----------
  const LEN = { 72: 'ta-a-a-a-a-a', 48: 'ta-a-a-a', 42: 'ta-a-a-i', 36: 'ta-a-a', 24: 'ta-a', 21: 'ta-i', 18: 'ta-i', 12: 'ta', 9: 'tim', 6: 'ti', 4.5: 'tim', 1.5: 'ri' };
  K.syl = ev => { const o = {}; ev.forEach((e, i) => { if (e.r) return; const pv = ev[i - 1]; o[i] = pv && pv.tie ? '-i' : e.d === 4 ? ['tri', 'o', 'la'][Math.round(e.t % 12 / 4) % 3] : e.d === 2 ? ['tri', 'o', 'la'][Math.round(e.t % 6 / 2) % 3] : e.d === 3 ? (e.t / 3 % 2 ? 'ri' : 'ti') : LEN[e.d] || 'ta'; }); return o; };
  const read = ev => { const s = K.syl(ev); return ev.map((e, i) => e.r ? 'lặng' : s[i]).join(' '); };
  // chỉ giữ tiết tấu của một bài hát
  const flat = K.flat = q => ({ ...q, sig: 0, mode: 'maj', clef: 'sol', ev2: null, song: null, ev: q.ev.map(e => e.r ? e : { ...e, n: { l: 6, a: 0, o: 4 } }) });
  K.rhyCut = (lv, sd, n) => { const P = K.pool('rhy', lv, n, 1, (q, N) => !q.ev.some(e => e.x || e.tie || e.d < 3) && N.length >= n * 1.5 && new Set(q.ev.map(e => e.d + '' + !!e.r)).size > 1); if (P.length < 6) return null; const q = P[sd % P.length]; return { ...flat(q), from: q.from, src: K.srcOf(q), bpm: Math.min(q.bpm, 80) }; };
  // ---------- Nhận xét theo loại nốt ----------
  const CAT = {
    phach: ['Nốt đầu phách', 'Gõ chân theo phách, để tay rơi xuống cùng lúc với chân.'], nua: ['Nốt ở nửa sau phách', 'Đếm "một và hai và", tay rơi đúng chữ "và".'], kep: ['Nốt móc kép', 'Đọc "ti-ri-ti-ri" cho đều vài lượt rồi mới gõ.'],
    ba: ['Chùm ba', 'Đọc "tri-o-la", ba tiếng dài bằng nhau.'], cham: ['Nốt đứng sau nốt chấm dôi', 'Đếm thầm hết phần chấm dôi rồi mới gõ.'], lang: ['Nốt đứng sau dấu lặng', 'Nhấc tay và hít nhẹ đúng vào dấu lặng, rồi vào lại.'],
    dao: ['Nốt đảo phách', 'Chân vẫn giữ phách, chỉ có tay gõ lệch.'], tam: ['Móc đơn trong nhịp phách ba', 'Nghĩ thành phách lớn, mỗi phách lớn ba tiếng đều nhau.']
  }; K.CAT = CAT;
  function catOf(p, ev, W, j) {
    const e = W[j], pv = W[j - 1], six = /8$/.test(p.meter), B = six ? 18 : 12, q = e.t % B, before = ev[e.is[0] - 1];
    if (q && e.t + e.d > (Math.floor(e.t / B) + 1) * B && e.d > 3) return 'dao'; if (e.d === 4 || e.d === 2 || q % 3) return 'ba'; if (before && before.r && !before.x) return 'lang'; if (pv && [9, 18, 36].includes(pv.d) && !(six && pv.d >= 18)) return 'cham';
    if (e.t % 6 === 3 || e.d === 3) return 'kep'; if (!q) return 'phach'; return six ? 'tam' : 'nua';
  }
  // trả về {câu nhận xét, loại nốt yếu}
  function critic(p, R, bias) {
    const by = {}, L = [], S = K.S; let miss = 0, more = 0, n = 0, dr = 0;
    R.forEach(({ ev, W, r }) => { more += r.extra; r.dev.forEach((d, j) => { const c = catOf(p, ev, W, j), b = by[c] = by[c] || { n: 0, miss: 0, d: [], loss: 0 }; n++; b.n++; if (d === null) { b.miss++; miss++; b.loss += 1; } else { b.d.push(d - bias); const a = Math.abs(d - bias); b.loss += a <= 50 ? 0 : a <= 90 ? .4 : .8; } }); const G = r.dev.filter(x => x !== null), k = Math.floor(G.length / 3); if (k > 1) dr = Score.med(G.slice(-k)) - Score.med(G.slice(0, k)); });
    Object.entries(by).forEach(([c, b]) => { const q = S.rhy[c] = S.rhy[c] || { ok: 0, n: 0 }; q.n += b.n; q.ok += b.n - Math.ceil(b.loss); });
    if (miss > n * .6) L.push('Thầy nghe được rất ít lần gõ. Em nghe mẫu thêm một lượt, rồi gõ theo ở tốc độ chậm.');
    else Object.entries(by).filter(([, b]) => b.loss / b.n > .24 && b.loss >= .8).sort((a, b) => b[1].loss - a[1].loss).slice(0, 2).forEach(([c, b]) => { const m = b.d.length ? Score.med(b.d) : 0, [t, tip] = CAT[c]; L.push(b.miss >= b.n / 2 ? t + ': bỏ sót ' + b.miss + '/' + b.n + ' lần. ' + tip : Math.abs(m) > 28 ? t + ' vào ' + (m > 0 ? 'muộn' : 'sớm') + ' khoảng ' + Math.round(Math.abs(m)) + ' ms. ' + tip : t + ' chưa đều, lúc sớm lúc muộn. ' + tip); });
    if (R.length > 1) { const B = R.map(x => Score.med(x.r.dev.filter(d => d !== null))), g = B[1] - B[0]; if (Math.abs(g) > 35) L.unshift('Tay trái vào ' + (g > 0 ? 'muộn' : 'sớm') + ' hơn tay phải khoảng ' + Math.round(Math.abs(g)) + ' ms. Tập hai tay rơi cùng lúc ở phách một trước, rồi mới gõ cả câu.'); }
    if (more > 1) L.push('Có ' + more + ' lần gõ thừa. Gặp dấu lặng hoặc nốt ngân thì để tay yên.');
    if (Math.abs(dr) > 45 && L.length < 3) L.push(dr < 0 ? 'Càng về cuối em càng chạy. Để ý nghe phách, đừng để tay dẫn.' : 'Càng về cuối em càng chậm lại. Giữ sức đều đến ô nhịp cuối.'); return L;
  }
  // ---------- Biểu đồ từng lần gõ ----------
  function lane(box, p, R, bpm, off) {
    const draw = () => {
      box.textContent = ''; const w = Math.max(280, box.clientWidth), M = T.METERS[p.meter].bar, per = Math.max(1, Math.min(p.bars, w < 560 ? 4 : 8)), rows = Math.ceil(p.bars / per), L = 50, H = 84, mid = 42, Y = d => mid + Math.max(-34, Math.min(34, d / 130 * 34)), ms = Au.spt(bpm) * 1000; let y0 = 0, s = '';
      R.forEach(({ W, r, name }) => {
        for (let k = 0; k < rows; k++) {
          const a = k * per * M, b = Math.min(p.bars * M, a + per * M), X = t => L + (t - a) / (per * M) * (w - L - 10) + 8; s += `<g transform="translate(0 ${y0})"><rect x="${L}" y="${Y(-50)}" width="${X(b) - L}" height="${Y(50) - Y(-50)}" fill="var(--good)" opacity=".16"/><line x1="${L}" x2="${X(b)}" y1="${mid}" y2="${mid}" stroke="var(--staff)" stroke-width="1.500"/><text x="0" y="16">sớm</text><text x="0" y="${mid + 5}" style="font-weight:700">${name || ''}</text><text x="0" y="76">muộn</text>`;
          for (let t = a; t <= b; t += M) s += `<line x1="${X(t) - 6}" x2="${X(t) - 6}" y1="6" y2="78" stroke="var(--line)" stroke-width="1.500"/>`;
          W.forEach((e, j) => { if (e.t < a || e.t >= b) return; const d = r.dev[j], x = X(e.t); if (d === null) s += `<path d="M${x - 5} ${mid - 5}l10 10m0 -10l-10 10" stroke="var(--bad)" stroke-width="2.600" stroke-linecap="round"/>`; else { const c = Math.abs(d) <= 50 ? 'good' : Math.abs(d) <= 90 ? 'warn' : 'bad'; s += `<line x1="${x}" x2="${x}" y1="${mid}" y2="${Y(d)}" stroke="var(--${c})" stroke-width="2"/><circle cx="${x}" cy="${Y(d)}" r="5" fill="var(--${c})"/>`; } });
          r.more.forEach(x0 => { const t = x0 / ms; if (t >= a - 1 && t < b) s += `<circle cx="${Math.max(L, X(t))}" cy="${mid}" r="4" fill="none" stroke="var(--mute)" stroke-width="2"/>`; }); s += '</g>'; y0 += H;
        }
      });
      const good = R.reduce((q, x) => q + x.r.dev.filter(d => d !== null && Math.abs(d) <= 50).length, 0), all = R.reduce((q, x) => q + x.r.dev.length, 0), miss = R.reduce((q, x) => q + x.r.dev.filter(d => d === null).length, 0), more = R.reduce((q, x) => q + x.r.extra, 0);
      box.innerHTML = `<p class="cap">Mỗi chấm là một lần gõ. Trong dải xanh là đúng phách, cao hơn là sớm, thấp hơn là muộn${miss ? ', dấu nhân là bỏ sót' : ''}${more ? ', vòng tròn rỗng là gõ thừa' : ''}.</p><svg width="${w}" height="${y0}" role="img" aria-label="Đúng phách ${good} trên ${all} nốt, bỏ sót ${miss}, gõ thừa ${more}">${s}</svg>`;
    }; K.onDraw(box, draw); void off;
  }
  // ---------- Bộ gõ: mặt trống, nghe mẫu, bắt đầu gõ, chấm ----------
  // o: {id, next, nextLabel, hide: nghe rồi gõ lại, done(điểm) -> chữ, noTip}
  K.rhythm = (box, p, o = {}) => {
    if (p.parts) return four(box, p, o);
    const S = K.S, duo = !!p.ev2, M = T.METERS[p.meter], total = p.bars * M.bar, u = S.ui; let bpm = p.bpm, sp = 1, st = {}, st2 = {}, mk = {}, mk2 = {}, V1, HR = [], HL = [], t0 = 0, busy = '', heard = !o.hide, graded = false;
    const kit = () => Drum.kit(S.set.kit), off = () => S.set.tap || Au.lag(), sc = h('div', { cls: o.hide ? 'veil' : '' }), out = h('div'), acts = h('div', { cls: 'row' }), spd = h('div'), note = h('p', { cls: 'sub', role: 'status', hidden: true }); const warm = () => Au.warm([kit().r, kit().l, kit().dem, 'hat', 'kick']); warm();
    const paint = () => { V1 = Staff.draw(sc, p, { rhythm: true, st, st2, marks: mk, marks2: mk2, syl: S.set.syl && !(o.hide && !graded) ? K.syl(p.ev) : null }); };
    // mặt trống
    const COL = [['#FF8E86', '#E2565C'], ['#6FD9CD', '#1E9F93']], head = i => svg(drumhead(...COL[i])), lab = (b, s) => h('span', { cls: 'lb' }, h('b', {}, b), h('small', {}, s));
    const pad = side => { const L = duo ? (side ? lab('Tay trái', 'phím F') : lab('Tay phải', 'phím J')) : lab('Gõ vào đây', 'hoặc phím cách'), e = h('button', { type: 'button', cls: 'pad', onpointerdown: ev => { ev.preventDefault(); hit(ev, side); }, onclick: ev => { if (!ev.detail) hit(ev, side); }, oncontextmenu: ev => ev.preventDefault() }, head(side), L); e.txt = L.innerHTML; return e; };
    const PR = pad(0), PL = duo ? pad(1) : null, pads = h('div', { cls: 'pads' + (duo ? ' two' : '') }, PL, PR), count = t => [PR, PL].forEach(x => { if (!x) return; const l = x.querySelector('.lb'); x.classList.toggle('cnt', t !== null); if (t === null) l.innerHTML = x.txt; else if (l.textContent !== String(t)) l.replaceChildren(h('b', {}, String(t))); });
    function hit(ev, side) { const t = Au.when(ev), k = kit(), e = side ? PL : PR; Au.hit(side ? k.l : k.r, 0, .95, duo ? (side ? -.3 : .3) : 0); e.classList.add('on'); setTimeout(() => e.classList.remove('on'), 80); if (busy === 'tap') (side ? HL : HR).push((t - t0) * 1000); }
    K.keys = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; const c = e.code, side = duo && c === 'KeyF' ? 1 : c === 'KeyJ' || c === 'KeyF' || c === 'Space' && busy === 'tap' ? 0 : -1; if (side < 0 || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); if (!e.repeat) hit(e, side); };
    const clear = () => { st = {}; st2 = {}; mk = {}; mk2 = {}; HR = []; HL = []; graded = false; out.textContent = ''; };
    function end() { busy = ''; K.halt(); if (V1) V1.cursor(null); count(null); acting(); }
    function start(tap) {
      K.halt(); Au.on(); if (!Au.ready()) return K.toast('Tiếng trống đang tải, em đợi vài giây rồi bấm lại nhé.'); clear(); if (o.hide && o.shown) sc.classList.remove('veil'); paint(); busy = tap ? 'tap' : 'hear'; heard = true; acting(); const s = Au.spt(bpm), pre = M.bar < 20 ? 2 : 1, k = kit(), unit = M.sub || M.beat; let t = Au.now() + .3; Au.metro(p.meter, t, bpm, pre, 1, k.dem); t0 = t + pre * M.bar * s;
      if (S.set.bed) Au.bed(p.meter, t0, bpm, p.bars, 1, duo); if (!tap) { Au.beat(p.ev, t0, bpm, k.r, p.meter, 1, duo ? .3 : 0); if (duo) Au.beat(p.ev2, t0, bpm, k.l, p.meter, .95, -.3); }
      const stop = t0 + total * s + (tap ? .3 + off() / 1000 : .35), r = K.now(); let last = -1, bt = -99;
      (function f() { if (r !== K.now()) return; const q = (Au.now() - t0) / s, b = Math.floor((q + 1e-6) / unit); if (q < 0) { const c = ((b % (M.bar / unit)) + M.bar / unit) % (M.bar / unit) + 1; if (Au.now() >= t && b !== last) { last = b; count(c); } } else { if (last !== 'on') { last = 'on'; count(null); } if (!o.hide || graded) V1.cursor(Math.min(q, total)); } const g = Math.floor((q + 1e-6) / M.beat); if (g !== bt && Au.now() >= t) { bt = g; K.beat(((g % 4) + 4) % 4); } if (Au.now() < stop) requestAnimationFrame(f); else { end(); if (tap) grade(); else if (o.hide) tell('Nghe xong rồi. Nhẩm lại trong đầu một lượt, rồi bấm Gõ lại.'); } })();
      if (o.hide) tell(tap ? 'Đếm vào rồi gõ lại câu vừa nghe.' : 'Nghe và nhẩm theo, chưa gõ.');
    }
    const tell = t => { note.hidden = !t; note.textContent = t || ''; };
    function grade() {
      const ms = Au.spt(bpm) * 1000, R = [[p.ev, HR, st, mk, duo ? 'Phải' : ''], duo ? [p.ev2, HL, st2, mk2, 'Trái'] : null].filter(Boolean).map(([ev, H, a, b, name]) => { const W = T.sound(ev), r = Score.taps(W.map(e => e.t * ms), H.filter(x => x > -220), off()); r.dev.forEach((d, j) => { const i = W[j].is[0], z = d === null ? 'sai' : Math.abs(d) <= 50 ? 'dung' : Math.abs(d) <= 90 ? 'lech' : 'sai'; a[i] = z; if (z !== 'dung') b[i] = d === null ? 'thiếu' : d > 0 ? 'muộn' : 'sớm'; }); return { ev, W, r, name }; });
      const n = R.reduce((q, x) => q + x.W.length, 0), score = R.reduce((q, x) => q + x.r.score * x.W.length, 0) / n, dev = R.flatMap(x => x.r.dev.filter(d => d !== null)), bias = dev.length > 5 ? Score.med(dev) : 0, right = dev.filter(d => Math.abs(d) <= 50).length, tips = critic(p, R, bias), enough = bpm >= p.bpm * .795; graded = true; o.shown = true; sc.classList.remove('veil'); paint(); tell('');
      const praise = score >= 95 ? 'Chắc như thanh phách. Thầy chịu em rồi đấy.' : score >= 85 ? 'Rất đều. Giữ cảm giác này nhé.' : score >= 70 ? 'Đạt rồi. Còn vài chỗ gọt cho gọn.' : 'Chưa sao, tiết tấu là chuyện lặp lại cho quen tay.', L = [praise, ...tips]; if (!enough) L.push('Lần này em gõ chậm nên thầy chưa ghi điểm. Lên tới ' + K.tempo(p.meter, Math.ceil(p.bpm * .8)) + ' là được tính.'); else if (score < 60 && sp > .8) L.push('Hạ về mức Chậm, gõ sạch hai lượt rồi hãy tăng lên.'); else if (score >= 85 && bpm < p.bpm - 1) L.push('Giờ em tăng lên đúng tốc độ ' + K.tempo(p.meter, p.bpm) + '.');
      const extra = o.done ? o.done(score) : null; if (!o.done) { K.log('tt', p.lv || u.lv, score); if (enough) K.rec(o.id, score); } else K.save();
      const ln = h('div', { cls: 'lane' }); add(out, say([h('p', {}, h('b', {}, L[0])), L.length > 1 ? h('ul', {}, L.slice(1).map(x => h('li', {}, x))) : null].filter(Boolean), score >= 85 ? 'khen' : score >= 60 ? 'day' : 'nghi', { res: 1 }), extra ? h('p', { cls: 'sub' }, extra) : null, h('div', { cls: 'marks' }, mark(ten(score), 'điểm', 1), mark(right + '/' + n, 'nốt đúng phách'), mark(Math.abs(Math.round(bias)) < 8 ? 'Chuẩn' : Math.abs(Math.round(bias)) + ' ms', Math.abs(Math.round(bias)) < 8 ? 'so với phách' : bias > 0 ? 'muộn hơn phách' : 'sớm hơn phách'), mark(String(R.reduce((q, x) => q + x.r.extra, 0)), 'lần gõ thừa')), ln);
      lane(ln, p, R, bpm); if (Math.abs(bias) > 28 && dev.length > 5) add(out, h('div', { cls: 'row' }, btn('Bù độ trễ của máy', () => { S.set.tap = Math.round(off() + bias) || 1; K.save(); K.toast('Đã lưu mức bù ' + S.set.tap + ' ms. Em gõ lại để kiểm tra.'); }, 'sm'), h('span', { cls: 'sub' }, 'Chỉ bấm khi em chắc mình đúng phách mà lần nào cũng ' + (bias > 0 ? 'muộn' : 'sớm') + ', thường do loa hoặc tai nghe không dây.')));
      if (p.src) add(out, h('p', { cls: 'sub' }, 'Tiết tấu này trích từ ' + p.src + '.')); acting(); out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function acting() {
      acts.textContent = ''; if (busy) return add(acts, ibtn('stop', 'Dừng', () => { end(); tell(''); }, 'stop')); const again = graded ? 'Gõ lại lần nữa' : o.hide ? 'Gõ lại' : 'Bắt đầu gõ';
      add(acts, ibtn('play', heard && o.hide ? 'Nghe lại' : 'Nghe mẫu', () => start(false), o.hide && !heard ? 'go' : ''), ibtn('tt', again, () => heard ? start(true) : K.toast('Em nghe mẫu trước đã.'), heard && !(graded && o.next) ? 'go' : ''), o.next ? btn(o.nextLabel || 'Bài tiếp theo', o.next, graded ? 'go' : '') : null);
    }
    const speeds = () => spd.replaceChildren(...(o.hide ? [] : [seg([[.65, 'Chậm'], [.8, 'Vừa'], [1, 'Đúng tốc độ']], sp, v => { sp = +v; bpm = Math.round(p.bpm * sp / 2) * 2; if (sp === 1) bpm = p.bpm; if (busy) end(); speeds(); tempo(); }, 'Tốc độ')])), lb = h('b', { cls: 'num' }), rg = h('input', { type: 'range', id: 'tt-bpm', min: 40, max: 132, step: 1, value: String(bpm), oninput: e => { bpm = +e.target.value; sp = 0; if (busy) end(); speeds(); tempo(); } }), tempo = () => { lb.textContent = K.tempo(p.meter, bpm); rg.value = String(bpm); };
    const keep = (k, f) => v => { S.set[k] = v; K.save(); if (f) f(); };
    const demo = () => { if (busy) end(); K.halt(); warm(); const k = kit(), t = Au.now() + .08; (duo ? [[0, 1], [.3, 0], [.6, 1], [.75, 0], [.9, 0]] : [[0, 0], [.3, 0], [.45, 0], [.6, 0]]).forEach(([x, l]) => Au.hit(l ? k.l : k.r, t + x, .95)); }, ks = h('select', { id: 'kit', 'aria-label': 'Tiếng gõ', onchange: () => { S.set.kit = ks.value; K.save(); demo(); } }, Object.entries(Drum.KITS).map(([k, x]) => h('option', { value: k, selected: k === Drum.id(S.set.kit) }, x.name))), vol = (k, bus, id, t, lo) => { const b = h('b', { cls: 'num' }, S.set[k] + '%'); return h('label', {}, h('span', {}, t, b), h('input', { type: 'range', id, min: lo, max: 160, step: 10, value: String(S.set[k]), oninput: e => { S.set[k] = +e.target.value; b.textContent = S.set[k] + '%'; Au.setVol({ [bus]: S.set[k] / 100 }); K.save(); }, onchange: () => { if (!busy) bus === 'go' ? demo() : Au.bed(p.meter, Au.now() + .08, bpm, 1); } })); };
    add(box, o.noTip || !p.tip ? null : say(p.tip, 'day'), h('div', { cls: 'row top' }, h('div', { cls: 'meta grow' }, h('b', {}, 'Nhịp ' + p.meter), h('span', {}, p.bars + ' ô nhịp'), h('span', {}, K.tempo(p.meter, p.bpm)), duo ? h('span', {}, 'Dòng trên: tay phải') : null), h('label', { cls: 'kit' }, ic('tt', 22), ks)), sc, pads, h('div', { cls: 'row bar2' }, acts, spd), note, /^rb:/.test(o.id || '') ? K.book('R', o.id.slice(3)) : null, out,
      h('details', { cls: 'tune2' }, h('summary', {}, 'Âm lượng, nhịp nền, tốc độ'), h('div', { cls: 'ctl' }, vol('volGo', 'go', 'vol-go', 'Tiếng gõ: ', 20), vol('volNen', 'nen', 'vol-nen', 'Nhịp nền và đếm: ', 0), h('label', {}, lb, rg)), h('div', { cls: 'ctl' }, chk('bed', 'Nhịp nền khi nghe và gõ', S.set.bed, keep('bed')), o.hide ? null : chk('syl', 'Hiện âm tiết dưới nốt', S.set.syl, keep('syl', paint)))));
    speeds(); tempo(); acting(); K.onDraw(sc, paint);
  };
  // ---------- Bốn câu nghe và gõ lại ----------
  function four(box, p, o) {
    const res = p.parts.map(() => null); let i = 0; const chips = h('div'), body = h('div');
    function show(k) { K.halt(); i = k; chips.replaceChildren(seg(p.parts.map((_, j) => [j, 'Câu ' + (j + 1) + (res[j] === null ? '' : ': ' + ten(res[j]))]), i, v => show(+v), 'Bốn câu')); body.textContent = ''; const more = res.findIndex((x, j) => x === null && j > k); K.rhythm(body, { ...p.parts[k], bpm: p.bpm, lv: p.lv }, { hide: true, noTip: true, done: s => { res[k] = Math.max(res[k] || 0, s); const all = res.every(x => x !== null), a = res.reduce((x, y) => x + (y || 0), 0) / 4; if (all) { K.log('tt', p.lv, a); K.rec(o.id, a); } later(); return all ? 'Đủ bốn câu, trung bình ' + ten(a) + ' điểm.' : 'Còn ' + res.filter(x => x === null).length + ' câu nữa.'; }, next: k < 3 ? () => show(more > 0 ? more : k + 1) : o.next, nextLabel: k < 3 ? 'Câu ' + ((more > 0 ? more : k + 1) + 1) : o.nextLabel }); }
    const later = () => chips.replaceChildren(seg(p.parts.map((_, j) => [j, 'Câu ' + (j + 1) + (res[j] === null ? '' : ': ' + ten(res[j]))]), i, v => show(+v), 'Bốn câu')); add(box, p.tip && !o.noTip ? say(p.tip, 'nghe') : null, chips, body); show(0);
  }
  // ---------- Nghe chọn hình ----------
  const sig = ev => T.sound(ev).map(e => e.t).join();
  function bars(lv) { const by = {}; for (let l = Math.max(1, lv - 3); l <= lv; l++) window.rhySet(l).forEach(p => { if (p.ev2 || p.parts) return; const M = T.METERS[p.meter].bar; for (let a = 0; a < p.bars; a++) { const q = K.slice(p, a, a + 1); if (q.ev.some(e => e.x) || !q.ev.some(e => !e.r) || (p.ev.filter(e => e.t < a * M).pop() || {}).tie || q.ev.reduce((s, e) => s + e.d, 0) !== M) continue; const m = by[p.meter] = by[p.meter] || new Map(), s = sig(q.ev); if (!m.has(s)) m.set(s, q.ev); } }); return by; }
  K.pick = (box, lv) => {
    const by = bars(lv), MT = LEVELS[lv - 1].meters.filter(m => by[m] && by[m].size > 2), R = n => Math.floor(Math.random() * n); let q, ans, n = 0, ok = 0; const body = h('div'), msg = h('p', { cls: 'sub', role: 'status' }, 'Mười câu một lượt. Nghe bao nhiêu lần cũng được.'); Au.warm([Drum.kit(K.S.set.kit).r, Drum.kit(K.S.set.kit).dem, 'hat', 'kick']);
    const meters = MT.length ? MT : Object.keys(by).filter(m => by[m].size > 2), kit = () => Drum.kit(K.S.set.kit);
    function make() { const meter = meters[R(meters.length)], P = [...by[meter].values()], M = T.METERS[meter].bar, two = (a, b) => ({ sig: 0, mode: 'maj', clef: 'sol', meter, bars: 2, bpm: LEVELS[lv - 1].bpm, ev: [...a, ...b.map(e => ({ ...e, t: e.t + M }))] }), a = P[R(P.length)], b = P[R(P.length)], O = [two(a, b)], S = new Set([sig(O[0].ev)]); let g = 0; while (O.length < 3 && g++ < 200) { const c = P[R(P.length)], x = R(2) ? two(a, c) : two(c, b), s = sig(x.ev); if (!S.has(s)) { S.add(s); O.push(x); } } const t = O[0]; O.sort(() => Math.random() - .5); return { t, O, meter }; }
    const play = p => { K.halt(); const t = Au.now() + .15, M = T.METERS[p.meter].bar, s = Au.spt(p.bpm), pre = M < 20 ? 2 : 1; Au.metro(p.meter, t, p.bpm, pre, 1, kit().dem); if (K.S.set.bed) Au.bed(p.meter, t + pre * M * s, p.bpm, 2, 1); Au.beat(p.ev, t + pre * M * s, p.bpm, kit().r, p.meter); };
    function next(auto) { q = make(); ans = false; body.textContent = ''; const B = q.O.map((x, i) => { const d = h('div'); return h('button', { type: 'button', 'aria-label': 'Hình ' + (i + 1) + ': ' + read(x.ev), onclick: e => pickd(x, e.currentTarget) }, d); }); add(body, h('h3', {}, 'Câu ' + (n + 1) + '. Em vừa nghe hình nào?'), h('div', { cls: 'row' }, ibtn('play', 'Nghe', () => play(q.t), 'go'), h('span', { cls: 'sub' }, 'Nhịp ' + q.meter + ', có đếm vào')), h('div', { cls: 'choices' }, B), h('div', { cls: 'row', id: 'pk-next' }));
      q.O.forEach((x, i) => K.onDraw(B[i].firstChild, () => Staff.draw(B[i].firstChild, x, { rhythm: true, syl: ans && K.S.set.syl ? K.syl(x.ev) : null }))); q.B = B; if (auto) play(q.t); }
    function pickd(x, b) { if (ans) return play(x); ans = true; n++; const good = x === q.t; if (good) ok++; q.O.forEach((y, i) => { if (y === q.t) q.B[i].classList.add('ok'); Staff.draw(q.B[i].firstChild, y, { rhythm: true, syl: K.syl(y.ev) }); }); if (!good) b.classList.add('no'); msg.textContent = (good ? 'Đúng rồi. ' : 'Chưa đúng, hình viền xanh mới là câu vừa nghe. ') + 'Bấm vào từng hình để nghe và so sánh. ' + ok + '/' + n + ' câu đúng.'; const nx = btn(n % 10 ? 'Câu tiếp theo' : 'Lượt mới', () => { if (n % 10 === 0) { n = 0; ok = 0; } next(true); }, 'go'); K.$('#pk-next').append(nx); if (n % 10 === 0) { K.log('tt', lv, ok * 10); msg.textContent = 'Xong mười câu, đúng ' + ok + '. ' + (ok >= 8 ? 'Tai em bắt tiết tấu tốt lắm.' : 'Nghe xong, thử đọc âm tiết thành tiếng rồi mới chọn.'); } nx.focus({ preventScroll: true }); }
    K.keys = null; add(box, say('Nghe tiếng gõ rồi chọn đúng hình nốt. Đọc thầm "ta, ti-ti" theo tiếng gõ thì dễ nhận ra hơn.', 'nghe'), body, msg); next();
  };
  // ---------- Trang Tiết tấu ----------
  const left = p => { const M = T.METERS[p.meter], ev = []; for (let t = 0; t < p.bars * M.bar; t += M.beat) ev.push({ n: { l: 6, a: 0, o: 4 }, d: M.beat, t }); return ev; };
  V.tt = m => {
    const u = K.S.ui, lv = u.lv, mode = ['bo', 'chon', 'sach', 'moi'].includes(u.ttm) ? u.ttm : 'bo', set = o => { Object.assign(u, o); K.save(); K.refresh(); }, w = h('div', { cls: 'wrap' }), b = h('div');
    K.stage(m, 'tt', { size: 'mid', title: 'Tiết tấu', pose: 'trong', say: 'Chân giữ phách, tay gõ, miệng đọc âm tiết. Ba việc cùng lúc thì tiết tấu mới vào người.' });
    add(m, K.skills('tt'), add(w, h('div', { cls: 'ctl' }, K.lvSel()), seg([['bo', 'Bài của chặng'], ['chon', 'Nghe chọn hình'], ['sach', 'Trong giáo trình'], ['moi', 'Bài mới']], mode, v => set({ ttm: v }), 'Dạng bài tiết tấu'), b));
    if (mode === 'bo') { const L = window.rhySet(lv), k = Math.max(1, Math.min(8, u.ttk || 1)), p = L[k - 1]; add(b, K.shelf(L.map(x => ({ n: x.k, id: x.id, t: 'Bài ' + x.k + ', ' + x.name })), p.id, x => set({ ttk: x.n })), h('h2', {}, p.name)); return K.rhythm(b, p, { id: p.id, next: () => { const e = k < 8 ? { ttk: k + 1 } : K.next(lv) ? { ttk: 1, lv: K.next(lv) } : { ttk: 1 }; Object.assign(u, e); K.save(); K.go('tt', true); scrollTo(0, 0); }, nextLabel: k < 8 ? 'Bài tiếp theo' : K.next(lv) ? 'Sang chặng ' + K.no(K.next(lv)) : 'Về bài 1' }); }
    if (mode === 'chon') return K.pick(b, lv);
    if (mode === 'sach') {
      const L = RL[lv] || [], cut = !!K.rhyCut(lv, 1, 4), cur = L.includes(u.ttn) ? u.ttn : u.ttn === 'trich' && cut ? 'trich' : L[0] || (cut ? 'trich' : null); if (!cur) return add(b, h('p', {}, 'Chặng này hai giáo trình không có bài tiết tấu riêng. Em dùng tám bài của chặng hoặc bài mới nhé.'));
      add(b, L.length ? h('p', { cls: 'sub' }, 'Số thứ tự theo Giáo trình Xướng âm.') : null, h('div', { cls: 'row' }, L.length ? K.shelf(L.map(n => ({ n, id: 'rb:' + n, t: 'Bài tập tiết tấu số ' + n })), 'rb:' + cur, x => set({ ttn: x.n })) : null), cut ? h('div', { cls: 'row' }, btn('Trích từ bài hát', () => set({ ttn: 'trich', rseed: K.seed() }), 'sm', { 'aria-pressed': String(cur === 'trich') })) : null);
      if (cur === 'trich') return K.rhythm(b, { ...K.rhyCut(lv, u.rseed || (u.rseed = K.seed()), 4), lv, tip: 'Bốn ô nhịp lấy từ một bài hát trong sách. Gõ sạch tiết tấu trước thì lúc hát chỉ còn lo cao độ.' }, { next: () => set({ rseed: K.seed() }), nextLabel: 'Câu khác' });
      const p = RHY.find(r => r.no === cur), i = L.indexOf(cur); return K.rhythm(b, { ...p, lv, tip: 'Bài trong giáo trình. Nhìn hết một lượt, tìm những ô giống nhau rồi mới gõ.' }, { id: 'rb:' + cur, next: L[i + 1] ? () => set({ ttn: L[i + 1] }) : null });
    }
    const n = [2, 4, 8].includes(+u.rbars) ? +u.rbars : 4, g = Gen.rhythm(lv, u.rseed || (u.rseed = K.seed()), n), p = { ...g, lv, bpm: Math.min(g.bpm, 84) }; if (u.rduo) p.ev2 = left(p);
    add(b, h('div', { cls: 'ctl' }, sel('rbars', 'Độ dài', [2, 4, 8].map(x => [x, x + ' ô nhịp']), n, v => set({ rbars: +v })), chk('rduo', 'Thêm tay trái giữ phách', u.rduo, v => set({ rduo: v })), u.rduo ? null : chk('rhide', 'Che nốt, nghe rồi gõ lại', u.rhide, v => set({ rhide: v }))));
    K.rhythm(b, p, { hide: !!u.rhide && !u.rduo, next: () => set({ rseed: K.seed() }), nextLabel: 'Bài khác' });
  };
})();
