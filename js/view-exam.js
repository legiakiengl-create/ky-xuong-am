// Thi thử: hồ sơ thi theo từng trường, có tính giờ và giới hạn số lần nghe.
(function () {
  const { h, add, btn, ibtn, sel, say, mark, ten, pct, V, track } = K, { T, Au, Gen, Score2: Staff, WEEK7 } = window;
  const PROF = [
    { n: 'Nhạc viện TP.HCM: Thanh nhạc, Biểu diễn', src: 'xướng âm và vấn đáp kiến thức; theo trang tổng hợp tuyển sinh 2026', steps: ['xa', 'ly'], lv: [11, 12, 14] },
    { n: 'Nhạc viện TP.HCM: Âm nhạc học', src: 'ghi âm đơn điệu và hợp điệu, xướng âm; theo trang tổng hợp tuyển sinh 2026', steps: ['ga', 'hd', 'xa'], lv: [13, 14, 15] },
    { n: 'Học viện Âm nhạc Quốc gia Việt Nam: đại học', src: 'ghi âm đơn điệu và hợp điệu; độ khó theo thông báo năm 2022', steps: ['ga', 'hd'], lv: [15] },
    { n: 'Học viện Âm nhạc Huế: Lý luận, Sáng tác', src: 'ghi âm đơn điệu và hợp điệu, xướng âm; theo trang tổng hợp tuyển sinh 2026', steps: ['ga', 'hd', 'xa'], lv: [14, 15] }
  ];
  const STEP = { xa: 'Xướng âm', ga: 'Ghi âm đơn điệu', hd: 'Ghi âm hợp điệu', ly: 'Nhạc lý' }, HOW = { xa: '1 bài 8 ô nhịp, xem bài 60 giây, hát một lần, không nghe mẫu.', ly: '10 câu trắc nghiệm trong 10 phút.', ga: '8 ô nhịp, nghe cả bài 3 lần, mỗi câu 2 lần, làm trong 20 phút.', hd: '8 ô nhịp hai bè, nghe cả bài 3 lần, mỗi câu 2 lần, làm trong 20 phút.' }, KEY = { xa: 'xa', ga: 'ga', hd: 'ga', ly: 'ly' };
  V.thi = m => {
    const S = K.S, pf = PROF[S.set.prof] || PROF[0], n = K.left(), old = S.hist.filter(x => x.k === 'thi').slice(-6), w = h('div', { cls: 'wrap' });
    K.stage(m, 'thi', { size: 'mid', title: 'Thi thử', pose: 'dong', say: old.length ? 'Lần gần nhất em được ' + ten(old[old.length - 1].s) + '. Vào phòng, thở sâu, nhìn hết bài rồi hãy bắt đầu.' : 'Làm như thi thật: tắt chuông, ngồi thẳng, không dừng giữa chừng. Thi quen ở nhà thì ngày thi đỡ run.' });
    add(m, w); add(w, h('section', {}, h('div', { cls: 'ctl' }, sel('prof', 'Hồ sơ thi', PROF.map((x, i) => [i, x.n]), S.set.prof, v => { S.set.prof = +v; K.save(); K.refresh(); }, 'wide')), h('ul', { cls: 'parts' }, pf.steps.map((s, i) => h('li', { 'data-k': KEY[s] }, h('span', { cls: 'chip k' }, K.ic(KEY[s], 23)), h('span', {}, h('b', {}, 'Phần ' + (i + 1) + ': ' + STEP[s]), h('small', {}, HOW[s]))))), h('div', { cls: 'row' }, ibtn('play', 'Bắt đầu thi', () => start(m, pf), 'go big')), h('p', { cls: 'sub' }, 'Phần thi: ' + pf.src + '. Số lần nghe, thời gian và thang điểm là mặc định của app, không phải quy chế của trường. Em đối chiếu với thông báo tuyển sinh mới nhất nhé.')));
    if (old.length) add(w, h('section', {}, h('h2', {}, 'Các lần thi gần đây'), h('div', { cls: 'marks' }, old.map(x => mark(ten(x.s), x.d.slice(8) + '/' + x.d.slice(5, 7))))));
    add(w, h('section', {}, h('h2', {}, 'Bảy ngày trước khi thi'), h('ol', { cls: 'days' }, WEEK7.map((x, i) => h('li', { cls: n !== null && 7 - n === i ? 'now' : '' }, h('b', {}, x[0] + ': ' + x[1]), h('span', {}, x[2]))))));
  };
  function start(m, pf) {
    const res = [], sd = K.seed(); let i = -1; Au.on(); m.textContent = ''; const st = K.stage(m, 'thi', { size: 'low', title: 'Đang thi', sub: pf.n, pose: 'dong', back: () => K.go('thi'), backLabel: 'Bỏ bài thi' }), body = h('div', { cls: 'wrap' }); add(m, body); scrollTo(0, 0); nx();
    function nx() {
      K.halt(); K.keys = null; body.textContent = ''; if (++i >= pf.steps.length) return end(); const s = pf.steps[i], lv = pf.lv[(sd + i) % pf.lv.length], tm = h('span', { cls: 'timer', role: 'timer' }), v = h('div'); st.querySelector('h1').textContent = 'Phần ' + (i + 1) + '/' + pf.steps.length + ': ' + STEP[s]; add(body, h('div', { cls: 'row end' }, h('span', { cls: 'sub' }, HOW[s]), tm), v); scrollTo(0, 0);
      const clock = (sec, f) => { const e = Date.now() + sec * 1000, my = i, iv = setInterval(tick, 250); function tick() { if (my !== i || !tm.isConnected) return clearInterval(iv); const l = Math.max(0, Math.ceil((e - Date.now()) / 1000)); tm.textContent = Math.floor(l / 60) + ':' + String(l % 60).padStart(2, '0'); if (!l) { clearInterval(iv); f(); } } tick(); };
      if (s === 'ga' || s === 'hd') { const D = K.dict(v, { ...Gen.make(lv, sd + i, { bars: 8 }), lv, two: s === 'hd' }, { exam: { done: r => { res.push([STEP[s], r.tot, 'cao độ ' + pct(r.pitch) + ', tiết tấu ' + pct(r.rhythm)]); nx(); } } }); clock(1200, () => { K.toast('Hết giờ, app tự nộp bài.'); const b = i; D.grade(true); if (b === i) { res.push([STEP[s], 0, 'chưa hoàn thành']); nx(); } }); }
      else if (s === 'xa') {
        const skip = t => { res.push([STEP[s], null, t]); nx(); }, fin = r => { if (!r.ok) { add(v, say(r.why, 'nghi'), h('div', { cls: 'row' }, btn('Bỏ phần này', () => skip('không chấm được')))); return; } const t = r.rhythm === null ? r.pitch * .75 + r.flow * .25 : r.pitch * .55 + r.rhythm * .3 + r.flow * .15; res.push([STEP[s], t, 'cao độ ' + pct(r.pitch) + ', vào nhịp ' + pct(r.rhythm) + ', liền mạch ' + pct(r.flow)]); nx(); };
        K.sing(v, { ...Gen.make(lv, sd + i, { bars: 8 }), title: 'Đề xướng âm' }, { exam: fin }); add(v, btn('Bỏ phần này, không có micro', () => skip('đã bỏ qua'), 'txt')); clock(60, () => K.toast('Hết thời gian xem bài. Em bấm Hát nhé.'));
      } else { let k = 0, ok = 0; (function q1() { v.textContent = ''; if (k >= 10) { res.push([STEP[s], ok * 10, ok + '/10 câu đúng']); return nx(); } const q = K.question('ly'), sf = h('div', { cls: 'staffq' }); add(v, h('h3', {}, 'Câu ' + (k + 1) + '/10. ' + q.q), q.staff ? sf : null, h('div', { cls: 'opts' }, q.o.map(x => btn(x, () => { k++; if (x === q.a) ok++; q1(); })))); if (q.staff) Staff.draw(sf, q.staff); })(); clock(600, () => { k = 10; res.push([STEP[s], ok * 10, ok + '/10 câu đúng']); nx(); }); }
    }
    function end() {
      const g = res.filter(r => r[1] !== null), a = g.length ? g.reduce((s, r) => s + r[1], 0) / g.length : 0; if (g.length) K.log('thi', 0, a); st.querySelector('h1').textContent = 'Kết quả thi thử'; const low = [...g].sort((x, y) => x[1] - y[1])[0], F = { 'Xướng âm': 'xa', 'Ghi âm đơn điệu': 'ga', 'Ghi âm hợp điệu': 'ga', 'Nhạc lý': 'ly' };
      add(body, say([h('p', {}, h('b', {}, !g.length ? 'Em chưa làm phần nào được chấm.' : a >= 85 ? 'Phong độ này đi thi được rồi.' : a >= 70 ? 'Đạt. Giữ nhịp luyện là ổn.' : 'Còn thời gian mà. Biết chỗ yếu là có cái để tập.')), low && low[1] < 85 ? h('p', {}, 'Phần thấp nhất là ' + low[0].toLowerCase() + ', ' + ten(low[1]) + ' điểm. Hai ngày tới mình ưu tiên phần này.') : null].filter(Boolean), a >= 70 ? 'khen' : 'day', { res: 1 }), h('div', { cls: 'marks' }, mark(g.length ? ten(a) : '–', 'trung bình ước lượng', 1), res.map(r => mark(r[1] === null ? '–' : ten(r[1]), r[0] + ', ' + r[2]))), h('div', { cls: 'row' }, low && low[1] < 85 ? btn('Luyện ' + low[0].toLowerCase(), () => K.tab(F[low[0]]), 'go') : null, btn('Thi đề khác', () => K.go('thi'), low && low[1] < 85 ? '' : 'go'), btn('Về trang Hôm nay', () => K.tab('home'))));
    }
  }
  void track;
})();
