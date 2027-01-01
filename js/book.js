// Trang sách: hình trang in tương ứng với từng bài, lấy từ thư mục sach/. Đọc cả cuốn thì vào mục Giáo trình (view-sach.js).
(function () {
  const W = window, K = W.K, D = W.SACH, { trangSo: page, trangTen: ten, sachCua } = W, { h, btn, add, ic } = K, open = new Set();
  try { localStorage.removeItem('ky-xuong-am:sach'); } catch (e) { } // bản cũ có lưu khóa mở sách trên máy, nay không cần nữa
  // tải xong hình rồi mới trả về đường dẫn, để nơi gọi biết lúc nào hình hỏng mà báo
  const image = f => new Promise((ok, no) => { const u = 'sach/' + f + '.webp', i = new Image(); i.onload = () => ok(u); i.onerror = () => no(Error('mang')); i.src = u; });
  const parse = s => s.split(';').map(x => { const [f, a, b] = x.split(','); return { f, a: a / 1000, b: b / 1000 }; }), NAME = f => K.SB[sachCua(f).k], where = L => { const p = [...new Set(L.map(x => page(x.f)))]; return NAME(L[0].f) + ', ' + (p.length === 1 ? ten(L[0].f).replace(/^\S/, c => c.toLowerCase()) : 'trang ' + p.join(', ')); };

  // ---------- Xem cả trang, phóng to, lật trang ----------
  // trang liền trước, liền sau trong cùng cuốn sách; không có thì null
  const near = (f, s) => { const P = sachCua(f).P; return P[P.indexOf(f) + s] || null; };
  function full(L) {
    let f = L[0].f, z = 1; const pic = h('div', { cls: 'pic' }), wrap = h('div', { cls: 'pan', tabindex: '0' }, pic), ti = h('b', { role: 'status' }), zb = btn('', () => { z = z === 1 ? 2 : 1; face(); fit(); }), face = () => { const t = z === 1 ? 'Phóng to' : 'Thu nhỏ'; zb.setAttribute('aria-label', t); zb.replaceChildren(ic(z === 1 ? 'to' : 'nho', 20), h('span', {}, t)); }, d = h('dialog', { cls: 'pg', 'aria-label': 'Trang sách' });
    const fit = () => { const cx = (wrap.scrollLeft + wrap.clientWidth / 2) / Math.max(1, wrap.scrollWidth), cy = (wrap.scrollTop + wrap.clientHeight / 2) / Math.max(1, wrap.scrollHeight); pic.style.width = z === 1 ? '' : 'max(200%, 1100px)'; pic.style.maxWidth = z === 1 ? '' : 'none'; wrap.scrollLeft = cx * wrap.scrollWidth - wrap.clientWidth / 2; wrap.scrollTop = cy * wrap.scrollHeight - wrap.clientHeight / 2; };
    const show = () => { ti.textContent = where([{ f }]); pv.disabled = !near(f, -1); nx.disabled = !near(f, 1); pic.replaceChildren(h('p', { cls: 'sub' }, 'Đang mở trang sách…')); const me = f; image(f).then(u => { if (me !== f) return; const i = h('img', { alt: where([{ f }]), onload: () => { const x = L.find(y => y.f === f); if (x && x.b - x.a < .98) wrap.scrollTop = Math.max(0, x.a * pic.scrollHeight - 40); } }); i.src = u; pic.replaceChildren(i, ...L.filter(x => x.f === f && x.b - x.a < .98).map(x => h('i', { style: 'top:' + x.a * 100 + '%;height:' + (x.b - x.a) * 100 + '%' }))); }).catch(() => pic.replaceChildren(h('p', {}, 'Không tải được trang này. Em kiểm tra mạng rồi mở lại.'))); };
    const go = s => { f = near(f, s) || f; wrap.scrollTop = 0; show(); }, pv = btn(ic('back', 20), () => go(-1), 'ico', { 'aria-label': 'Trang trước' }), nx = btn(ic('next', 20), () => go(1), 'ico', { 'aria-label': 'Trang sau' });
    add(d, h('div', { cls: 'bar3' }, pv, ti, nx, h('span', { cls: 'grow' }), zb, btn('Đóng', () => d.close(), 'go')), wrap); d.addEventListener('close', () => d.remove()); d.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'ArrowLeft' && !pv.disabled && z === 1) go(-1); if (e.key === 'ArrowRight' && !nx.disabled && z === 1) go(1); }); K.halt(); face(); document.body.append(d); d.showModal(); show();
  }

  // ---------- Hình cắt đúng phần bài, đặt ngay dưới bản nhạc ----------
  // k: B, A, D1, D2, D3 bài xướng âm; R tiết tấu; D ghi âm; L bài giảng; G đọc gam. o.shut: đóng sẵn; o.goc: ghi chú khi hình là bản gốc ở giọng khác
  K.book = (k, n, o = {}) => {
    const s = D && D[k] && D[k][n]; if (!s) return null; const L = parse(s), whole = L.every(x => x.b - x.a > .98), body = h('div', { cls: 'bk' }), id = k + n, u = K.S.ui;
    const draw = () => {
      body.replaceChildren(whole ? h('div', { cls: 'thumbs' }, L.map(x => { const b = h('button', { type: 'button', 'aria-label': 'Mở ' + where([x]), onclick: () => full([x]) }, h('span', { cls: 'th' }), h('small', {}, 'Trang ' + page(x.f))); image(x.f).then(v => { const i = h('img', { alt: '' }); i.src = v; b.firstChild.replaceChildren(i); }).catch(() => { }); return b; }))
        : h('div', {}, L.map(x => { const c = h('button', { type: 'button', cls: 'crop', 'aria-label': 'Xem cả trang ' + page(x.f), onclick: () => full(L.filter(y => y.f === x.f)) }, h('span', { cls: 'sub' }, 'Đang mở trang sách…')); image(x.f).then(v => { const i = h('img', { alt: 'Hình bài in trong ' + where([x]) }); i.onload = () => { c.style.aspectRatio = i.naturalWidth + '/' + Math.round(i.naturalHeight * (x.b - x.a)); i.style.transform = 'translateY(' + -100 * x.a + '%)'; /* phần trăm tính theo chính tấm hình nên cắt đúng ở mọi cỡ màn hình */ c.style.minHeight = '0'; c.replaceChildren(i); }; i.src = v; }).catch(() => c.replaceChildren(h('span', { cls: 'sub' }, 'Không tải được hình. Em kiểm tra mạng rồi mở lại.'))); return c; }), h('div', { cls: 'row' }, btn('Xem cả trang', () => full(L), 'sm'), btn('Mở trong Giáo trình', () => K.moSach(L[0].f), 'sm'))));
    };
    const want = !o.shut && (open.has(id) || u.sach === true), d = h('details', { cls: 'book', ontoggle: () => { if (!d.isConnected) return; if (d.open) { open.add(id); if (!o.shut) u.sach = true; if (!body.firstChild) draw(); } else { open.delete(id); if (!o.shut) u.sach = false; } K.save(); } }, h('summary', {}, (whole ? 'Trang sách của chặng này' : o.goc ? 'Hình bản gốc, ' + o.goc : 'Hình trong sách') + ' (' + where(L) + ')'), body);
    if (want) { d.open = true; draw(); } return d;
  };
  // phần dùng chung với mục Giáo trình
  K.pg = { parse, image, near };
})();
