// Tiết tấu: máy đếm nhịp giữ phách, người học chỉ gõ nốt. Mỗi nốt gõ đúng một cái; nốt dài thì để máy đếm cho đủ phách.
// Hai tiếng khác hẳn nhau: máy đếm kêu "tích" mảnh và cao, chỗ gõ là tiếng trống.
(function () {
  const { h, add, btn, ibtn, sel, chk, seg, svg, ic, say, mark, ten, V } = K, { T, Au, Score, Score2: Staff, Drum, Gen, RHY, LEVELS, drumhead } = window;
  const RL = { 1: [1, 2], 2: [3, 4], 3: [10], 4: [7, 8, 9], 6: [5, 6], 10: [11, 12, 13, 14, 15, 16, 17] }; K.rhyLv = no => +Object.keys(RL).find(l => RL[l].includes(no)) || 1;
  // đọc tên hình nốt cho người dùng trình đọc màn hình
  const TEN = { 72: 'tròn chấm dôi', 48: 'tròn', 36: 'trắng chấm dôi', 24: 'trắng', 18: 'đen chấm dôi', 12: 'đen', 9: 'móc đơn chấm dôi', 6: 'móc đơn', 4.5: 'móc kép chấm dôi', 4: 'chùm ba', 3: 'móc kép', 2: 'chùm ba móc kép', 1.5: 'móc tam' };
  const doc = ev => ev.filter(e => !e.x).map(e => (e.r ? 'lặng ' : '') + (TEN[e.d] || 'nốt') + (e.tie ? ' nối' : '')).join(', ');
  // số phách bằng chữ: 1,5 -> một phách rưỡi
  const SO = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai']; const soPhach = K.soPhach = n => (SO[Math.floor(n)] || String(Math.floor(n))) + ' phách' + (n % 1 ? ' rưỡi' : '');
  // chỉ giữ tiết tấu của một bài hát
  const flat = K.flat = q => ({ ...q, sig: 0, mode: 'maj', clef: 'sol', ev2: null, song: null, ev: q.ev.map(e => e.r ? e : { ...e, n: { l: 6, a: 0, o: 4 } }) });
  K.rhyCut = (lv, sd, n) => { const P = K.pool('rhy', lv, n, 1, (q, N) => !q.ev.some(e => e.x || e.tie || e.d < 3) && N.length >= n * 1.5 && new Set(q.ev.map(e => e.d + '' + !!e.r)).size > 1); if (P.length < 6) return null; const q = P[sd % P.length]; return { ...flat(q), from: q.from, src: K.srcOf(q), bpm: Math.min(q.bpm, 80) }; };

  // ---------- Nhận xét theo loại nốt ----------
  const CAT = K.CAT = {
    phach: ['Nốt đầu phách', 'Để tay rơi cùng lúc với tiếng máy đếm.'], nua: ['Nốt ở nửa sau phách', 'Gõ vào đúng giữa hai tiếng máy đếm.'], kep: ['Nốt móc kép', 'Mỗi tiếng máy chia bốn phần đều nhau. Tập ở mức Chậm trước.'],
    ba: ['Chùm ba', 'Mỗi tiếng máy gõ ba cái cách đều nhau.'], cham: ['Nốt đứng sau nốt chấm dôi', 'Chờ tiếng máy kế tiếp qua rồi mới gõ.'], lang: ['Nốt đứng sau dấu lặng', 'Máy vẫn đếm, tay nghỉ. Hết dấu lặng mới vào lại.'],
    dao: ['Nốt đảo phách', 'Gõ xong thì giữ, tiếng máy kêu giữa chừng không gõ theo.'], tam: ['Móc đơn trong nhịp phách ba', 'Mỗi tiếng máy là một móc đơn. Bám tiếng đầu mỗi nhóm ba.']
  };
  function catOf(p, ev, W, j) {
    const e = W[j], pv = W[j - 1], six = /8$/.test(p.meter), B = six ? 18 : 12, q = e.t % B, before = ev[e.is[0] - 1];
    if (q && e.t + e.d > (Math.floor(e.t / B) + 1) * B && e.d > 3) return 'dao'; if (e.d === 4 || e.d === 2 || q % 3) return 'ba'; if (before && before.r && !before.x) return 'lang'; if (pv && [9, 18, 36].includes(pv.d) && !(six && pv.d >= 18)) return 'cham';
    if (e.t % 6 === 3 || e.d === 3) return 'kep'; if (!q) return 'phach'; return six ? 'tam' : 'nua';
  }
  // r: kết quả ghép lần gõ với nốt, ms: độ dài một đơn vị; trả về [các câu nhận xét, có gõ lặp trong nốt dài không]
  function critic(p, W, r, ms, bias) {
    const by = {}, L = [], S = K.S, n = W.length, miss = r.dev.filter(d => d === null).length, G = r.dev.filter(d => d !== null), k = Math.floor(G.length / 3), dr = k > 1 ? Score.med(G.slice(-k)) - Score.med(G.slice(0, k)) : 0;
    r.dev.forEach((d, j) => { const c = catOf(p, p.ev, W, j), b = by[c] = by[c] || { n: 0, miss: 0, d: [], loss: 0 }; b.n++; if (d === null) { b.miss++; b.loss += 1; } else { b.d.push(d - bias); const a = Math.abs(d - bias); b.loss += a <= 50 ? 0 : a <= 90 ? .4 : .8; } });
    Object.entries(by).forEach(([c, b]) => { const q = S.rhy[c] = S.rhy[c] || { ok: 0, n: 0 }; q.n += b.n; q.ok += b.n - Math.ceil(b.loss); });
    // gõ thêm trong lúc nốt dài đang ngân: lỗi hay gặp nhất khi mới tập
    const U = Au.phach(p.meter), dai = W.filter(e => e.d >= 2 * U && r.more.some(x => x / ms > e.t && x / ms < e.t + e.d - U / 2)).sort((a, b) => b.d - a.d)[0];
    if (dai) L.push('Nốt ' + (TEN[dai.d] || 'dài') + ' ngân ' + soPhach(dai.d / U) + ' nhưng chỉ gõ một cái lúc vào. Các phách sau để máy đếm, tay giữ yên.');
    if (miss > n * .6) L.push('Thầy nghe được rất ít lần gõ. Em nghe mẫu thêm một lượt, rồi gõ theo ở mức Chậm.');
    else Object.entries(by).filter(([, b]) => b.loss / b.n > .24 && b.loss >= .8).sort((a, b) => b[1].loss - a[1].loss).slice(0, 2).forEach(([c, b]) => { const m = b.d.length ? Score.med(b.d) : 0, [t, tip] = CAT[c]; L.push(b.miss >= b.n / 2 ? t + ': bỏ sót ' + b.miss + '/' + b.n + ' lần. ' + tip : Math.abs(m) > 28 ? t + ' vào ' + (m > 0 ? 'muộn' : 'sớm') + ' khoảng ' + Math.round(Math.abs(m)) + ' ms. ' + tip : t + ' chưa đều, lúc sớm lúc muộn. ' + tip); });
    if (r.extra > 1 && !dai) L.push('Có ' + r.extra + ' lần gõ thừa. Gặp dấu lặng hoặc nốt ngân thì để tay yên.');
    if (Math.abs(dr) > 45 && L.length < 3) L.push(dr < 0 ? 'Càng về cuối em càng chạy. Nghe tiếng máy, đừng để tay dẫn.' : 'Càng về cuối em càng chậm lại. Giữ sức đều đến ô nhịp cuối.'); return [L, !!dai];
  }

  // ---------- Biểu đồ từng lần gõ ----------
  function lane(box, p, W, r, ms) {
    const draw = () => {
      const w = Math.max(280, box.clientWidth), M = T.METERS[p.meter].bar, per = Math.max(1, Math.min(p.bars, w < 560 ? 4 : 8)), rows = Math.ceil(p.bars / per), L = 50, H = 84, mid = 42, Y = d => mid + Math.max(-34, Math.min(34, d / 130 * 34)); let s = '';
      for (let k = 0; k < rows; k++) {
        const a = k * per * M, b = Math.min(p.bars * M, a + per * M), X = t => L + (t - a) / (per * M) * (w - L - 10) + 8; s += `<g transform="translate(0 ${k * H})"><rect x="${L}" y="${Y(-50)}" width="${X(b) - L}" height="${Y(50) - Y(-50)}" fill="var(--good)" opacity=".16"/><line x1="${L}" x2="${X(b)}" y1="${mid}" y2="${mid}" stroke="var(--staff)" stroke-width="1.500"/><text x="0" y="16">sớm</text><text x="0" y="76">muộn</text>`;
        for (let t = a; t <= b; t += M) s += `<line x1="${X(t) - 6}" x2="${X(t) - 6}" y1="6" y2="78" stroke="var(--line)" stroke-width="1.500"/>`;
        W.forEach((e, j) => { if (e.t < a || e.t >= b) return; const d = r.dev[j], x = X(e.t); if (d === null) s += `<path d="M${x - 5} ${mid - 5}l10 10m0 -10l-10 10" stroke="var(--bad)" stroke-width="2.600" stroke-linecap="round"/>`; else { const c = Math.abs(d) <= 50 ? 'good' : Math.abs(d) <= 90 ? 'warn' : 'bad'; s += `<line x1="${x}" x2="${x}" y1="${mid}" y2="${Y(d)}" stroke="var(--${c})" stroke-width="2"/><circle cx="${x}" cy="${Y(d)}" r="5" fill="var(--${c})"/>`; } });
        r.more.forEach(x0 => { const t = x0 / ms; if (t >= a - 1 && t < b) s += `<circle cx="${Math.max(L, X(t))}" cy="${mid}" r="4" fill="none" stroke="var(--bad)" stroke-width="2"/>`; }); s += '</g>';
      }
      const good = r.dev.filter(d => d !== null && Math.abs(d) <= 50).length, miss = r.dev.filter(d => d === null).length;
      box.innerHTML = `<p class="cap">Mỗi chấm là một lần gõ. Trong dải xanh là đúng phách, cao hơn là sớm, thấp hơn là muộn${miss ? ', dấu nhân là bỏ sót' : ''}${r.extra ? ', vòng tròn rỗng là gõ thừa' : ''}.</p><svg width="${w}" height="${rows * H}" role="img" aria-label="Đúng phách ${good} trên ${W.length} nốt, bỏ sót ${miss}, gõ thừa ${r.extra}">${s}</svg>`;
    }; K.onDraw(box, draw);
  }

  // ---------- Đèn máy đếm: mỗi đèn là một phách, sáng cùng lúc với tiếng máy ----------
  function dem(meter) {
    const n = T.METERS[meter].bar / Au.phach(meter), L = Array.from({ length: n }, (_, i) => h('i', {}, String(i + 1))), el = h('div', { cls: 'may' + (n > 6 ? ' nhieu' : ''), role: 'img', 'aria-label': 'Máy đếm nhịp, ' + n + ' phách một ô' }, L); let c = -1;
    return { el, set(i) { if (i === c) return; if (L[c]) L[c].classList.remove('on'); if (L[c = i]) L[c].classList.add('on'); } };
  }
  // nghe thử cho ra hai tiếng: máy đếm bốn phách, trống gõ nốt trắng rồi ba nốt ngắn
  K.thuKit = k => { K.halt(); const r = Drum.kit(k).r, t = Au.now() + .1; Au.metro('4/4', t, 100, 1); [0, 1.2, 1.5, 1.8].forEach(x => Au.hit(r, t + x, .95)); };

  // ---------- Bộ gõ: mặt trống, nghe mẫu, bắt đầu gõ, chấm ----------
  // o: {id, next, nextLabel, hide: nghe rồi gõ lại, done(điểm) -> chữ, noTip, toc: chỗ nhớ mức tốc độ, khi nằm trong phần Thẩm âm}
  K.rhythm = (box, p, o = {}) => {
    if (p.parts) return four(box, p, o);
    const S = K.S, u = S.ui, M = T.METERS[p.meter].bar, U = Au.phach(p.meter), per = M / U, total = p.bars * M, W = T.sound(p.ev); const mucGo = () => o.toc ? (K.MUC.find(x => Math.round(p.bpm * x[0]) === bpm) || [0])[0] : 1, nho = luu => { if (!o.toc) return; u[o.toc] = bpm / p.bpm; if (luu) K.save(); }; let bpm = o.toc ? K.tocDo(o.toc, p.bpm) : p.bpm, sp = mucGo(), st = {}, mk = {}, Vw, H = [], xong = {}, t0 = 0, ms = 1, busy = '', heard = !o.hide, graded = false;
    const kit = () => Drum.kit(S.set.kit).r, warm = () => Au.warm(Drum.tieng(S.set.kit)), off = () => S.set.tap || Au.lag(), che = () => o.hide && !o.shown; warm();
    const sc = h('div', { cls: che() ? 'veil' : '' }), out = h('div'), acts = h('div', { cls: 'row' }), spd = h('div'), note = h('p', { cls: 'sub bao', role: 'status', hidden: !o.hide }), cap = h('p', { cls: 'sub' }, 'Số đậm và dấu chấm là chỗ gõ. Số nhạt thì để máy đếm.'), nhip = h('span', { cls: 'num' }), may = dem(p.meter);
    const paint = () => { Vw = Staff.draw(sc, p, { rhythm: true, st, marks: mk, so: S.set.so ? U : 0 }); cap.hidden = !S.set.so || che(); };
    // mặt trống
    const lb = h('span', { cls: 'lb' }), ten0 = () => lb.replaceChildren(h('b', {}, 'Gõ vào đây'), h('small', {}, 'hoặc phím cách')), pad = h('button', { type: 'button', cls: 'pad', onpointerdown: e => { e.preventDefault(); hit(e); }, onclick: e => { if (!e.detail) hit(e); }, oncontextmenu: e => e.preventDefault() }, svg(drumhead('#FF8E86', '#E2565C')), lb), pads = h('div', { cls: 'pads' }, pad); ten0();
    const count = n => { if (pad.classList.toggle('cnt', n !== null)) lb.replaceChildren(h('b', {}, String(n))); else ten0(); };
    function hit(e) {
      const t = Au.when(e); Au.hit(kit(), 0, 1); pad.classList.add('on'); setTimeout(() => pad.classList.remove('on'), 80); if (busy !== 'tap') return; const x = (t - t0) * 1000; H.push(x); if (che() || x - off() < -200) return;
      // báo ngay: nốt vừa gõ trúng sáng lên, gõ thừa thì hiện vòng rỗng
      const y = x - off(), A = W.map(w => w.t * ms); let b = -1; A.forEach((a, j) => { if (!xong[j] && Math.abs(y - a) <= Score.near(A, j) && (b < 0 || Math.abs(y - a) < Math.abs(y - A[b]))) b = j; }); if (b < 0) return Vw.thua(y / ms); xong[b] = 1; Vw.quang(W[b].is[0], muc(y - A[b]));
    }
    const muc = d => Math.abs(d) <= 50 ? 'dung' : Math.abs(d) <= 90 ? 'lech' : 'sai';
    K.keys = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; if (!(e.code === 'KeyJ' || e.code === 'KeyF' || e.code === 'Space' && busy === 'tap') || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); if (!e.repeat) hit(e); };
    const clear = () => { st = {}; mk = {}; H = []; xong = {}; graded = false; out.textContent = ''; }, tell = t => { note.textContent = t || ''; };
    function end() { busy = ''; K.halt(); if (Vw) { Vw.cursor(null); Vw.phach(-1); Vw.quang(-1); } may.set(-1); count(null); pads.classList.remove('dinh'); acting(); }
    function start(tap) {
      K.halt(); Au.on(); if (!Au.ready()) return K.toast('Tiếng trống đang tải, em đợi vài giây rồi bấm lại nhé.'); clear(); if (!che()) sc.classList.remove('veil'); paint(); busy = tap ? 'tap' : 'hear'; heard = true; pads.classList.add('dinh'); acting();
      const s = Au.spt(bpm), pre = Au.vao(p.meter, bpm), t = Au.now() + .35, xem = !che(); t0 = t + pre * M * s; ms = s * 1000; Au.metro(p.meter, t, bpm, pre + (S.set.bed ? p.bars : 0)); if (!tap) Au.beat(p.ev, t0, bpm, kit(), p.meter);
      const stop = t0 + total * s + (tap ? .3 + off() / 1000 : .35), r = K.now(); let last = null, y0 = Vw.cursor(0), ngan = -1; if (!xem) Vw.cursor(null); K.eye(Vw, sc, y0, acts.offsetHeight + 4, pads.getBoundingClientRect().top - 4);
      (function f() {
        if (r !== K.now()) return; const now = Au.now(), q = (now - t0) / s, c = Math.floor((q + 1e-6) / U);
        // mỗi tiếng máy: một đèn, một số dưới nốt, một cái gật đầu của thầy
        if (c !== last && now >= t) { last = c; const i = ((c % per) + per) % per, chay = c < p.bars * per && (q < 0 || S.set.bed); may.set(chay ? i : -1); K.beat(chay ? i % 4 : null); count(q < 0 ? i + 1 : null); if (xem) Vw.phach(q >= 0 && chay ? c : -1); }
        if (xem && q >= 0) { const y = Vw.cursor(Math.min(q, total)); if (y !== y0) K.eye(Vw, sc, y0 = y, acts.offsetHeight + 4, pads.getBoundingClientRect().top - 4); if (!tap) { let j = -1; W.forEach((e, k) => { if (q >= e.t && q < e.t + e.d) j = k; }); if (j !== ngan) { ngan = j; Vw.quang(j < 0 ? -1 : W[j].is[0], 'hot'); } } }
        if (now < stop) requestAnimationFrame(f); else { end(); if (tap) grade(); else if (o.hide) tell('Nghe xong rồi. Nhẩm lại trong đầu một lượt, rồi bấm Gõ lại.'); }
      })();
      if (o.hide) tell(tap ? 'Chờ máy đếm vào rồi gõ lại câu vừa nghe.' : 'Nghe và nhẩm theo, chưa gõ.');
    }
    function grade() {
      const r = Score.taps(W.map(e => e.t * ms), H.filter(x => x > -220), off()), n = W.length, dev = r.dev.filter(d => d !== null), bias = dev.length > 5 ? Score.med(dev) : 0, right = dev.filter(d => Math.abs(d) <= 50).length, score = r.score;
      r.dev.forEach((d, j) => { const i = W[j].is[0], z = d === null ? 'sai' : muc(d); st[i] = z; if (z !== 'dung') mk[i] = d === null ? 'thiếu' : d > 0 ? 'muộn' : 'sớm'; });
      const [tips, lap] = critic(p, W, r, ms, bias), enough = bpm >= p.bpm * .795; graded = true; o.shown = true; sc.classList.remove('veil'); paint(); r.more.forEach(x => Vw.thua(x / ms)); tell('');
      const L = [score >= 95 ? 'Chắc như máy đếm. Thầy chịu em rồi đấy.' : score >= 85 ? 'Rất đều. Giữ cảm giác này nhé.' : score >= 70 ? 'Đạt rồi. Còn vài chỗ gọt cho gọn.' : 'Chưa sao, tiết tấu là chuyện lặp lại cho quen tay.', ...tips]; if (Math.abs(bias) > 40) L.push('Lần nào em cũng vào ' + (bias > 0 ? 'muộn' : 'sớm') + ' khoảng ' + Math.round(Math.abs(bias)) + ' ms. ' + (bias > 0 ? 'Để tay rơi cùng lúc với tiếng máy, đừng nghe xong mới gõ.' : 'Chờ tiếng máy, đừng đoán trước.')); if (!enough && !o.toc) L.push('Lần này em gõ chậm nên thầy chưa ghi điểm. Lên tới ' + K.tempo(p.meter, Math.ceil(p.bpm * .8)) + ' là được tính.'); else if (score < 60 && sp > .8 && !lap) L.push('Hạ về mức Chậm, gõ sạch hai lượt rồi hãy tăng lên.'); else if (score >= 85 && bpm < p.bpm - 1) L.push('Giờ em tăng lên đúng tốc độ ' + K.tempo(p.meter, p.bpm) + '.');
      const extra = o.done ? o.done(score) : null; if (!o.done) { K.log('tt', p.lv || u.lv, score); if (enough) K.rec(o.id, score); } else K.save();
      const ln = h('div', { cls: 'lane' }), lech = Math.abs(Math.round(bias)); add(out, say([h('p', {}, h('b', {}, L[0])), L.length > 1 ? h('ul', {}, L.slice(1).map(x => h('li', {}, x))) : null].filter(Boolean), score >= 85 ? 'khen' : score >= 60 ? 'day' : 'nghi', { res: 1 }), extra ? h('p', { cls: 'sub' }, extra) : null,
        h('div', { cls: 'marks' }, mark(ten(score), 'điểm', 1), mark(right + '/' + n, 'nốt đúng phách'), mark(lech < 8 ? 'Chuẩn' : lech + ' ms', lech < 8 ? 'so với phách' : bias > 0 ? 'muộn hơn phách' : 'sớm hơn phách'), mark(String(r.extra), 'lần gõ thừa')), h('details', { cls: 'tune2' }, h('summary', {}, 'Xem từng lần gõ sớm hay muộn'), ln)); lane(ln, p, W, r, ms);
      if (Math.abs(bias) > 28 && dev.length > 5) add(out, h('div', { cls: 'row' }, btn('Bù độ trễ của máy', () => { S.set.tap = Math.round(off() + bias) || 1; K.save(); K.toast('Đã lưu mức bù ' + S.set.tap + ' ms. Em gõ lại để kiểm tra.'); }, 'sm'), h('span', { cls: 'sub' }, 'Chỉ bấm khi em chắc mình đúng phách mà lần nào cũng ' + (bias > 0 ? 'muộn' : 'sớm') + ', thường do loa hoặc tai nghe không dây.')));
      if (p.src) add(out, h('p', { cls: 'sub' }, 'Tiết tấu này trích từ ' + p.src + '.')); acting(); out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function acting() {
      if (busy) return K.hang(acts, true, ibtn('stop', 'Dừng', () => { end(); tell(''); acts.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'stop'), may.el); K.hang(acts, false);
      add(acts, ibtn('play', heard && o.hide ? 'Nghe lại' : 'Nghe mẫu', () => start(false), o.hide && !heard ? 'go' : ''), ibtn('tt', graded ? 'Gõ lại lần nữa' : o.hide ? 'Gõ lại' : 'Bắt đầu gõ', () => heard ? start(true) : K.toast('Em nghe mẫu trước đã.'), heard && !(graded && o.next) ? 'go' : ''), o.next ? btn(o.nextLabel || 'Bài tiếp theo', o.next, graded ? 'go' : '') : null);
    }
    const rg = h('input', { type: 'range', id: 'tt-bpm', 'aria-label': 'Tốc độ máy đếm', min: 40, max: 132, step: 1, value: String(bpm), oninput: e => { bpm = +e.target.value; sp = 0; nho(); if (busy) end(); speeds(); }, onchange: () => nho(1) }), lt = h('b', { cls: 'num' });
    const speeds = () => { spd.replaceChildren(...(o.hide && !o.toc ? [] : [seg(K.MUC, sp, v => { sp = +v; bpm = sp === 1 ? p.bpm : o.toc ? Math.round(p.bpm * sp) : Math.round(p.bpm * sp / 2) * 2; if (o.toc) { u[o.toc] = sp; K.save(); } if (busy) end(); speeds(); }, 'Tốc độ')])); nhip.textContent = lt.textContent = K.tempo(p.meter, bpm); rg.value = String(bpm); };
    const keep = (k, f) => v => { S.set[k] = v; K.save(); if (f) f(); }, demo = () => { if (busy) end(); warm(); K.thuKit(S.set.kit); };
    const ks = h('select', { id: 'kit', 'aria-label': 'Tiếng gõ', onchange: () => { S.set.kit = ks.value; K.save(); demo(); } }, Object.entries(Drum.KITS).map(([k, x]) => h('option', { value: k, selected: k === Drum.id(S.set.kit) }, x.name)));
    const vol = (k, bus, id, t, lo) => { const b = h('b', { cls: 'num' }, S.set[k] + '%'); return h('label', {}, h('span', {}, t, b), h('input', { type: 'range', id, min: lo, max: 160, step: 10, value: String(S.set[k]), oninput: e => { S.set[k] = +e.target.value; b.textContent = S.set[k] + '%'; Au.setVol({ [bus]: S.set[k] / 100 }); K.save(); }, onchange: () => { if (!busy) demo(); } })); };
    add(box, o.noTip || !p.tip ? null : say(p.tip, 'day'), h('div', { cls: 'row top' }, h('div', { cls: 'meta grow' }, h('b', {}, 'Nhịp ' + p.meter), h('span', {}, p.bars + ' ô nhịp'), nhip), h('label', { cls: 'kit' }, ic('tt', 22), ks)), acts, note, sc, cap, pads, spd, /^rb:/.test(o.id || '') ? K.book('R', o.id.slice(3)) : null, out,
      h('details', { cls: 'tune2' }, h('summary', {}, 'Máy đếm nhịp, âm lượng, tốc độ'), h('div', { cls: 'ctl' }, vol('volNen', 'nen', 'vol-nen', 'Tiếng máy đếm: ', 0), vol('volGo', 'go', 'vol-go', 'Tiếng trống: ', 20), h('label', {}, h('span', {}, 'Tốc độ: ', lt), rg)), h('div', { cls: 'ctl' }, chk('bed', 'Máy đếm chạy suốt bài (tắt thì chỉ đếm vào)', S.set.bed, keep('bed')), chk('so', 'Hiện số phách dưới nốt', S.set.so, keep('so', () => { if (busy) end(); paint(); })))));
    speeds(); acting(); K.onDraw(sc, paint);
  };

  // ---------- Bốn câu nghe và gõ lại ----------
  function four(box, p, o) {
    const res = p.parts.map(() => null); let i = 0; const chips = h('div'), body = h('div'), later = () => chips.replaceChildren(seg(p.parts.map((_, j) => [j, 'Câu ' + (j + 1) + (res[j] === null ? '' : ': ' + ten(res[j]))]), i, v => show(+v), 'Bốn câu'));
    function show(k) { K.halt(); i = k; later(); body.textContent = ''; const more = res.findIndex((x, j) => x === null && j > k); K.rhythm(body, { ...p.parts[k], bpm: p.bpm, lv: p.lv }, { hide: true, noTip: true, done: s => { res[k] = Math.max(res[k] || 0, s); const all = res.every(x => x !== null), a = res.reduce((x, y) => x + (y || 0), 0) / 4; if (all) { K.log('tt', p.lv, a); K.rec(o.id, a); } later(); return all ? 'Đủ bốn câu, trung bình ' + ten(a) + ' điểm.' : 'Còn ' + res.filter(x => x === null).length + ' câu nữa.'; }, next: k < 3 ? () => show(more > 0 ? more : k + 1) : o.next, nextLabel: k < 3 ? 'Câu ' + ((more > 0 ? more : k + 1) + 1) : o.nextLabel }); }
    add(box, p.tip && !o.noTip ? say(p.tip, 'nghe') : null, chips, body); show(0);
  }

  // ---------- Nghe chọn hình ----------
  const sig = ev => T.sound(ev).map(e => e.t).join();
  function bars(lv) { const by = {}; for (let l = Math.max(1, lv - 3); l <= lv; l++) window.rhySet(l).forEach(p => { if (p.parts) return; const M = T.METERS[p.meter].bar; for (let a = 0; a < p.bars; a++) { const q = K.slice(p, a, a + 1); if (q.ev.some(e => e.x) || !q.ev.some(e => !e.r) || (p.ev.filter(e => e.t < a * M).pop() || {}).tie || q.ev.reduce((s, e) => s + e.d, 0) !== M) continue; const m = by[p.meter] = by[p.meter] || new Map(), s = sig(q.ev); if (!m.has(s)) m.set(s, q.ev); } }); return by; }
  K.pick = (box, lv) => {
    const by = bars(lv), MT = LEVELS[lv - 1].meters.filter(m => by[m] && by[m].size > 2), R = n => Math.floor(Math.random() * n); let q, ans, n = 0, ok = 0; const body = h('div'), msg = h('p', { cls: 'sub', role: 'status' }, 'Mười câu một lượt. Nghe bao nhiêu lần cũng được.'); Au.warm(Drum.tieng(K.S.set.kit));
    const meters = MT.length ? MT : Object.keys(by).filter(m => by[m].size > 2), ve = (d, x) => Staff.draw(d, x, { rhythm: true, so: K.S.set.so ? Au.phach(x.meter) : 0 });
    function make() { const meter = meters[R(meters.length)], P = [...by[meter].values()], M = T.METERS[meter].bar, two = (a, b) => ({ sig: 0, mode: 'maj', clef: 'sol', meter, bars: 2, bpm: LEVELS[lv - 1].bpm, ev: [...a, ...b.map(e => ({ ...e, t: e.t + M }))] }), a = P[R(P.length)], b = P[R(P.length)], O = [two(a, b)], S = new Set([sig(O[0].ev)]); let g = 0; while (O.length < 3 && g++ < 200) { const c = P[R(P.length)], x = R(2) ? two(a, c) : two(c, b), s = sig(x.ev); if (!S.has(s)) { S.add(s); O.push(x); } } const t = O[0]; O.sort(() => Math.random() - .5); return { t, O, meter }; }
    const play = p => { K.halt(); const t = Au.now() + .15, pre = Au.vao(p.meter, p.bpm); Au.metro(p.meter, t, p.bpm, pre + (K.S.set.bed ? p.bars : 0)); Au.beat(p.ev, t + pre * T.METERS[p.meter].bar * Au.spt(p.bpm), p.bpm, Drum.kit(K.S.set.kit).r, p.meter); };
    function next(auto) { q = make(); ans = false; body.textContent = ''; const B = q.O.map((x, i) => { const d = h('div'); return h('button', { type: 'button', 'aria-label': 'Hình ' + (i + 1) + ': ' + doc(x.ev), onclick: e => pickd(x, e.currentTarget) }, d); }); add(body, h('h3', {}, 'Câu ' + (n + 1) + '. Em vừa nghe hình nào?'), h('div', { cls: 'row' }, ibtn('play', 'Nghe', () => play(q.t), 'go'), h('span', { cls: 'sub' }, 'Nhịp ' + q.meter + ', có máy đếm vào')), h('div', { cls: 'choices' }, B), h('div', { cls: 'row', id: 'pk-next' }));
      q.O.forEach((x, i) => K.onDraw(B[i].firstChild, () => ve(B[i].firstChild, x))); q.B = B; if (auto) play(q.t); }
    function pickd(x, b) { if (ans) return play(x); ans = true; n++; const good = x === q.t; if (good) ok++; q.O.forEach((y, i) => { if (y === q.t) q.B[i].classList.add('ok'); }); if (!good) b.classList.add('no'); msg.textContent = (good ? 'Đúng rồi. ' : 'Chưa đúng, hình viền xanh mới là câu vừa nghe. ') + 'Bấm vào từng hình để nghe và so sánh. ' + ok + '/' + n + ' câu đúng.'; const nx = btn(n % 10 ? 'Câu tiếp theo' : 'Lượt mới', () => { if (n % 10 === 0) { n = 0; ok = 0; } next(true); }, 'go'); K.$('#pk-next').append(nx); if (n % 10 === 0) { K.log('tt', lv, ok * 10); msg.textContent = 'Xong mười câu, đúng ' + ok + '. ' + (ok >= 8 ? 'Tai em bắt tiết tấu tốt lắm.' : 'Lần sau nghe xem mỗi tiếng máy có mấy tiếng trống rồi mới chọn.'); } nx.focus({ preventScroll: true }); }
    K.keys = null; add(box, say('Nghe tiếng trống rồi chọn đúng hình nốt. Tiếng "tích" chỉ là máy đếm phách: nghe xem mỗi tiếng "tích" có mấy tiếng trống.', 'nghe'), body, msg); next();
  };

  // ---------- Trang Tiết tấu ----------
  V.tt = m => {
    const u = K.S.ui, lv = u.lv, mode = ['bo', 'chon', 'sach', 'moi'].includes(u.ttm) ? u.ttm : 'bo', set = o => { Object.assign(u, o); K.save(); K.refresh(); }, w = h('div', { cls: 'wrap' }), b = h('div');
    K.stage(m, 'tt', { size: 'mid', title: 'Tiết tấu', pose: 'trong', say: 'Máy đếm giữ phách, em chỉ lo gõ nốt. Mỗi nốt một cái, nốt dài thì để máy đếm cho đủ.' });
    add(m, K.skills('tt'), add(w, h('div', { cls: 'ctl' }, K.lvSel()), seg([['bo', 'Bài của chặng'], ['chon', 'Nghe chọn hình'], ['sach', 'Trong giáo trình'], ['moi', 'Bài mới']], mode, v => set({ ttm: v }), 'Dạng bài tiết tấu'), b));
    if (mode === 'bo') { const L = window.rhySet(lv), k = Math.max(1, Math.min(8, u.ttk || 1)), p = L[k - 1]; add(b, K.shelf(L.map(x => ({ n: x.k, id: x.id, t: 'Bài ' + x.k + ', ' + x.name })), p.id, x => set({ ttk: x.n })), h('h2', {}, p.name)); return K.rhythm(b, p, { id: p.id, next: () => { const e = k < 8 ? { ttk: k + 1 } : K.next(lv) ? { ttk: 1, lv: K.next(lv) } : { ttk: 1 }; Object.assign(u, e); K.save(); K.go('tt', true); scrollTo(0, 0); }, nextLabel: k < 8 ? 'Bài tiếp theo' : K.next(lv) ? 'Sang chặng ' + K.no(K.next(lv)) : 'Về bài 1' }); }
    if (mode === 'chon') return K.pick(b, lv);
    if (mode === 'sach') {
      const L = RL[lv] || [], cut = !!K.rhyCut(lv, 1, 4), cur = L.includes(u.ttn) ? u.ttn : u.ttn === 'trich' && cut ? 'trich' : L[0] || (cut ? 'trich' : null); if (!cur) return add(b, h('p', {}, 'Chặng này hai giáo trình không có bài tiết tấu riêng. Em dùng tám bài của chặng hoặc bài mới nhé.'));
      add(b, L.length ? h('p', { cls: 'sub' }, 'Số thứ tự theo Giáo trình Xướng âm.') : null, h('div', { cls: 'row' }, L.length ? K.shelf(L.map(n => ({ n, id: 'rb:' + n, t: 'Bài tập tiết tấu số ' + n })), 'rb:' + cur, x => set({ ttn: x.n })) : null), cut ? h('div', { cls: 'row' }, btn('Trích từ bài hát', () => set({ ttn: 'trich', rseed: K.seed() }), 'sm', { 'aria-pressed': String(cur === 'trich') })) : null);
      if (cur === 'trich') return K.rhythm(b, { ...K.rhyCut(lv, u.rseed || (u.rseed = K.seed()), 4), lv, tip: 'Bốn ô nhịp lấy từ một bài hát trong sách. Gõ sạch tiết tấu trước thì lúc hát chỉ còn lo cao độ.' }, { next: () => set({ rseed: K.seed() }), nextLabel: 'Câu khác' });
      const p = RHY.find(r => r.no === cur), i = L.indexOf(cur); return K.rhythm(b, { ...p, lv, tip: 'Bài trong giáo trình. Nhìn hết một lượt, tìm những ô giống nhau rồi mới gõ.' }, { id: 'rb:' + cur, next: L[i + 1] ? () => set({ ttn: L[i + 1] }) : null });
    }
    const n = [2, 4, 8].includes(+u.rbars) ? +u.rbars : 4, g = Gen.rhythm(lv, u.rseed || (u.rseed = K.seed()), n), p = { ...g, lv, bpm: Math.min(g.bpm, 84) };
    add(b, h('div', { cls: 'ctl' }, sel('rbars', 'Độ dài', [2, 4, 8].map(x => [x, x + ' ô nhịp']), n, v => set({ rbars: +v })), chk('rhide', 'Che nốt, nghe rồi gõ lại', u.rhide, v => set({ rhide: v }))));
    K.rhythm(b, p, { hide: !!u.rhide, next: () => set({ rseed: K.seed() }), nextLabel: 'Bài khác' });
  };
})();
