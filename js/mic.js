// Thanh mức tiếng hiện lúc hát, và phần Thử micro trong trang Của em. Thanh có chiều cao cố định, chữ luôn nằm trên một dòng: tên nốt đổi liên tục mà không đẩy bản nhạc bên dưới.
(function () {
  const { h, add, btn, sel } = K, { Au, Score, Voice } = window;
  // mức tiếng (dB so với mức tối đa) đổi ra phần của thanh: -78 dB là im phăng phắc, -20 dB là hát to sát máy
  const part = db => Math.max(0, Math.min(1, (db + 78) / 58)), DOT = { low: 1, no: 1, hot: 1 };
  K.meter = (o = {}) => {
    const bar = h('i'), nm = h('b'), tip = h('span', { role: 'status' }), el = h('div', { cls: 'mic' + (o.names ? ' ten' : ''), hidden: true }, h('div', { cls: 'mb', 'aria-hidden': 'true' }, bar), o.names ? nm : null, tip);
    let v = -90, avg = null, hot = 0, t0 = 0, tv = 0, drawn = 0, was = '', kind = '';
    const put = (k, s) => { if (s !== was) { tip.textContent = was = s; } if (k !== kind) { kind = k; el.classList.toggle('low', !!DOT[k]); } };
    const me = {
      el, on() { v = -90; avg = null; hot = t0 = tv = 0; was = kind = ''; nm.textContent = ''; el.hidden = false; put('', 'Đang nghe…'); }, off() { el.hidden = true; },
      level(db, pk, t) { v = Math.max(db, v - 1.3); hot = pk > .985 ? hot + 1 : hot * .97; const n = performance.now(); if (n - drawn > 45) { drawn = n; bar.style.transform = 'scaleX(' + part(v).toFixed(3) + ')'; } if (!t0) t0 = t; if (hot > 6) put('hot', 'To quá bị rè, em lùi ra chút'); else if (t - (tv || t0) > (o.wait || 3)) put('no', v < -74 ? 'Micro chưa có tiếng' : 'Chưa nghe ra giọng hát'); },
      frame(q) { if (q.m === null) return; tv = q.t; avg = avg === null ? q.db : avg + (q.db - avg) * .02; if (o.names) { const s = K.nm(K.spell(Math.round(q.m), o.sig || 0)); if (nm.textContent !== s) nm.textContent = s; } if (hot <= 6) avg < -66 ? put('low', 'Hơi nhỏ, em lại gần máy') : put('ok', 'Nghe rõ'); }
    }; return me;
  };
  // micro tai nghe Bluetooth chỉ thu dải tiếng gọi điện, đục và trễ hơn hẳn
  let told = false; K.btWarn = () => { if (told || !Au.mic || !Au.mic.bt) return; told = true; K.toast('Đang thu bằng micro tai nghe Bluetooth nên tiếng đục và trễ. Vào Của em, phần Micro, chọn micro của máy sẽ rõ hơn.'); };
  // ---------- Thử micro ----------
  K.micTest = () => {
    const S = K.S, mt = K.meter({ names: true, wait: 2 }), out = h('div', { role: 'status' }), pick = h('div'), go = btn('Thử micro', run, 'go'); let url = null;
    async function list() { const L = await Au.devices(), named = L.filter(d => d.label); pick.replaceChildren(...(named.length > 1 ? [sel('micro', 'Micro đang dùng', [['', 'Để máy tự chọn'], ...named.filter(d => d.deviceId !== 'default').map(d => [d.deviceId, d.label])], S.set.mic, v => { S.set.mic = Au.device = v; K.save(); })] : [])); }
    async function run() {
      K.halt(); Au.on(); out.textContent = ''; const r = K.now(); try { await Au.openMic(); } catch (e) { return add(out, h('p', { cls: 'loi' }, K.micErr(e))); } if (r !== K.now()) return Au.closeMic(); const label = Au.mic.label, bt = Au.mic.bt; list(); go.disabled = true; mt.on(); Au.record(); add(out, h('p', {}, 'Em ngân một nốt “la” trong 5 giây, đứng cách máy như lúc học.')); Au.listen(q => mt.frame(q), { level: mt.level });
      setTimeout(async () => {
        go.disabled = false; mt.off(); if (r !== K.now()) return; Au.hush(); const F = Au.heard(), b = await Au.endRecord(); Au.closeMic(); if (url) URL.revokeObjectURL(url); url = b ? URL.createObjectURL(b) : null; const D = F.map(f => f.db).sort((x, y) => x - y), V = F.filter(f => f.m !== null), sec = V.length * Voice.HOP, lv = V.length ? Score.med(V.map(f => f.db)) : -99, nz = D[Math.floor(D.length * .1)] || -99, top = D[D.length - 1] || -99;
        const t = top < -78 ? ['Micro không có tiếng.', 'Xem micro có bị tắt hay bị che không, hoặc chọn micro khác ở dưới rồi thử lại.'] : sec < .8 ? ['Có tiếng nhưng chưa nghe ra giọng hát.', 'Em ngân một nốt dài, rõ tiếng rồi thử lại.'] : sec < 4.2 && lv - nz < 8 ? ['Nghe được giọng, nhưng xung quanh ồn.', 'Tắt quạt, đóng cửa hoặc lại gần máy hơn.'] : lv < -66 ? ['Nghe được, nhưng tiếng rất nhỏ.', 'Em lại gần máy, cách khoảng một gang tay.'] : ['Micro nghe rõ.', 'Đứng cách máy như vậy là hát được.'];
        out.textContent = ''; add(out, h('p', {}, h('b', {}, t[0]), ' ' + t[1]), bt ? h('p', {}, 'Đây là micro tai nghe Bluetooth, tiếng đục và trễ. Nên chọn micro của máy.') : null, url ? h('audio', { controls: true, src: url }) : null, h('p', { cls: 'sub' }, (label ? 'Micro: ' + label + '. ' : '') + 'Mức giọng ' + Math.round(lv) + ' dB, tiếng nền ' + Math.round(nz) + ' dB, nghe ra giọng ' + sec.toFixed(1).replace('.', ',') + ' giây.'));
      }, 5600);
    }
    list(); return h('div', { cls: 'mtest' }, h('div', { cls: 'row' }, go), mt.el, out, pick);
  };
})();
