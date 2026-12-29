// Mục Giáo trình: kệ năm cuốn sách và trang đọc. Lật trang, tới đúng phần qua mục lục, bấm vào bài in trên trang để nghe mẫu hoặc tập.
(function () {
  const { h, add, btn, ibtn, ic, V } = K, { SACHS, SACH, SONGS, RHY, T, Au, trangTen, sachCua } = window, PG = K.pg, tenDu = b => b.ten + (b.tap ? ', ' + b.tap : '');
  // bài nào nằm trên trang nào: tệp hình -> [{id, t, s, a, b, song}], xếp từ trên xuống
  let idx = null, dem = null;
  function bang() {
    if (idx) return idx; idx = {}; dem = {}; const put = (k, v, o) => { (dem[k] = dem[k] || []).push(o.id); PG.parse(v).forEach(x => (idx[x.f] = idx[x.f] || []).push({ ...o, a: x.a, b: x.b })); };
    SONGS.forEach(s => { const v = !s.tr && SACH[s.book] && SACH[s.book][s.num]; if (v) put(s.book, v, { id: 'xa:' + s.no, t: 'Bài ' + s.num + (K.named(s) ? ', ' + s.title : ''), s: K.key(s.sig, s.mode) + ', nhịp ' + s.meter, song: s }); });
    RHY.forEach(r => SACH.R[r.no] && put('A', SACH.R[r.no], { id: 'rb:' + r.no, t: 'Tiết tấu số ' + r.no, s: 'Gõ theo, nhịp ' + r.meter }));
    Object.entries(K.gaSach()).forEach(([n, id]) => SACH.D[n] && put('A', SACH.D[n], { id, t: 'Ghi âm số ' + n, s: 'Nghe rồi chép lại' }));
    Object.values(idx).forEach(L => L.sort((x, y) => x.a - y.a)); return idx;
  }
  const cho = b => { bang(); const L = dem[b.k] || []; return { n: L.length, ok: L.filter(id => K.st(id) === 'ok').length }; }, luu = (b, f) => { const u = K.S.ui; u.gtp = { ...(u.gtp || {}), [b.k]: f }; u.gt = b.k; u.gtl = b.k; K.save(); }, dangO = b => { const f = (K.S.ui.gtp || {})[b.k]; return b.P.includes(f) ? f : null; };
  // mở mục Giáo trình ở đúng một trang
  K.moSach = f => { const b = sachCua(f); if (!b) return; luu(b, f); K.S.ui.open = null; K.S.ui.ses = null; K.go('sach'); };

  // ---------- Kệ sách ----------
  const NOT = '<svg class="nen" viewBox="0 0 150 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke="#241E45" stroke-width="1.500" opacity=".34"><path d="M14 120Q60 102 100 116T160 108M14 128Q60 110 100 124T160 116M14 136Q60 118 100 132T160 124M14 144Q60 126 100 140T160 132M14 152Q60 134 100 148T160 140"/></g><g fill="#241E45" opacity=".62"><ellipse cx="52" cy="139" rx="6" ry="4.400" transform="rotate(-20 52 139)"/><ellipse cx="76" cy="131" rx="6" ry="4.400" transform="rotate(-20 76 131)"/><ellipse cx="118" cy="142" rx="6" ry="4.400" transform="rotate(-20 118 142)"/><path d="M56.500 138V110L81 104V130H79V112L58.500 117V138ZM122.500 141V114H124.500V141Z"/></g></svg>';
  function ke(m) {
    const u = K.S.ui, w = h('div', { cls: 'wrap' }), last = SACHS.find(b => b.k === u.gtl && dangO(b)), khoa = [];
    K.stage(m, 'sach', { size: 'mid', title: 'Giáo trình', pose: 'day', say: 'Năm cuốn thầy dùng để soạn bài nằm hết ở đây. Em lật như sách giấy, gặp bài muốn hát thì bấm vào là nghe mẫu hoặc tập luôn.' });
    const the = b => {
      const c = cho(b), f = dangO(b), tin = h('span', { cls: 'tin' }, h('b', {}, b.P.length + ' trang'), b.khoa ? h('small', { cls: 'cma', hidden: true }, 'Cần mã mở sách') : null, h('small', {}, f ? 'Đang ở ' + trangTen(f).replace(/^\S/, x => x.toLowerCase()) : c.n + ' bài có chấm'), h('small', {}, c.ok ? 'Đã đạt ' + c.ok + '/' + c.n + ' bài' : f ? c.n + ' bài có chấm' : null)), bia = h('span', { cls: 'bia' }, K.svg(NOT), h('b', {}, b.ten), b.tap ? h('i', {}, b.tap) : null, h('small', {}, b.tgb || b.tg));
      if (b.khoa) khoa.push(tin); return h('button', { type: 'button', cls: 'cuon', 'data-b': b.k, 'aria-label': 'Mở ' + tenDu(b) + ', ' + b.P.length + ' trang, ' + c.n + ' bài có chấm' + (c.ok ? ', đã đạt ' + c.ok : ''), onclick: () => { u.gt = b.k; K.save(); K.go('sach'); } }, bia, h('span', { cls: 'van' }), tin);
    };
    add(m, add(w, last ? h('div', { cls: 'row' }, ibtn('play', 'Đọc tiếp ' + K.SB[last.k] + ', ' + trangTen(dangO(last)).replace(/^\S/, x => x.toLowerCase()), () => { u.gt = last.k; K.save(); K.go('sach'); }, 'go')) : null,
      h('section', {}, h('div', { cls: 'ke' }, SACHS.map(the), h('span', { cls: 'cuon trong', 'aria-hidden': 'true' }, h('span', { cls: 'bia' }, ic('luyentap', 72)), h('span', { cls: 'van' })))),
      h('section', {}, h('h2', {}, 'Nên mở cuốn nào'), h('dl', { cls: 'gioi' }, SACHS.map(b => h('div', {}, h('dt', {}, tenDu(b)), h('dd', {}, b.gt)))))));
    if (PG.on) PG.ready().then(k => { if (!k) khoa.forEach(x => { x.querySelector('.cma').hidden = false; }); });
  }

  // ---------- Trang đọc ----------
  function mucLuc(b, toi) {
    const L = b.muc.filter(Array.isArray), B = new Map(), el = h('div', { cls: 'muc', role: 'navigation', 'aria-label': 'Mục lục' }); let ul = null;
    b.muc.forEach(x => { if (typeof x === 'string') { ul = h('ul'); return add(el, h('h3', {}, x), ul); } const c = h('button', { type: 'button', onclick: () => toi(x[1]) }, h('span', {}, x[0]), h('i', {}, b.ten0 && b.ten0[x[1]] ? '' : String(window.trangSo(x[1])))); B.set(x, c); add(ul, h('li', {}, c)); });
    return { el, cap(f) { const i = b.P.indexOf(f); let cur = null; L.forEach(x => { if (b.P.indexOf(x[1]) <= i) cur = x; }); B.forEach((c, x) => { if (x === cur) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); }); return cur && B.get(cur); } };
  }
  function doc(m, b) {
    const u = K.S.ui, P = b.P, w = h('div', { cls: 'wrap doc' }); let f = dangO(b) || P[0], z = 1, mo = null, dang = null, lan = 0;
    K.stage(m, 'sach', { size: 'low', title: tenDu(b), sub: b.tg, pose: 'day', back: () => { dung(); u.gt = ''; K.save(); K.go('sach'); }, backLabel: 'Về kệ sách' });
    const giay = h('div', { cls: 'giay' }), khung = h('div', { cls: 'khung' }, giay), bai = h('section', { 'aria-live': 'polite' }), muc = mucLuc(b, toi), so = f => Math.max(0, P.indexOf(f));
    const chon = h('select', { id: 'trang', 'aria-label': 'Tới trang', onchange: () => toi(chon.value) }, P.map(x => h('option', { value: x }, trangTen(x)))), truoc = btn(ic('back', 20), () => buoc(-1), 'ico', { 'aria-label': 'Trang trước' }), sau = btn(ic('next', 20), () => buoc(1), 'ico', { 'aria-label': 'Trang sau' }), zb = btn('', () => { z = z === 1 ? 2 : 1; phong(); }, 'zb');
    const phong = () => { const t = z === 1 ? 'Phóng to' : 'Thu nhỏ', x = (khung.scrollLeft + khung.clientWidth / 2) / Math.max(1, khung.scrollWidth); zb.setAttribute('aria-label', t); zb.replaceChildren(ic(z === 1 ? 'to' : 'nho', 20), h('span', {}, t)); giay.classList.toggle('to', z === 2); khung.scrollLeft = x * khung.scrollWidth - khung.clientWidth / 2; };
    const dung = () => { if (dang) { dang = null; K.halt(); } };
    function toi(x) { if (x === f) return; const d = so(x) - so(f); f = x; hien(d); const y = khung.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .55) scrollBy({ top: y - 12 }); }
    const buoc = s => { const x = PG.near(f, s); if (x) toi(x); };

    // bấm vào một bài in trên trang: hiện thẻ nhỏ để nghe mẫu hoặc mở bài tập
    function nghe(x) {
      if (dang === x) { dung(); return vung(); } dung(); Au.on(); const s = x.song, tr = K.S.set.oct, t0 = Au.now() + .15, dai = s.bars * T.METERS[s.meter].bar * Au.spt(s.bpm); Au.events(s.ev, t0, s.bpm, 0, 1e9, .28, tr); if (s.ev2) Au.events(s.ev2, t0, s.bpm, 0, 1e9, .2, tr);
      dang = x; dang.dai = dai; vung(); K.later(() => { if (dang === x) { dang = null; vung(); } }, (dai + .4) * 1000);
    }
    function vung() {
      // vẽ lại thì con trỏ bàn phím vẫn ở chỗ cũ
      const cu = document.activeElement, V0 = [...giay.querySelectorAll('.vung')], trong = giay.contains(cu) && !!cu.closest('.the'), cho = trong ? V0.findIndex(e => e.getAttribute('aria-expanded') === 'true') : V0.indexOf(cu);
      giay.querySelectorAll('.vung,.the').forEach(e => e.remove()); const L = bang()[f] || [], H = giay.clientHeight || 1; if (!giay.querySelector('img')) return;
      L.forEach(x => {
        const on = mo === x, ok = K.st(x.id) === 'ok', v = h('button', { type: 'button', cls: 'vung' + (ok ? ' ok' : ''), 'aria-expanded': String(on), 'aria-label': x.t + ', ' + x.s + (ok ? ', đã đạt' : ''), style: 'top:' + x.a * 100 + '%;height:' + (x.b - x.a) * 100 + '%', onclick: () => { dung(); mo = on ? null : x; vung(); const c = giay.querySelector('.the'); if (c) c.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }); add(giay, v);
        if (on) add(giay, h('div', { cls: 'the', 'data-k': x.id[0] === 'x' ? 'xa' : x.id[0] === 'r' ? 'tt' : 'ga', style: ((1 - x.b) * H > 104 ? 'top:calc(' + x.b * 100 + '% - 8px)' : x.a * H > 124 ? 'bottom:calc(' + (1 - x.a) * 100 + '% - 8px)' : 'bottom:calc(' + (1 - x.b) * 100 + '% + 8px)') + (z === 2 ? ';left:' + (khung.scrollLeft + khung.clientWidth / 2) + 'px;max-width:' + (khung.clientWidth - 12) + 'px' : '') }, h('div', {}, h('b', {}, x.t), h('small', {}, x.s)), x.song ? ibtn(dang === x ? 'stop' : 'play', dang === x ? 'Dừng' : 'Nghe mẫu', () => nghe(x), 'sm') : null, btn('Tập bài này', () => { dung(); K.goto(x.id); }, 'sm go'), dang === x ? h('i', { cls: 'chay', style: 'animation-duration:' + x.dai.toFixed(1) + 's' }) : null));
      });
      const e = (trong && giay.querySelector('.the .btn')) || giay.querySelectorAll('.vung')[cho]; if (e) e.focus({ preventScroll: true });
    }
    function danhSach() {
      const L = [...new Set((bang()[f] || []).map(x => x.id))]; bai.replaceChildren(h('h2', {}, 'Bài trên trang này'), L.length ? h('ul', { cls: 'tracks' }, L.map(id => K.track(id, x => { dung(); K.goto(x); }))) : h('p', { cls: 'sub' }, b.dan ? 'Các bài ở trang này chưa có trong app. Em nhìn sách tự tập nhé.' : 'Trang này không có bài tập.'));
    }
    async function hien(d) {
      const me = ++lan; dung(); mo = null; chon.value = f; truoc.disabled = !PG.near(f, -1); sau.disabled = !PG.near(f, 1); const dg = muc.cap(f); if (dg) muc.el.scrollTop = dg.offsetTop - muc.el.clientHeight / 2 + 20; luu(b, f); danhSach();
      if (b.khoa && !(PG.on && await PG.ready())) { if (me === lan) { giay.className = 'giay khoa'; giay.replaceChildren(PG.on ? PG.ask(() => { danhSach(); hien(0); }) : h('p', {}, 'Trình duyệt này không mở được hình đã khóa. Em dùng Safari hoặc Chrome bản mới nhé.')); } return; }
      const cham = setTimeout(() => { if (me === lan) { if (giay.querySelector('img')) giay.classList.add('cho'); else giay.replaceChildren(h('p', { cls: 'sub' }, 'Đang mở trang sách…')); } }, 220);
      try {
        const i = h('img', { alt: tenDu(b) + ', ' + trangTen(f).replace(/^\S/, x => x.toLowerCase()) }); i.src = await PG.image(f); await i.decode().catch(() => new Promise((ok, no) => { if (i.complete && i.naturalWidth) ok(); else { i.onload = ok; i.onerror = no; } })); clearTimeout(cham); if (me !== lan) return;
        giay.className = 'giay' + (b.khoa && f !== 'b001' ? ' le' : '') + (z === 2 ? ' to' : '') + (d > 0 ? ' toi' : d < 0 ? ' lui' : ''); giay.replaceChildren(i); vung(); const n = PG.near(f, 1); if (n) PG.image(n).then(s => { new Image().src = s; }).catch(() => { });
      } catch (e) { clearTimeout(cham); if (me === lan) { giay.className = 'giay'; giay.replaceChildren(h('div', { cls: 'hong' }, h('p', {}, 'Không tải được trang này. Em kiểm tra mạng rồi thử lại.'), btn('Thử lại', () => hien(0)))); } }
    }
    function moMuc() { const d = h('dialog', { cls: 'pg dmuc', 'data-k': 'sach', 'aria-label': 'Mục lục' }), M = mucLuc(b, x => { d.close(); toi(x); }); add(d, h('div', { cls: 'bar3' }, h('b', {}, 'Mục lục'), h('span', { cls: 'grow' }), btn('Đóng', () => d.close(), 'go')), h('div', { cls: 'pan' }, M.el)); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); const c = M.cap(f); if (c) c.scrollIntoView({ block: 'center' }); }

    // vuốt ngang để lật trang, khi trang chưa phóng to
    let x0 = null, y0 = 0, t0 = 0; khung.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; t0 = e.timeStamp; }, { passive: true });
    khung.addEventListener('touchend', e => { if (x0 === null || z === 2 || (window.visualViewport && visualViewport.scale > 1.02)) return; const p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0; x0 = null; if (Math.abs(dx) > 56 && Math.abs(dx) > 1.8 * Math.abs(dy) && e.timeStamp - t0 < 700) buoc(dx < 0 ? 1 : -1); }, { passive: true });
    K.keys = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return; if (e.key === 'ArrowRight' && z === 1) buoc(1); else if (e.key === 'ArrowLeft' && z === 1) buoc(-1); else if (e.key === 'Escape' && mo) { dung(); mo = null; vung(); } };
    add(m, add(w, h('div', { cls: 'to-sach' }, khung, h('div', { cls: 'foot' }, h('div', { cls: 'row lat' }, truoc, chon, sau, btn([ic('muc', 20), h('span', {}, 'Mục lục')], moMuc, 'bmuc', { 'aria-label': 'Mục lục' }), zb))),
      h('aside', { cls: 'ben' }, bai, h('section', { cls: 'cmuc' }, h('h2', {}, 'Mục lục'), muc.el), b.pdf ? h('section', {}, h('a', { cls: 'btn', href: 'sach/' + b.pdf[0], download: tenDu(b) + '.pdf' }, ic('tai', 20), 'Tải PDF, ' + b.pdf[1])) : null)));
    phong(); hien(0);
  }
  V.sach = m => { const b = SACHS.find(x => x.k === K.S.ui.gt); return b ? doc(m, b) : ke(m); };
})();
