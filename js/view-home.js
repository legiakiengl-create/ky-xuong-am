// Trang Hôm nay, bản đồ Lộ trình, trang từng chặng và khung chạy một buổi học.
(function () {
  const { h, add, btn, ibtn, sel, svg, ic, say, stage, track, ten, info, V } = K, { LEVELS, LESSONS, WEEK7, SONGS, kin, T } = window;
  const mins = ids => ids.reduce((s, id) => s + (K.info(id) || { m: 0 }).m, 0), round5 = n => Math.max(5, Math.round(n / 5) * 5), COVER = ['ly', 'tt', 'xa', 'thi'];
  const open = (lv, i, at) => { const S = K.S, a = K.ses(lv, i).ids; let k = at; if (k === undefined) { k = a.findIndex(x => K.st(x) !== 'ok' && !K.st(x)); if (k < 0) k = a.findIndex(x => K.st(x) !== 'ok'); if (k < 0) k = 0; } Object.assign(S.ui, { ses: [lv, i], open: lv, at: k, mine: null }); K.save(); K.go('path'); };
  K.openSes = open;
  function sleeve(lv, i, o = {}) {
    const s = K.ses(lv, i), q = K.sesStat(lv, i), k = COVER[i];
    return h('button', { type: 'button', cls: 'sleeve' + (o.big ? ' big' : '') + (o.now ? ' now' : ''), 'data-k': k, onclick: () => open(lv, i), 'aria-label': 'Buổi ' + (i + 1) + ': ' + s.name + ', đã đạt ' + q.ok + ' trên ' + q.n + ' bài' }, K.disc(q.done ? '' : i + 1, q.pct, { gold: q.done }), h('span', { cls: 'face' }, h('small', {}, (o.big ? 'Chặng ' + lv + ', buổi ' : 'Buổi ') + (i + 1)), h('h4', {}, s.name), h('small', {}, s.goal), h('span', { cls: 'ft' }, q.done ? 'Đã xong' : q.tried ? 'Đạt ' + q.ok + '/' + q.n + ' bài' : q.n + ' bài, ' + round5(mins(s.ids)) + ' phút')));
  }
  // ---------- Vài câu hỏi đầu tiên ----------
  const FROM = [[1, 'Mới bắt đầu, vào từ chặng 1'], [3, 'Đọc được nốt, còn yếu tiết tấu: chặng 3'], [5, 'Chắc Đô trưởng, vào Son trưởng: chặng 5'], [7, 'Chắc giọng trưởng, vào giọng thứ: chặng 7'], [10, 'Xong trình độ 1, vào móc kép: chặng 10'], [13, 'Xong trình độ 2, vào biến âm: chặng 13'], [15, 'Đã học hết sách, chỉ luyện đề: chặng 15']];
  K.meForm = (done, label) => {
    const me = K.S.me, nm = h('input', { type: 'text', id: 'me-name', value: me.name, maxlength: '24', autocomplete: 'given-name', placeholder: 'Ví dụ: Minh' }), dt = h('input', { type: 'date', id: 'me-date', value: me.date, min: K.day() }); let from = me.from, per = me.per;
    const F = FROM.some(x => x[0] === from) ? FROM : [...FROM, [from, 'Chặng ' + from + ': ' + LESSONS[from - 1].short]].sort((a, b) => a[0] - b[0]);
    return h('form', { onsubmit: e => { e.preventDefault(); Object.assign(me, { name: nm.value.trim(), date: dt.value, from, per, set: true }); K.save(); done(); } }, h('div', { cls: 'ctl' }, h('label', {}, 'Thầy gọi em là', nm), h('label', {}, 'Ngày thi, nếu đã biết', dt), sel('me-from', 'Em đang ở đâu', F, from, v => { from = +v; }, 'wide'), sel('me-per', 'Số buổi mỗi tuần', [3, 4, 5, 6, 7].map(n => [n, n + ' buổi']), per, v => { per = +v; })), h('div', { cls: 'row' }, h('button', { type: 'submit', cls: 'btn go' }, label || 'Lưu và vào học'), me.set ? null : btn('Để sau', () => { me.set = true; K.save(); done(); }, 'txt')));
  };
  // ---------- Hôm nay ----------
  const bests = () => Object.entries(K.S.ex).filter(([id]) => id.startsWith('xa:') && K.song(id.slice(3))).sort((a, b) => b[1].b - a[1].b).map(x => x[0]);
  const plan7 = n => { const w = WEEK7[7 - n], B = bests(); return { t: w[0], g: w[1], say: w[2], ids: w[3].map(t => t === 'xa:best1' ? B[0] || 'xa:68' : t === 'xa:best2' ? B[1] || 'xa:75' : t) }; };
  function pace() { // cần bao nhiêu buổi mỗi tuần để xong trước ngày thi, chừa lại tuần cuối
    const n = K.left(), r = K.remain(), per = K.S.me.per; if (n === null || !r) return null; const wk = Math.max(1, n - 7) / 7, need = Math.ceil(r / wk);
    return n <= 7 ? null : need > 7 ? 'Còn ' + r + ' buổi mà chỉ còn ' + (n - 7) + ' ngày trước tuần ôn cuối. Có hôm em phải học hai buổi, hoặc ưu tiên các buổi kiểm tra cuối chặng.' : need > per ? 'Còn ' + r + ' buổi. Em cần ' + need + ' buổi mỗi tuần để kịp chừa tuần cuối ôn thi.' : 'Còn ' + r + ' buổi. Giữ ' + per + ' buổi mỗi tuần là kịp, còn dư thời gian ôn.';
  }
  V.home = m => {
    const S = K.S, me = S.me, cur = K.cur(), n = K.left(), due = K.due(), today = S.hist.filter(x => x.d === K.day()).length, fresh = !me.set && !S.hist.length, hr = new Date().getHours(), nm = me.name.trim();
    const hello = (hr >= 4 && hr < 11 ? 'Chào buổi sáng' : hr >= 11 && hr < 14 ? 'Chào buổi trưa' : hr >= 14 && hr < 18 ? 'Chào buổi chiều' : 'Chào buổi tối') + (nm ? ', ' + nm : ''), last = S.hist.length ? S.hist[S.hist.length - 1].d : null, away = last ? Math.round((new Date(K.day() + 'T12:00') - new Date(last + 'T12:00')) / 864e5) : 0, w7 = n !== null && n >= 1 && n <= 7 ? plan7(n) : null;
    if (fresh) {
      stage(m, 'homnay', { title: 'Chào em, thầy là Jazz Kin', pose: 'chao', say: ['Thầy đi cùng em tới ngày thi: 15 chặng, mỗi chặng bốn buổi, mỗi buổi có gõ, hát, nghe và chép nhạc.'] });
      return add(m, h('div', { cls: 'wrap' }, h('section', {}, h('h2', {}, 'Cho thầy biết vài điều'), h('p', { cls: 'sub' }, 'Thầy dùng để chọn chặng bắt đầu và tính số buổi. Em sửa lại lúc nào cũng được trong phần Của em.'), K.meForm(() => K.go('home'))), K.cloud ? K.cloud.card(true) : null));
    }
    const line = n === 0 ? 'Hôm nay thi rồi. Khởi động giọng mười phút, hát một bài em thuộc nhất, rồi để giọng nghỉ.' : w7 ? w7.say : !cur ? 'Em đã xong cả 60 buổi. Giờ mỗi ngày một đề thi thử và vài bài ôn lại là đẹp.' : away >= 3 ? 'Mấy hôm rồi mới gặp em. Mình ôn vài bài cũ cho nóng tay, rồi học tiếp.' : today ? 'Hôm nay em đã làm ' + today + ' lượt bài. Còn sức thì học tiếp, mệt thì nghỉ, mai gặp lại.' : LESSONS[cur.lv - 1].hi;
    const st = cur && K.sesStat(cur.lv, cur.i);
    stage(m, 'homnay', { title: hello, pose: away >= 3 || !today ? 'chao' : 'day', say: line, row: [n === 0 ? ibtn('mic', 'Khởi động giọng', () => K.goto(bests()[0] || 'gam:1:gam:0'), 'go big') : w7 && w7.ids[0] !== 'thi' ? ibtn('play', 'Làm bài hôm nay', () => K.goto(w7.ids.find(id => (S.ex[id] || {}).d !== K.day()) || w7.ids[0]), 'go big') : w7 || !cur ? ibtn('thithu', 'Vào thi thử', () => K.tab('thi'), 'go big') : ibtn('play', st.tried ? 'Học tiếp' : 'Vào buổi học', () => open(cur.lv, cur.i), 'go big')] });
    const L = h('div'), R = h('div');
    if (w7) add(L, h('section', {}, h('h2', {}, w7.t + ': ' + w7.g), h('ul', { cls: 'tracks' }, w7.ids.map(id => track(id, K.goto)))));
    if (cur && n !== 0) { const s = K.ses(cur.lv, cur.i); add(L, h('section', {}, h('h2', {}, w7 ? 'Nếu còn thời gian' : 'Buổi học hôm nay'), h('div', { cls: 'today' }, sleeve(cur.lv, cur.i, { big: 1 }), h('ul', { cls: 'tracks' }, s.ids.map((id, k) => track(id, () => open(cur.lv, cur.i, k))))))); }
    if (!me.set) add(R, h('section', { cls: 'panel' }, h('h2', {}, 'Cho thầy biết ngày thi'), K.meForm(() => K.go('home'))));
    const D = K.days(), mon = new Date(); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7); const wd = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(d.getDate() + i); return K.day(d); }), k = K.streak(), pc = pace();
    add(R, h('section', {}, h('h2', {}, n !== null ? (n ? 'Còn ' + n + ' ngày tới ngày thi' : 'Hôm nay là ngày thi') : k > 1 ? k + ' ngày liên tiếp' : 'Tuần này'), h('div', { cls: 'week' }, wd.map((d, i) => h('span', { cls: (D.has(d) ? 'on' : '') + (d === K.day() ? ' td' : ''), 'aria-label': (i < 6 ? 'Thứ ' + (i + 2) : 'Chủ nhật') + (D.has(d) ? ', có học' : '') }, h('i', {}, D.has(d) ? ic('check', 20) : null), i < 6 ? 'T' + (i + 2) : 'CN'))), pc ? h('p', {}, pc) : null, n === null && me.set ? h('p', { cls: 'sub' }, 'Biết ngày thi thì điền vào phần Của em, thầy sẽ tính số buổi cần học mỗi tuần.') : null));
    if (K.cloud) add(R, K.cloud.card());
    add(R, h('section', {}, h('h2', {}, 'Ôn lại'), due.length ? h('p', { cls: 'sub' }, (due.length > 4 ? 'Có ' + due.length + ' bài đến lúc ôn. Làm bốn bài đầu là đủ cho hôm nay.' : 'Đến lúc gặp lại những bài này.')) : h('p', { cls: 'sub' }, 'Chưa có bài nào đến hạn. Bài dưới 7 điểm quay lại sau một ngày, bài tốt quay lại thưa dần.'), due.length ? h('ul', { cls: 'tracks' }, due.slice(0, 4).map(id => track(id, K.goto))) : null));
    add(m, h('div', { cls: 'wrap' }, h('div', { cls: 'cols' }, L, R)));
  };

  // ---------- Bản đồ 15 chặng ----------
  function map(m) {
    const cur = K.cur(), tot = Array.from({ length: 15 }, (_, i) => K.lvStat(i + 1)), done = tot.reduce((s, x) => s + x.done, 0), at = cur ? cur.lv : 15;
    stage(m, 'lotrinh', { size: 'mid', title: 'Lộ trình 15 chặng', pose: 'day', say: done ? 'Em đã xong ' + done + ' trên 60 buổi. ' + (cur ? 'Giờ mình đang ở chặng ' + at + ', ' + LESSONS[at - 1].short.toLowerCase() + '.' : 'Trọn lộ trình rồi, thầy mừng lắm.') : 'Đi theo thứ tự thì chắc nhất, vì chặng sau dùng lại mọi thứ của chặng trước.' });
    let last = ''; const ol = h('ol', {}, LEVELS.map((l, i) => { const x = tot[i], gold = x.done === 4, flag = l.stage !== last ? (last = l.stage) : null; return h('li', {}, flag ? h('span', { cls: 'flag' }, flag) : null, cur && l.id === at ? h('span', { cls: 'here' }, svg(kin('chao', { crop: true }))) : null, h('button', { type: 'button', onclick: () => { K.S.ui.open = l.id; K.S.ui.lv = l.id; K.save(); K.go('path'); }, 'aria-label': 'Chặng ' + l.id + ', ' + LESSONS[i].short + ', xong ' + x.done + ' trên 4 buổi' }, K.disc(l.id, x.pct, { gold }), h('b', {}, LESSONS[i].short), h('small', {}, gold ? 'Đĩa vàng' : x.done ? x.done + '/4 buổi' : l.id < (K.S.me.from || 1) && !x.pct ? 'Đã học trước' : ''))); }));
    const NS = 'http://www.w3.org/2000/svg', g = document.createElementNS(NS, 'svg'), box = h('div', { cls: 'map' }, g, ol);
    const lay = () => {
      const C = getComputedStyle(ol).gridTemplateColumns.split(' ').length, W0 = box.clientWidth, H = ol.children[0].getBoundingClientRect().height, r = ol.querySelector('.disc').getBoundingClientRect().width / 2 || 50, cw = W0 / C, P = [];
      [...ol.children].forEach((li, i) => { const row = Math.floor(i / C), c = row % 2 ? C - 1 - i % C : i % C; li.style.gridRow = row + 1; li.style.gridColumn = c + 1; li.classList.toggle('r', c === C - 1); P.push([(c + .5) * cw, row * H + r, row]); });
      const path = n => P.slice(0, n).map((p, i) => { if (!i) return 'M' + p[0] + ' ' + p[1]; const q = P[i - 1]; if (q[2] === p[2]) return 'L' + p[0] + ' ' + p[1]; const s = q[2] % 2 ? -1 : 1, b = cw / 2 - 7; return `C${q[0] + s * b * 1.25} ${q[1]} ${p[0] + s * b * 1.25} ${p[1]} ${p[0]} ${p[1]}`; }).join('');
      g.innerHTML = `<path d="${path(15)}" fill="none" stroke="var(--line)" stroke-width="15" stroke-linecap="round"/><path d="${path(at)}" fill="none" stroke="var(--c)" stroke-width="15" stroke-linecap="round"/><path d="${path(15)}" fill="none" stroke="var(--bg)" stroke-width="2.500" stroke-dasharray="1 12" stroke-linecap="round"/>`;
    };
    add(m, h('div', { cls: 'wrap' }, h('section', {}, box, h('p', { cls: 'sub' }, 'Vòng màu quanh đĩa là số bài đã đạt. Xong cả bốn buổi, đĩa thành đĩa vàng.')), h('section', { cls: 'two' },
      h('div', {}, h('h2', {}, 'Mỗi buổi học thế nào'), h('ul', {}, h('li', {}, 'Mở đầu bằng nhạc lý hoặc tiết tấu cho nóng tay.'), h('li', {}, 'Đọc gam và quãng của giọng sắp hát, sau đó mới xướng âm.'), h('li', {}, 'Kết bằng ghi âm và thẩm âm, lúc tai đã quen giọng. Nghe câu nhạc bốn ô, đoạn nhạc tám ô, hát lại rồi mở bản nhạc đối chứng.'), h('li', {}, 'Buổi được tính là xong khi em làm hết bài và đạt từ 7 điểm ở ít nhất ba phần tư số bài. Bài còn yếu tự chuyển sang phần Ôn lại.'))),
      h('div', {}, h('h2', {}, 'Bảy ngày trước khi thi'), h('ul', { cls: 'days' }, WEEK7.map(w => h('li', {}, h('b', {}, w[0] + ': '), w[1] + ' ' + w[2])))))));
    K.onDraw(box, lay);
  }
  // ---------- Một chặng ----------
  function level(m, lv) {
    const L = LEVELS[lv - 1], X = LESSONS[lv - 1], cur = K.cur(), u = K.S.ui, n = SONGS.filter(s => s.level === lv).length; u.lv = lv;
    stage(m, 'lotrinh', { size: 'mid', title: 'Chặng ' + lv + '. ' + X.short, pose: 'day', say: X.hi, row: [btn([ic('back', 20), 'Bản đồ'], () => { u.open = null; K.save(); K.go('path'); }), lv < 15 ? btn('Chặng ' + (lv + 1), () => { u.open = lv + 1; K.save(); K.go('path'); }) : null] });
    const by = {}; [0, 1, 2, 3].forEach(i => K.ses(lv, i).ids.forEach(id => { const k = info(id).k; (by[k] = by[k] || []).push(id); }));
    add(m, h('div', { cls: 'wrap' }, h('section', {}, h('h2', {}, 'Bốn buổi học'), h('div', { cls: 'sleeves' }, [0, 1, 2, 3].map(i => sleeve(lv, i, { now: cur && cur.lv === lv && cur.i === i })))),
      h('div', { cls: 'two' }, h('section', {}, h('h2', {}, 'Học xong chặng này em sẽ'), h('ul', {}, X.aims.map(a => h('li', {}, a))), h('p', { cls: 'sub' }, L.name + '. ' + (L.book ? 'Ứng với bài ' + L.book + ' của Đọc âm nhạc, Quyển 1. ' : 'Phần nâng cao, ngoài Quyển 1. ') + (n ? 'Trong app có ' + n + ' bài xướng âm của chặng.' : ''))),
        h('section', {}, h('h2', {}, 'Lỗi hay gặp và cách sửa'), h('ul', { cls: 'traps' }, X.traps.map(t => h('li', {}, h('b', {}, t[0]), t[1])))),
        h('section', {}, h('h2', {}, 'Tập khi không có máy'), h('ul', {}, X.off.map(a => h('li', {}, a)))),
        h('section', {}, h('h2', {}, 'Đã đạt đến đâu'), Object.keys(K.SK).filter(k => by[k]).map(k => { const a = by[k], ok = a.filter(x => K.st(x) === 'ok').length; return h('div', { cls: 'stat', 'data-k': k }, h('span', {}, K.SK[k]), h('div', { cls: 'bar' }, h('i', { style: 'width:' + 100 * ok / a.length + '%' })), h('small', {}, ok + '/' + a.length + ' bài')); })))));
  }
  // ---------- Chạy một buổi học ----------
  function player(m) {
    const u = K.S.ui, [lv, i] = u.ses, s = K.ses(lv, i), N = s.ids.length, to = k => { u.at = k; K.save(); K.go('path'); }; if (u.at >= N) return summary(m, s); const at = Math.max(0, u.at || 0), id = s.ids[at], x = info(id); u.lv = lv; m.dataset.k = x.k;
    stage(m, x.k, { size: 'low', title: x.t, sub: 'Chặng ' + lv + ', buổi ' + (i + 1) + ': bài ' + (at + 1) + '/' + N, pose: { ly: 'day', tt: 'trong', xa: 'hat', ta: 'nghe', ga: 'viet' }[x.k], back: () => { u.ses = null; u.open = lv; K.save(); K.go('path'); }, backLabel: 'Về chặng ' + lv });
    const dots = h('div', { cls: 'dots' }), body = h('div'), foot = h('div', { cls: 'row' }), wrap = h('div', { cls: 'wrap' }, dots, body, h('details', { cls: 'list' }, h('summary', {}, 'Danh sách bài của buổi này'), h('ul', { cls: 'tracks' }, s.ids.map((q, k) => track(q, () => to(k), { cur: k === at })))), h('div', { cls: 'foot' }, foot)); add(m, wrap);
    const paint = sc => { dots.replaceChildren(...s.ids.map((q, k) => h('i', { cls: (k === at ? 'cur ' : '') + ({ ok: 'ok', try: 'no' }[K.st(q)] || '') }))); dots.setAttribute('aria-label', 'Bài ' + (at + 1) + ' trên ' + N); const ok = K.st(id) === 'ok', tried = K.st(id); foot.replaceChildren(); add(foot, at ? btn([ic('back', 18), 'Bài trước'], () => to(at - 1), 'sm') : null, h('span', { role: 'status', cls: 'grow' }, sc === undefined ? (tried ? 'Điểm cao nhất ' + ten(K.S.ex[id].b) + '.' : '') : /:doc$/.test(id) ? 'Đã đọc xong.' : sc >= K.PASS ? 'Đạt ' + ten(sc) + '. Mình sang bài tiếp theo.' : 'Được ' + ten(sc) + '. Từ 7,0 là đạt, em thử lại hoặc để ôn sau.'), btn([at + 1 < N ? (tried ? 'Bài tiếp theo' : 'Để sau') : 'Kết thúc buổi học', ic('next', 18)], () => to(at + 1), ok || at + 1 === N && tried ? 'go' : '')); };
    K.onrec = (q, sc) => { if (q === id) paint(sc); }; paint(); K.open(body, id, {});
  }
  function summary(m, s) {
    const u = K.S.ui, q = K.sesStat(s.lv, s.i), bad = s.ids.filter(x => K.st(x) !== 'ok'), nx = K.cur(), un = s.ids.filter(x => !K.st(x)).length;
    stage(m, 'lotrinh', { size: 'mid', title: q.done ? 'Xong buổi ' + (s.i + 1) + ', chặng ' + s.lv : 'Nghỉ tay một chút', pose: q.done ? 'khen' : 'day', say: q.done && un ? 'Buổi này em đã học xong. Thầy mới soạn thêm ' + un + ' bài thẩm âm câu nhạc, em làm thêm lúc nào cũng được.' : q.done ? (bad.length ? 'Tốt lắm. Còn ' + bad.length + ' bài chưa đạt, thầy đã xếp vào phần Ôn lại cho ngày mai.' : 'Bài nào cũng đạt. Đĩa vàng này của em.') : un ? 'Còn ' + un + ' bài em chưa làm. Quay lại lúc nào cũng được, thầy giữ chỗ cho.' : 'Em đã làm hết bài, nhưng mới đạt ' + q.ok + '/' + q.n + '. Hát hoặc gõ chậm lại một lượt các bài chưa đạt nhé.' });
    const goto = k => { u.at = k; K.save(); K.go('path'); }, same = nx && nx.lv === s.lv && nx.i === s.i;
    add(m, h('div', { cls: 'wrap' }, h('div', { cls: 'cols' }, h('section', {}, h('h2', {}, s.name), h('ul', { cls: 'tracks' }, s.ids.map((id, k) => track(id, () => goto(k))))), h('section', { cls: 'fin' }, K.disc(q.done ? '' : s.i + 1, q.pct, { gold: q.done }), h('p', {}, 'Đạt ' + q.ok + ' trên ' + q.n + ' bài.'), h('div', { cls: 'row' }, nx && !same ? btn('Buổi tiếp theo: ' + K.ses(nx.lv, nx.i).name, () => open(nx.lv, nx.i), 'go') : null, bad.length ? btn(un ? 'Làm các bài còn lại' : 'Làm lại bài chưa đạt', () => goto(s.ids.indexOf(un ? s.ids.find(x => !K.st(x)) : bad[0])), nx && !same ? '' : 'go') : null, btn('Về trang Hôm nay', () => K.tab('home')))))));
  }
  V.path = m => { const u = K.S.ui; if (u.ses && LESSONS[u.ses[0] - 1] && u.ses[1] < 4) return player(m); if (u.open && LEVELS[u.open - 1]) return level(m, u.open); map(m); };
  // mở một bài tập bất kỳ vào khung cho sẵn
  K.open = (box, id, o) => { const p = id.split(':'), lv = +p[1]; o = { ...o, id }; if (p[0] === 'ly') return p[2] ? K.lecture(box, lv, o) : K.quiz(box, lv, o); if (p[0] === 'tt') return K.rhythm(box, window.RX[p[1]], o); if (p[0] === 'rb') return K.rhythm(box, window.RHY.find(r => r.no === lv), o); if (p[0] === 'gam') return K.sing(box, K.gamOf(lv, p[2], +p[3] || 0), o); if (p[0] === 'xa') return K.sing(box, K.song(p[1]), o); if (p[0] === 'xg') return K.sing(box, K.sight(lv, +p[2]), o); if (p[0] === 'ta') return K.paper(box, lv, +p[2], o); if (K.KIND[p[0]]) { const [l, k] = p[1].split('.').map(Number); return K.tune(box, p[0], l, k, o); } if (p[0] === 'ga') { const [l, k] = p[1].split('.').map(Number); return K.dict(box, K.gaSet(l, k), o); } };
})();
