// Trang sách: hình trang in tương ứng với từng bài. Hình trong thư mục sach/ được khóa (AES-GCM) bằng mã mở sách, vì trang web công khai còn sách thì có bản quyền.
// Mã nhập một lần: khóa đã suy ra nằm trên máy, mã đi theo tài khoản nếu có đăng nhập.
(function () {
  const W = window, K = W.K, D = W.SACH, { h, add, btn, ibtn, ic } = K, LS = 'ky-xuong-am:sach', enc = s => new TextEncoder().encode(s), cs = W.crypto && W.crypto.subtle, on = !!(D && cs);
  const norm = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), to64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
  let key = null, asking = null; const imgs = new Map(), open = new Set();
  const fetchBin = async f => { const r = await fetch('sach/' + f + '.bin'); if (!r.ok) throw Error('mang'); return r.arrayBuffer(); }, dec = (k, f, b) => cs.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12), additionalData: enc(f) }, k, b.slice(12));
  const use = raw => cs.importKey('raw', raw, 'AES-GCM', true, ['decrypt']);
  async function derive(ma) { const p = await cs.importKey('raw', enc(norm(ma)), 'PBKDF2', false, ['deriveKey']); return cs.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(D.salt.match(/../g), x => parseInt(x, 16)), iterations: D.vong }, p, { name: 'AES-GCM', length: 256 }, true, ['decrypt']); }
  const fits = async k => { const b = await fetchBin('kiem'); try { await dec(k, 'kiem', b); return true; } catch (e) { return false; } };
  // khóa có sẵn trên máy, hoặc suy từ mã đi theo tài khoản
  const ready = () => key ? Promise.resolve(key) : asking = asking || (async () => { try { const s = localStorage.getItem(LS); if (s) return key = await use(un64(s)); if (K.S.set.sach) { const k = await derive(K.S.set.sach); if (await fits(k)) { keep(k); return key = k; } } } catch (e) { } return null; })().finally(() => { asking = null; });
  async function keep(k) { try { localStorage.setItem(LS, to64(await cs.exportKey('raw', k))); } catch (e) { } }
  async function unlock(ma) { const k = await derive(ma); if (!await fits(k)) return false; key = k; await keep(k); K.S.set.sach = norm(ma); K.save(); return true; }
  function lock() { key = null; imgs.forEach(p => p.then(u => URL.revokeObjectURL(u)).catch(() => { })); imgs.clear(); try { localStorage.removeItem(LS); } catch (e) { } K.S.set.sach = ''; K.save(); }
  const image = f => { if (!imgs.has(f)) { const p = fetchBin(f).then(b => dec(key, f, b)).then(b => URL.createObjectURL(new Blob([b], { type: 'image/webp' }))); p.catch(() => imgs.delete(f)); imgs.set(f, p); } return imgs.get(f); };
  const parse = s => s.split(';').map(x => { const [f, a, b] = x.split(','); return { f, a: a / 1000, b: b / 1000 }; }), NAME = { b: 'Quyển 1', a: 'Giáo trình' }, page = f => f[0] === 'b' ? +f.slice(1) - 5 : +f.slice(1) + 2, where = L => { const p = [...new Set(L.map(x => page(x.f)))]; return NAME[L[0].f[0]] + ', trang ' + p.join(', '); };

  // ---------- Xem cả trang, phóng to, lật trang ----------
  const LAST = { b: [6, 113], a: [5, 44] };
  function full(L) {
    let f = L[0].f, z = 1; const pic = h('div', { cls: 'pic' }), wrap = h('div', { cls: 'pan', tabindex: '0' }, pic), ti = h('b', { role: 'status' }), zb = btn('', () => { z = z === 1 ? 2 : 1; face(); fit(); }), face = () => { const t = z === 1 ? 'Phóng to' : 'Thu nhỏ'; zb.setAttribute('aria-label', t); zb.replaceChildren(ic(z === 1 ? 'to' : 'nho', 20), h('span', {}, t)); }, d = h('dialog', { cls: 'pg', 'aria-label': 'Trang sách' });
    const fit = () => { const cx = (wrap.scrollLeft + wrap.clientWidth / 2) / Math.max(1, wrap.scrollWidth), cy = (wrap.scrollTop + wrap.clientHeight / 2) / Math.max(1, wrap.scrollHeight); pic.style.width = z === 1 ? '' : 'max(200%, 1100px)'; pic.style.maxWidth = z === 1 ? '' : 'none'; wrap.scrollLeft = cx * wrap.scrollWidth - wrap.clientWidth / 2; wrap.scrollTop = cy * wrap.scrollHeight - wrap.clientHeight / 2; };
    const show = () => { const k = f[0], n = +f.slice(1); ti.textContent = NAME[k] + ', trang ' + page(f); pv.disabled = n <= LAST[k][0]; nx.disabled = n >= LAST[k][1]; pic.replaceChildren(h('p', { cls: 'sub' }, 'Đang mở trang sách…')); const me = f; image(f).then(u => { if (me !== f) return; const i = h('img', { alt: NAME[k] + ', trang ' + page(f), onload: () => { const x = L.find(y => y.f === f); if (x && x.b - x.a < .98) wrap.scrollTop = Math.max(0, x.a * pic.scrollHeight - 40); } }); i.src = u; pic.replaceChildren(i, ...L.filter(x => x.f === f && x.b - x.a < .98).map(x => h('i', { style: 'top:' + x.a * 100 + '%;height:' + (x.b - x.a) * 100 + '%' }))); }).catch(() => pic.replaceChildren(h('p', {}, 'Không tải được trang này. Em kiểm tra mạng rồi mở lại.'))); };
    const go = s => { f = f[0] + String(+f.slice(1) + s).padStart(f.length - 1, '0'); wrap.scrollTop = 0; show(); }, pv = btn(ic('back', 20), () => go(-1), 'ico', { 'aria-label': 'Trang trước' }), nx = btn(ic('next', 20), () => go(1), 'ico', { 'aria-label': 'Trang sau' });
    add(d, h('div', { cls: 'bar3' }, pv, ti, nx, h('span', { cls: 'grow' }), zb, btn('Đóng', () => d.close(), 'go')), wrap); d.addEventListener('close', () => d.remove()); d.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'ArrowLeft' && !pv.disabled && z === 1) go(-1); if (e.key === 'ArrowRight' && !nx.disabled && z === 1) go(1); }); K.halt(); face(); document.body.append(d); d.showModal(); show();
  }

  // ---------- Ô nhập mã ----------
  function ask(done) {
    const i = h('input', { type: 'text', id: 'ma-sach', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: '24', placeholder: 'KIN-XXXX-XXXX-XXXX' }), er = h('p', { cls: 'sub', role: 'status' }), b = h('button', { type: 'submit', cls: 'btn go' }, 'Mở sách');
    return h('form', { cls: 'ma', onsubmit: async e => { e.preventDefault(); if (norm(i.value).length < 6) { er.textContent = 'Em nhập đủ mã nhé.'; return; } b.disabled = true; er.textContent = 'Đang mở…'; try { if (await unlock(i.value)) return done(); er.textContent = 'Mã chưa đúng. Em kiểm tra lại từng ký tự.'; } catch (x) { er.textContent = 'Không tải được. Em kiểm tra mạng rồi thử lại.'; } b.disabled = false; } }, h('p', {}, 'Hình trang sách có bản quyền nên được khóa. Nhập mã mở sách một lần là xem được mọi trang.'), h('div', { cls: 'row' }, h('label', {}, h('span', { cls: 'an' }, 'Mã mở sách'), i), b), er);
  }

  // ---------- Hình cắt đúng phần bài, đặt ngay dưới bản nhạc ----------
  // k: B, A bài xướng âm; R tiết tấu; D ghi âm; L bài giảng; G đọc gam. o.shut: đóng sẵn
  K.book = (k, n, o = {}) => {
    const s = on && D[k] && D[k][n]; if (!s) return null; const L = parse(s), whole = L.every(x => x.b - x.a > .98), body = h('div', { cls: 'bk' }), id = k + n, u = K.S.ui;
    const draw = async () => {
      if (!await ready()) { body.replaceChildren(ask(() => { u.sach = true; K.save(); document.querySelectorAll('details.book').forEach(x => x.dispatchEvent(new Event('mo'))); })); return; }
      body.replaceChildren(whole ? h('div', { cls: 'thumbs' }, L.map(x => { const b = h('button', { type: 'button', 'aria-label': 'Mở ' + where([x]), onclick: () => full([x]) }, h('span', { cls: 'th' }), h('small', {}, 'Trang ' + page(x.f))); image(x.f).then(v => { const i = h('img', { alt: '' }); i.src = v; b.firstChild.replaceChildren(i); }).catch(() => { }); return b; }))
        : h('div', {}, L.map(x => { const c = h('button', { type: 'button', cls: 'crop', 'aria-label': 'Xem cả trang ' + page(x.f), onclick: () => full(L.filter(y => y.f === x.f)) }, h('span', { cls: 'sub' }, 'Đang mở trang sách…')); image(x.f).then(v => { const i = h('img', { alt: 'Hình bài in trong ' + where([x]) }); i.onload = () => { c.style.aspectRatio = i.naturalWidth + '/' + Math.round(i.naturalHeight * (x.b - x.a)); i.style.transform = 'translateY(' + -100 * x.a + '%)'; /* phần trăm tính theo chính tấm hình nên cắt đúng ở mọi cỡ màn hình */ c.style.minHeight = '0'; c.replaceChildren(i); }; i.src = v; }).catch(() => c.replaceChildren(h('span', { cls: 'sub' }, 'Không tải được hình. Em kiểm tra mạng rồi mở lại.'))); return c; }), h('div', { cls: 'row' }, btn('Xem cả trang', () => full(L), 'sm'))));
    };
    const want = !o.shut && (open.has(id) || u.sach === true), d = h('details', { cls: 'book', ontoggle: () => { if (!d.isConnected) return; if (d.open) { open.add(id); if (!o.shut) u.sach = true; if (!body.firstChild) draw(); } else { open.delete(id); if (!o.shut) u.sach = false; } K.save(); } }, h('summary', {}, (whole ? 'Trang sách của chặng này' : 'Hình trong sách') + ' (' + where(L) + ')'), body);
    d.addEventListener('mo', () => { if (d.open) draw(); }); if (want) { d.open = true; draw(); } return d;
  };
  // trang Của em: đang mở hay khóa
  K.bookSet = () => { if (!on) return null; const w = h('section'), up = async () => { const k = await ready(); w.replaceChildren(h('h2', {}, 'Hình trang sách'), k ? h('p', {}, 'Đã mở. Bài nào lấy từ sách đều có mục "Hình trong sách" ngay dưới bản nhạc.') : ask(up), ...(k ? [btn('Khóa lại trên máy này', () => { lock(); up(); }, 'sm')] : [])); }; up(); return w; };
})();
