// Lõi của app: lưu trữ, dựng phần tử, sổ điểm từng bài tập, buổi học và điều hướng. Các màn hình nằm trong view-*.js.
(function () {
  const W = window, { T, Au, Gen, LEVELS, LESSONS, ORDER, SONGS, BOOK, RX, kin, scene, icon, disc } = W, K = W.K = { V: {} };
  const $ = K.$ = (s, r = document) => r.querySelector(s);

  // ---------- Lưu trữ: luôn nằm trên máy người học; có đăng nhập thì cloud.js đồng bộ thêm ----------
  const DEF = {
    v: 0, set: { tol: 'luyen', ref: 'abs', en: false, lat: 90, tap: 0, prof: 0, dau: 0, oct: 0, kit: 'jazz', bed: true, so: true, volGo: 100, volNen: 100, volDan: 100, mic: '' },
    ui: { tab: 'home', lv: 1, open: null, ses: null, at: 0, sk: 'tt', lym: 'bai', ttm: 'bo', ttk: 1, xam: 'sach', gk: 'gam', gi: 0, tam: 'cau', ck: 'cn', ci: 1, nghe: 'hat', tocTa: 1, tocGa: 1, metTa: false, metGa: false, metN: false, de: 1, gaf: 'bo', gak: 1, bpms: {}, bars: 8, clef: 'sol', seed: 2, met: true, form: 'don', dir: 'rand', ban: 'chang', dau: 0, dk: 0, loc: 'chang', gt: '', gtp: {}, gtl: '' },
    me: { name: '', date: '', from: 1, per: 5, acc: 7, set: false }, ex: {}, rhy: {}, hist: [], iv: {}, ear: {}, done: {}, song: {}, de: {}, fin: {}, mine: [], draft: null
  };
  let S = structuredClone(DEF); const KEY = 'ky-xuong-am';
  function merge(o) { for (const k in DEF) if (o[k] !== undefined && o[k] !== null) S[k] = Array.isArray(DEF[k]) ? (Array.isArray(o[k]) ? o[k] : []) : typeof DEF[k] === 'object' && DEF[k] ? { ...DEF[k], ...o[k] } : o[k]; delete S.set.sach; delete S.set.syl; /* mã mở sách và âm tiết của bản cũ, nay không dùng */ if (S.ui.cham) S.ui.tocTa = .8; delete S.ui.cham; /* ô Chậm lại của bản cũ, nay là các mức tốc độ */ }
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }, save = K.save = () => { write(); if (K.onsave) K.onsave(); };
  // nhận bản đã gộp từ nhiều máy; đổi sang tiến độ của tài khoản khác (giữ cài đặt riêng của máy)
  K.adopt = P => { P = structuredClone(P); for (const k of ['ex', 'rhy', 'iv', 'ear', 'hist', 'done', 'song', 'de', 'fin', 'mine']) if (P[k]) S[k] = P[k]; Object.assign(S.me, P.me); Object.assign(S.set, P.set); write(); };
  K.swap = o => { const { lat, tap, volGo, volNen, volDan, mic } = S.set, v = S.v; S = structuredClone(DEF); if (o) merge(o); else S.v = v; Object.assign(S.set, { lat, tap, volGo, volNen, volDan, mic }); upgrade(); write(); };
  const day = K.day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dayNo = s => Math.round(new Date(s + 'T12:00:00').getTime() / 864e5);
  // tiến độ của bản cũ (bài hát, đề, bước học) chuyển sang sổ điểm chung, không bỏ mất dữ liệu gốc
  function upgrade() {
    if (S.v >= 7) return; if (S.v < 6) up6(); // bài thẩm âm câu nhạc thêm vào sau: buổi nào đã xong thì vẫn tính là xong
    for (let l = 1; l <= 15; l++) for (let i = 0; i < 4; i++) { const a = K.ses(l, i).ids.filter(x => !/^(nn|cn|dn):/.test(x)); if (a.every(x => st(x)) && a.filter(x => st(x) === 'ok').length >= a.length * .75) S.fin[l + ':' + i] = 1; }
    S.ui.tam = 'cau'; S.v = 7; save();
  }
  function up6() {
    const put = (id, b) => { if (b > 0 && !S.ex[id]) S.ex[id] = { b: Math.round(b), s: Math.round(b), d: (S.hist[S.hist.length - 1] || {}).d || day(), n: 1 }; };
    for (const k in S.song) put('xa:' + k, S.song[k]); for (const k in S.de) put('ta:' + k, S.de[k]);
    for (const k in S.done) { const [lv, st] = k.split(':'), v = S.done[k]; if (st === 'lt') put('ly:' + lv + ':doc', 100); else if (st === 'tt') put('tt:' + lv + '.1', v); else if (st === 'gam') put('gam:' + lv + ':gam:0', v); else if (st === 'ga') put('ga:' + lv + '.1', v); }
    if (!K.V[S.ui.tab]) { S.ui.tab = 'home'; S.ui.open = null; }
  }
  K.load = o => { if (o) merge(o); upgrade(); K.vol(); }; K.boot = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) merge(o); } catch (e) { } upgrade(); };
  K.book = () => null; // hình trang sách, có khi nạp book.js
  Object.defineProperty(K, 'S', { get: () => S }); K.dump = () => JSON.stringify(S);
  K.log = (k, lv, s) => { S.hist.push({ d: day(), k, lv, s: Math.round(s) }); if (S.hist.length > 4000) S.hist.shift(); save(); };

  // ---------- Dựng phần tử ----------
  const h = K.h = (tag, a = {}, ...kids) => { const e = document.createElement(tag); for (const k in a) { const v = a[k]; if (v === null || v === undefined || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'cls') e.className = v; else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v); } return add(e, ...kids); };
  const add = K.add = (e, ...k) => (e.append(...k.flat(3).filter(x => x !== null && x !== undefined && x !== false)), e);
  const svg = K.svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstElementChild; }, ic = K.ic = (n, z = 22) => svg(icon(n, z));
  const btn = K.btn = (t, f, c = '', a = {}) => h('button', { type: 'button', cls: 'btn ' + c, onclick: f, ...a }, t);
  K.ibtn = (i, t, f, c = '', a = {}) => btn([ic(i, 20), t], f, c, a);
  // Đưa dòng nhạc đang đọc (tung độ y trong khuông sc) vào khoảng nhìn từ a tới z. Chỉ cuộn khi dòng kế tiếp sắp khuất, và cuộn thì đưa dòng đang đọc lên đầu,
  // nên đọc được nhiều dòng liền mà màn hình đứng yên
  K.eye = (Vw, sc, y, a, z) => {
    const R = Vw.rows, n = R.length - 1, i = Math.max(0, R.findIndex(r => r[0] === y)), o = sc.getBoundingClientRect().top, top = o + R[i][0];
    const d = top < a ? top - a : o + R[Math.min(i + 1, n)][1] > z ? Math.min(top - a, o + R[n][1] - z) : 0; if (Math.abs(d) > 4) scrollBy({ top: d, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  // mép dưới của khoảng nhìn: nằm trên thanh điều hướng và thanh của buổi học
  K.san = () => Math.min(...['#rail', '.foot'].map(q => { const e = $(q), t = e ? e.getBoundingClientRect().top : 0; return t > 0 ? t : innerHeight; }));
  // Hàng nút lúc đang nghe hay hát chỉ còn nút Dừng (và thanh micro): giữ đúng khoảng trống cũ để bản nhạc bên dưới đứng yên, và dính ở mép màn hình cho dễ bấm
  K.hang = (el, on, ...kids) => {
    const H = +el.dataset.h || el.offsetHeight; el.textContent = ''; el.classList.toggle('dinh', !!on); el.style.removeProperty('--bu'); delete el.dataset.h; add(el, ...kids); if (!on) return;
    el.dataset.h = H; el.style.setProperty('--bu', Math.max(0, H + 16 - el.offsetHeight) + 'px');
  };
  K.sel = (id, label, opts, val, f, cls) => { const s = h('select', { id, onchange: () => f(s.value) }, opts.map(([v, t]) => h('option', { value: String(v), selected: String(v) === String(val) }, t))); return h('label', { cls: cls || '' }, label, s); };
  K.chk = (id, label, val, f) => { const i = h('input', { type: 'checkbox', id, checked: !!val, onchange: () => f(i.checked) }); return h('label', { cls: 'chk' }, i, label); };
  K.seg = (opts, cur, f, label) => h('div', { cls: 'seg', role: 'group', 'aria-label': label || null }, opts.filter(Boolean).map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(String(k) === String(cur)), onclick: () => f(k) }, t)));
  let tt; K.toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 4600); };
  K.nm = n => T.nm(n, S.set.en); K.pct = x => x === null || x === undefined || isNaN(x) ? '–' : Math.round(x) + '%'; const ten = K.ten = x => (Math.round(x) / 10).toFixed(1).replace('.', ',');
  K.mark = (v, l, m) => h('div', { cls: m ? 'main' : '' }, h('strong', {}, v), h('span', {}, l));
  K.seed = () => 1 + Math.floor(Math.random() * 99999); K.newId = () => 'm' + Date.now().toString(36) + K.seed().toString(36);
  // tên giọng gọn: "Đô trưởng", không kèm ký hiệu
  const key = K.key = (s, m) => T.keyName(s, m, S.set.en).replace(/ \(.*/, '');
  // nhịp /8 đếm theo móc đơn nên ghi tốc độ theo móc đơn
  K.tempo = (m, b) => /8$/.test(m) ? 'móc đơn = ' + b * 2 : m === '2/2' ? 'trắng = ' + Math.round(b / 2) : 'đen = ' + b;
  // ---------- Chỉnh tốc độ nghe: ba mức bấm nhanh và thanh kéo. Nhớ theo tỉ lệ so với tốc độ của bài, nên sang bài khác vẫn giữ mức đang chọn ----------
  // k: tocTa (thẩm âm), tocGa (ghi âm), hoặc chỗ nhớ riêng {lay(): tỉ lệ, dat(tỉ lệ), min, max}; f: gọi sau khi đổi; gon: chỉ ba mức, cho câu không có phách
  const MUC = K.MUC = [[.65, 'Chậm'], [.8, 'Vừa'], [1, 'Đúng tốc độ']]; K.tocDo = (k, goc) => Math.round(goc * (S.ui[k] || 1));
  K.toc = (k, goc, meter, f, gon) => {
    const Q = typeof k === 'string' ? { lay: () => S.ui[k] || 1, dat: r => { S.ui[k] = r; } } : k, max = Q.max || Math.round(goc * 1.25), so = h('b', { cls: 'num', style: 'min-width:' + K.tempo(meter, max).length + 'ch' }), dat = r => { Q.dat(r); ve(); if (f) f(); }, sg = K.seg(MUC, '', v => { dat(+v); save(); }, 'Mức tốc độ');
    const rg = h('input', { type: 'range', id: 'toc-bpm', 'aria-label': 'Tốc độ', min: Q.min || Math.round(goc * .5), max, step: 1, oninput: () => dat(+rg.value / goc), onchange: save });
    const ve = () => { const r = Q.lay(), b = Math.round(goc * r), gan = MUC.reduce((a, x) => Math.abs(x[0] - r) < Math.abs(a - r) ? x[0] : a, 1); MUC.forEach(([x], i) => sg.children[i].setAttribute('aria-pressed', String(gon ? x === gan : Math.round(goc * x) === b))); so.textContent = K.tempo(meter, b); rg.value = String(b); rg.setAttribute('aria-valuetext', so.textContent); };
    ve(); return h('div', { cls: 'toc', role: 'group', 'aria-label': 'Tốc độ nghe' }, sg, gon ? null : h('label', {}, so, rg));
  };
  // ---------- Âm lượng và máy đếm nhịp: dùng chung cho mọi phần, chỉnh ở đâu thì nơi khác cũng theo ----------
  const BUS = { volNen: ['nen', 'Tiếng máy đếm: ', 0], volDan: ['dan', 'Tiếng đàn: ', 20], volGo: ['go', 'Tiếng trống: ', 20] };
  K.vol = () => Au.setVol(Object.fromEntries(Object.entries(BUS).map(([k, [b]]) => [b, S.set[k] / 100])));
  // một thanh âm lượng; thu: nghe thử khi thả tay
  K.am = (k, thu = K.thuDan) => { const [bus, t, lo] = BUS[k], b = h('b', { cls: 'num' }, S.set[k] + '%'); return h('label', {}, h('span', {}, t, b), h('input', { type: 'range', id: 'vol-' + bus, min: lo, max: 160, step: 10, value: String(S.set[k]), oninput: e => { S.set[k] = +e.target.value; b.textContent = S.set[k] + '%'; K.vol(); }, onchange: () => { save(); thu(); } })); };
  // nghe thử đàn cùng máy đếm để so hai tiếng; đang phát hay đang thu thì thôi, vì tiếng đang nghe đổi ngay rồi
  K.thuDan = () => { if (Au.dang || Au.mic) return; const t = Au.now() + .08; Au.metro('2/4', t, 96, 2); [60, 64, 67, 72].forEach((m, i) => Au.note(m, t + i * .625, .6)); };
  // ô chỉnh nằm cuối hoặc ngay dưới nút nghe. o: {nhip: bài có máy đếm, toc: hàng tốc độ, chon: các ô đánh dấu}
  let moMay = false; K.may = (o = {}) => h('details', { cls: 'tune2', open: moMay, ontoggle: e => { if (e.currentTarget.isConnected) moMay = e.currentTarget.open; } }, h('summary', {}, !o.nhip ? 'Âm lượng' : o.toc ? 'Máy đếm nhịp, âm lượng, tốc độ' : 'Máy đếm nhịp, âm lượng'), o.toc || null, h('div', { cls: 'ctl' }, o.nhip ? K.am('volNen') : null, K.am('volDan')), o.chon ? h('div', { cls: 'ctl' }, o.chon) : null);
  K.desc = p => T.keyName(p.sig, p.mode, S.set.en) + ', nhịp ' + p.meter;
  K.micErr = e => e.name === 'NotAllowedError' ? 'Chưa dùng được micro. Hãy cho phép micro khi được hỏi. Nếu đang mở bên trong app khác như Zalo hay Facebook, em mở trang này bằng Safari hoặc Chrome nhé.' : e.name === 'NotFoundError' ? 'Không tìm thấy micro trên máy này.' : 'Không mở được micro.';

  // ---------- Thầy Jazz Kin và sân khấu ----------
  const words = t => (Array.isArray(t) ? t : [t]).map(x => typeof x === 'string' ? h('p', {}, x) : x);
  K.say = (t, pose = 'day', o = {}) => h('div', { cls: 'say' + (o.res ? ' res' : '') }, h('span', { cls: 'ava' }, svg(kin(pose, { crop: true }))), h('div', { cls: 'bub' }, words(t)));
  // o: {size: ''|mid|low, title, sub, say, pose, back, row, k: màu}
  K.stage = (m, sc, o) => {
    const st = h('div', { cls: 'stage ' + (o.size || ''), 'data-k': o.k || null });
    if (o.size === 'low') return add(m, add(st, o.back ? h('button', { type: 'button', cls: 'btn ico bk', 'aria-label': o.backLabel || 'Quay lại', onclick: o.back }, ic('back')) : null, h('div', { cls: 'txt' }, h('h1', {}, o.title), o.sub ? h('p', {}, o.sub) : null), h('div', { cls: 'peek' }, svg(kin(o.pose || 'day', { crop: true }))))), st;
    st.append(svg(scene(sc, kin(o.pose || 'day')))); add(m, add(st, h('div', { cls: 'txt' }, h('h1', {}, o.title)), o.say ? h('div', { cls: 'txt' }, h('div', { cls: 'bub' }, words(o.say))) : null, o.row ? h('div', { cls: 'row' }, o.row) : null)); return st;
  };
  K.beat = i => { const s = $('.stage'); if (!s) return; for (let j = 0; j < 4; j++) s.classList.toggle('beat' + j, i !== null && i % 4 === j); };

  // ---------- Vòng đời màn hình ----------
  let run = 0, timers = [], seen = new Map(), rz; K.now = () => run;
  K.later = (f, ms) => { const r = run; timers.push(setTimeout(() => r === run && f(), ms)); };
  const halt = K.halt = () => { run++; timers.forEach(clearTimeout); timers = []; Au.stop(); Au.hush(); K.beat(null); };
  const ro = new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => seen.forEach((o, el) => { if (el.isConnected && Math.abs(el.clientWidth - o.w) > 1) { o.w = el.clientWidth; o.f(); } }), 150); });
  K.onDraw = (el, f) => { f(); seen.set(el, { f, w: el.clientWidth }); ro.observe(el); };
  K.keys = null; document.addEventListener('keydown', e => K.keys && K.keys(e));

  // ---------- Sổ điểm: mỗi bài tập một mã, giữ điểm cao nhất, điểm gần nhất, ngày và số lần ----------
  const PASS = K.PASS = 70; K.SK = { ly: 'Nhạc lý', tt: 'Tiết tấu', xa: 'Xướng âm', ta: 'Thẩm âm', ga: 'Ghi âm' };
  K.onrec = null; let shelves = [];
  K.rec = (id, s, o = {}) => {
    if (!id) return; s = Math.max(0, Math.min(100, Math.round(s))); const e = S.ex[id] = S.ex[id] || { b: 0, s: 0, n: 0 }, first = !e.n; e.n++; e.d = day();
    // điểm tự chấm không đè lên điểm máy chấm; điểm máy chấm thay điểm tự chấm
    if (o.self) { if (first || e.self) { e.self = 1; e.b = Math.max(e.b, s); e.s = s; } } else { e.b = e.self ? s : Math.max(e.b, s); e.s = s; delete e.self; }
    save(); shelves.forEach(f => f()); if (K.onrec) K.onrec(id, s);
  };
  const st = K.st = id => { const e = S.ex[id]; return !e || !e.n ? '' : e.b >= PASS ? 'ok' : 'try'; };
  const byNo = new Map(SONGS.map(s => [String(s.no), s])); K.song = no => byNo.get(String(no));
  const book = K.srcOf = s => 'bài ' + s.num + ', ' + BOOK[s.book] + (s.tr ? ' (đổi hóa biểu)' : '');
  const SB = K.SB = { B: 'Quyển 1', A: 'Giáo trình', D1: 'Danhauser 1', D2: 'Danhauser 2', D3: 'Danhauser 3' }; const LABEL = /^(Lặng (đen|đơn)|Hai bè|Móc (đơn|kép)|Khóa Fa|Nhịp 3\/4|Các nốt|Đảo phách|Nghịch phách|Biến âm)/, named = K.named = s => !!s.title && !LABEL.test(s.title);
  K.songTitle = s => (named(s) ? s.title : 'Bài ' + s.num + ', ' + SB[s.book]) + (s.tr ? ', đổi hóa biểu' : '');
  // mã bài -> thông tin hiển thị: {id, k: kỹ năng, lv, t: tên, s: mô tả, m: số phút}
  K.info = id => {
    const p = String(id).split(':'), lv = +p[1];
    if (id === 'thi') return { id, k: 'thi', lv: 15, t: 'Thi thử một đề', s: 'Theo hồ sơ thi em chọn, có tính giờ', m: 45 };
    if (p[0] === 'ly') return p[2] ? { id, k: 'ly', lv, t: 'Bài giảng: ' + LESSONS[lv - 1].short, s: 'Giọng, nhịp và nhóm tiết tấu của chặng', m: 6 } : { id, k: 'ly', lv, t: '10 câu nhạc lý', s: 'Trả lời xong có giải thích ngay', m: 5 };
    if (p[0] === 'tt') { const r = RX[p[1]]; return { id, k: 'tt', lv: r.lv, t: r.name, s: 'Bài tiết tấu ' + r.k + ', nhịp ' + r.meter + ', ' + K.tempo(r.meter, r.bpm), m: [3, 3, 4, 6, 4, 6, 5, 5][r.k - 1] }; }
    if (p[0] === 'rb') { const r = W.RHY.find(x => x.no === lv); return r && { id, k: 'tt', lv: K.rhyLv(lv), t: 'Bài tập tiết tấu số ' + lv, s: BOOK.A + ', nhịp ' + r.meter, m: 5 }; }
    if (p[0] === 'gam') { const L = LEVELS[lv - 1], q = L.keys[(+p[3] || 0) % L.keys.length]; return { id, k: 'xa', lv, t: Gen.PATTERNS[p[2]] + ' ' + key(q[0], q[1]), s: 'Đọc thành tiếng tên nốt, giữ phách đều', m: 3, gam: 1 }; }
    if (p[0] === 'xa') { const s = byNo.get(p[1]), o = s && s.tr !== undefined && byNo.get(String(s.tr)); return s && { id, k: 'xa', lv: s.level, t: K.songTitle(s), s: (named(s) ? 'Bài ' + s.num + ' ' + SB[s.book] + ', ' : s.title ? s.title.replace(/:.*/, '') + ', ' : '') + (o ? 'từ ' + key(o.sig, o.mode) + ' sang ' : '') + key(s.sig, s.mode) + ', nhịp ' + s.meter + ', ' + s.bars + ' ô nhịp', m: s.bars <= 8 ? 4 : s.bars <= 16 ? 6 : 8 }; }
    if (p[0] === 'xg') return { id, k: 'xa', lv, t: 'Thị tấu số ' + p[2], s: 'Bài lạ 8 ô nhịp, nhìn 60 giây rồi hát', m: 5 };
    if (p[0] === 'ta') return { id, k: 'ta', lv, t: 'Đề thẩm âm số ' + p[2], s: '12 câu: nốt, quãng, tiết tấu, câu nhạc, đoạn nhạc', m: 14 };
    if (K.KIND[p[0]]) { const [l, k] = p[1].split('.').map(Number), P = K.phr(p[0], l)[k - 1]; return P && { id, k: 'ta', lv: l, t: K.KIND[p[0]] + ' số ' + k, s: 'Nghe, hát lại, đối chứng bản nhạc. Nhịp ' + P.meter, m: { nn: 2, cn: 4, dn: 6 }[p[0]] }; }
    if (p[0] === 'ga') { const [l, k] = p[1].split('.').map(Number), D = K.gaInfo(l, k); return { id, k: 'ga', lv: l, t: D.t, s: D.s, m: D.m }; }
  };
  // ---------- Nguồn bài: câu trích từ bài trong hai giáo trình ----------
  K.songsOf = lv => SONGS.filter(s => s.level === lv);
  // kho câu trích của 15 chặng đầu chỉ lấy từ hai giáo trình gốc, để số thứ tự các bài thẩm âm, ghi âm em đã làm không bị xê dịch
  const old2 = K.sgk = s => s.book === 'A' || s.book === 'B'; K.srcSongs = lv => SONGS.filter(s => s.level === lv && (lv > 15 || old2(s)));
  K.slice = (p, a, b) => { const M = T.METERS[p.meter].bar, cut = ev => { const r = ev.filter(e => e.t >= a * M && e.t < b * M).map(e => ({ ...e, t: e.t - a * M })); if (r.length) delete r[r.length - 1].tie; return r; }; return { ...p, ev: cut(p.ev), ev2: p.ev2 ? cut(p.ev2) : null, bars: b - a }; };
  // cắt mọi câu n ô nhịp thỏa điều kiện ok(q, notes); bỏ câu bắt đầu giữa một nốt nối
  const pools = {}; K.pool = (name, lv, n, step, ok, src) => { const k = name + lv + ':' + n; return pools[k] = pools[k] || (src || K.srcSongs(lv)).flatMap(s => { const o = [], M = T.METERS[s.meter].bar; for (let a = 0; a + n <= s.bars; a += step) { const q = K.slice(s, a, a + n), pv = s.ev.filter(e => e.t < a * M).pop(), N = q.ev.filter(e => !e.r); if ((pv && pv.tie) || !N.length || !ok(q, N, s, a)) continue; o.push({ ...q, ev2: null, from: a }); } return o; }); };
  // mã viết gọn trong giáo án -> mã đầy đủ
  K.full = (lv, t) => { const p = t.split(':'); return p[0] === 'ly' ? 'ly:' + lv + (p[1] ? ':doc' : '') : p[0] === 'tt' ? 'tt:' + lv + '.' + p[1] : p[0] === 'gam' ? 'gam:' + lv + ':' + p[1] + ':' + (p[2] || 0) : p[0] === 'xg' ? 'xg:' + lv + ':' + p[1] : p[0] === 'ta' ? 'ta:' + lv + ':' + p[1] : p[0] === 'ga' || K.KIND[p[0]] ? p[0] + ':' + lv + '.' + p[1] : t; };
  K.ses = (lv, i) => { const x = LESSONS[lv - 1].ses[i]; return { lv, i, name: x[0], goal: x[1], ids: x[2].map(t => K.full(lv, t)) }; };
  // buổi học coi là xong khi đã làm hết bài và đạt ít nhất 3/4 số bài; bài chưa đạt chuyển sang phần Ôn lại
  K.sesStat = (lv, i) => { const a = K.ses(lv, i).ids, ok = a.filter(x => st(x) === 'ok').length, tried = a.filter(x => st(x)).length; return { n: a.length, ok, tried, done: !!S.fin[lv + ':' + i] || tried === a.length && ok >= a.length * .75, pct: 100 * ok / a.length }; };
  K.lvStat = lv => { const a = [0, 1, 2, 3].map(i => K.sesStat(lv, i)); return { done: a.filter(x => x.done).length, pct: a.reduce((s, x) => s + x.pct, 0) / 4, ses: a }; };
  // thứ tự học: số hiện trên màn hình (no) khác mã chặng, vì các chặng dấu hóa thêm vào trước phần luyện đề
  K.no = lv => LEVELS[lv - 1].no; K.next = lv => { const P = K.way(), i = P.indexOf(lv); return i < 0 ? P.find(l => K.no(l) > K.no(lv)) || null : P[i + 1] || null; };
  // đường học của em: bỏ những chặng nhiều dấu hóa hơn đề thi
  K.way = () => { const n = S.me.acc || 7; return ORDER.filter(l => l < 16 || Math.abs(LEVELS[l - 1].sig) <= n); };
  const ahead = () => { const P = K.way(), k = Math.max(0, P.indexOf(LEVELS[(S.me.from || 1) - 1] ? S.me.from || 1 : 1)); return [P.slice(k), P.slice(0, k)]; };
  K.cur = () => { for (const l of ahead().flat()) for (let i = 0; i < 4; i++) if (!K.sesStat(l, i).done) return { lv: l, i }; return null; };
  K.remain = () => ahead()[0].reduce((n, l) => n + [0, 1, 2, 3].filter(i => !K.sesStat(l, i).done).length, 0);
  // ôn lại giãn cách: điểm càng thấp càng gặp lại sớm
  K.due = () => { const t = dayNo(day()); return Object.entries(S.ex).filter(([id, e]) => e.n && !/:doc$/.test(id) && !(id.startsWith('xa:') && !byNo.has(id.slice(3)))).map(([id, e]) => { const w = e.s < PASS ? 1 : e.s < 85 ? 3 : e.s < 95 ? 7 : 16, o = t - dayNo(e.d) - w; return { id, s: e.s, o }; }).filter(x => x.o >= 0).sort((a, b) => a.s - b.s || b.o - a.o).map(x => x.id).filter(id => { try { return !!K.info(id); } catch (e) { return false; } }); };
  K.left = () => { if (!/^\d{4}-\d\d-\d\d$/.test(S.me.date)) return null; const n = dayNo(S.me.date) - dayNo(day()); return n >= 0 ? n : null; };
  K.days = () => new Set(S.hist.map(x => x.d));
  K.streak = () => { const D = K.days(), d = new Date(); let n = 0; if (!D.has(day(d))) d.setDate(d.getDate() - 1); while (D.has(day(d))) { n++; d.setDate(d.getDate() - 1); } return n; };

  // ---------- Mảnh ghép dùng chung ----------
  const badge = K.badge = id => { const e = S.ex[id], s = st(id); return h('span', { cls: 'st ' + s, 'aria-label': s ? 'Điểm cao nhất ' + ten(e.b) : 'Chưa làm' }, s ? /:doc$/.test(id) ? ic('check', 18) : ten(e.b).replace(',0', '') : ''); };
  K.track = (id, f, o = {}) => { const x = K.info(id); if (!x) return null; const e = S.ex[id]; return h('li', { 'data-k': x.k }, h('button', { type: 'button', cls: o.cur ? 'cur' : '', 'aria-current': o.cur ? 'step' : null, onclick: () => f(id) }, h('span', { cls: 'chip' }, ic(x.k === 'thi' ? 'thithu' : x.k, 23)), h('span', {}, h('b', {}, x.t), h('small', {}, x.s + (e && e.self ? '. Em tự chấm.' : ''))), h('span', { cls: 'min' }, o.note || x.m + ' phút'), badge(id))); };
  K.shelf = (list, cur, f) => { const B = list.map(x => h('button', { type: 'button', 'aria-pressed': String(x.id === cur), title: x.t || null, onclick: () => f(x) }, String(x.n))), up = () => list.forEach((x, i) => { const s = st(x.id), e = S.ex[x.id]; B[i].className = s; B[i].setAttribute('aria-label', (x.t || 'Bài ' + x.n) + (s ? ', điểm cao nhất ' + ten(e.b) : ', chưa làm')); }); up(); shelves.push(up); return h('div', { cls: 'shelf', role: 'group' }, B); };
  K.disc = (...a) => svg(disc(...a));
  K.lvSel = f => K.sel('lv', 'Chặng', ORDER.map(l => [l, K.no(l) + '. ' + LESSONS[l - 1].short]), S.ui.lv, v => { Object.assign(S.ui, { lv: +v, mine: null, seed: K.seed(), gseed: 0, rseed: 0, flt: '' }); if (f) f(+v); save(); K.refresh(); }, 'wide');
  // mở một bài trong trang luyện tập tương ứng
  K.goto = id => { const x = K.info(id), p = id.split(':'), u = S.ui; if (!x) return; u.ses = null; u.open = null; if (id !== 'thi') u.lv = x.lv; if (p[0] === 'ly') u.lym = p[2] ? 'bai' : 'hoi'; if (p[0] === 'tt') { u.ttm = 'bo'; u.ttk = RX[p[1]].k; } if (p[0] === 'rb') { u.ttm = 'sach'; u.ttn = +p[1]; } if (p[0] === 'gam') { u.xam = 'gam'; u.gk = p[2]; u.gi = +p[3] || 0; } if (p[0] === 'xa') { u.xam = 'sach'; u.no = byNo.get(p[1]).no; u.flt = ''; u.loc = 'chang'; } if (p[0] === 'xg') { u.xam = 'moi'; u.xgk = +p[2]; } if (p[0] === 'ta') { u.tam = 'de'; u.de = +p[2]; } if (K.KIND[p[0]]) { u.tam = 'cau'; u.ck = p[0]; u.ci = +p[1].split('.')[1]; } if (p[0] === 'ga') { u.gaf = 'bo'; u.gak = +p[1].split('.')[1]; } u.mine = null; save(); K.go(x.k); };

  // ---------- Điều hướng ----------
  const MAIN = [['home', 'Hôm nay', 'homnay'], ['path', 'Lộ trình', 'lotrinh'], ['lt', 'Luyện tập', 'luyentap'], ['sach', 'Giáo trình', 'giaotrinh'], ['thi', 'Thi thử', 'thithu'], ['me', 'Của em', 'cuaem']], SKK = Object.keys(K.SK);
  const old = { bh: 'home', td: 'me', soan: 'xa', lt: 'lt', hd: 'ga' };
  function nav() {
    const t = S.ui.tab, isP = SKK.includes(t), one = (k, l, i, cur, sub) => h('button', { type: 'button', 'data-k': sub ? k : null, 'aria-current': cur ? 'page' : null, onclick: () => tab(k) }, h('span', { cls: 'chip' }, ic(i, sub ? 20 : 23)), l);
    $('#nav').replaceChildren(...MAIN.flatMap(([k, l, i]) => { const b = one(k, l, i, k === 'lt' ? isP : k === t); return k === 'lt' ? [b, h('div', { cls: 'subs' }, SKK.map(s => one(s, K.SK[s], s, s === t, 1)))] : [b]; }));
    const n = K.left(), f = $('#railfoot'); f.textContent = ''; if (n !== null) add(f, h('b', {}, n ? 'Còn ' + n + ' ngày' : 'Hôm nay thi!'), n ? 'tới ngày thi' : 'Hít sâu, tin vào những gì đã tập.'); if (K.cloud) add(f, K.cloud.line());
  }
  const tab = K.tab = t => { S.ui.open = null; S.ui.ses = null; if (t === 'sach') S.ui.gt = ''; if (t === 'lt') t = S.ui.sk || 'tt'; K.go(t); };
  K.skills = cur => h('div', { cls: 'skills', role: 'group', 'aria-label': 'Năm phần luyện tập' }, SKK.map(s => h('button', { type: 'button', 'data-k': s, 'aria-current': s === cur ? 'page' : null, onclick: () => tab(s) }, h('span', { cls: 'chip' }, ic(s, 25)), K.SK[s])));
  K.go = (t, keep) => {
    halt(); Au.closeMic(); K.keys = null; K.onrec = null; shelves = []; seen = new Map(); ro.disconnect(); if (!K.V[t]) t = old[t] || 'home'; if (t === 'lt') t = S.ui.sk || 'tt';
    const m = $('#main'), fid = document.activeElement && document.activeElement.id, y = scrollY; S.ui.tab = t; if (SKK.includes(t)) S.ui.sk = t; save();
    m.textContent = ''; m.dataset.k = t === 'path' ? 'home' : t; K.V[t](m); nav(); if (keep) { scrollTo(0, y); const e = fid && document.getElementById(fid); if (e) e.focus({ preventScroll: true }); } else { scrollTo(0, 0); }
  };
  K.refresh = () => K.go(S.ui.tab, true);
  W.KXA = { go: K.go, get S() { return S; } };
})();
