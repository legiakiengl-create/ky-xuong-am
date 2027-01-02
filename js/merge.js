// Gộp tiến độ từ nhiều máy mà không làm mất kết quả nào. Hàm thuần, không đụng tới giao diện.
// g: bản gốc chung ở lần đồng bộ trước (có thể không có), a: bản trên máy này, b: bản trên mây.
(function (G) {
  const MAY = ['lat', 'tap', 'volGo', 'volNen', 'volDan', 'mic']; // cài đặt riêng của từng máy, không đồng bộ
  const sort = x => Array.isArray(x) ? x.map(sort) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().filter(k => x[k] !== undefined).map(k => [k, sort(x[k])])) : x, str = x => JSON.stringify(sort(x)), same = (x, y) => str(x) === str(y);
  // phần của trạng thái app cần đồng bộ
  const pick = S => { const o = { v: S.v, me: S.me, set: { ...S.set } }; MAY.forEach(k => delete o.set[k]); ['ex', 'rhy', 'iv', 'ear', 'done', 'song', 'de', 'fin', 'hist'].forEach(k => { o[k] = S[k]; }); o.mine = ids(S.mine); return JSON.parse(JSON.stringify(o)); };
  const map = (f, g, a, b) => { const o = {}; a = a || {}; b = b || {}; new Set([...Object.keys(b), ...Object.keys(a)]).forEach(k => { o[k] = a[k] === undefined ? b[k] : b[k] === undefined ? a[k] : f(g ? g[k] || {} : null, a[k], b[k]); }); return o; };
  // điểm một bài: giữ điểm cao nhất, lần làm gần nhất; điểm máy chấm thắng điểm tự chấm; số lần làm cộng dồn
  const score = (g, a, b) => {
    if (same(a, g || b)) return b; if (g && same(b, g)) return a;
    const n = g ? b.n + Math.max(0, a.n - (g.n || 0)) : Math.max(a.n, b.n), d = a.d > b.d ? a.d : b.d; if (!!a.self !== !!b.self) return { ...(a.self ? b : a), n, d };
    return { ...(a.d >= b.d ? a : b), b: Math.max(a.b, b.b), n, d };
  };
  // bộ đếm đúng/tổng: phần tăng thêm trên máy này cộng vào bản trên mây
  const count = (g, a, b) => { g = { ok: 0, n: 0, ...g }; const n = b.n + Math.max(0, a.n - g.n); return { ok: Math.min(n, b.ok + Math.max(0, a.ok - g.ok)), n }; };
  const top = (g, a, b) => typeof a === 'number' && typeof b === 'number' ? Math.max(a, b) : a || b;
  // lịch sử: mỗi lượt làm bài chỉ tính một lần
  const hk = e => e.d + '|' + e.k + '|' + e.lv + '|' + e.s, hist = (g, a, b) => { const c = new Map(), o = [...b]; (g || b).forEach(e => c.set(hk(e), (c.get(hk(e)) || 0) + 1)); a.forEach(e => { const k = hk(e), n = c.get(k) || 0; if (n) c.set(k, n - 1); else o.push(e); }); return o.map((e, i) => [e, i]).sort((x, y) => x[0].d < y[0].d ? -1 : x[0].d > y[0].d ? 1 : x[1] - y[1]).map(x => x[0]).slice(-4000); };
  // cài đặt và thông tin riêng: ô nào vừa sửa trên máy này thì theo máy này, còn lại theo bản trên mây
  const field = (g, a, b) => { const o = { ...b }; for (const k in a) if (b[k] === undefined || g && !same(a[k], g[k])) o[k] = a[k]; return o; };
  const who = (g, a, b) => { if (g) return { ...field(g, a, b), set: !!(a.set || b.set) }; const m = b.set ? { ...a, ...b } : { ...b, ...a }; return { ...m, name: (b.set ? b.name || a.name : a.name || b.name) || '', date: (b.set ? b.date || a.date : a.date || b.date) || '', set: !!(a.set || b.set) }; };
  // bài tự soạn: có mã riêng nên sửa và xóa ở máy nào cũng theo kịp
  function ids(l) { return (l || []).map(p => { if (p.id) return p; let x = 5381; const s = str(p); for (let i = 0; i < s.length; i++) x = (x * 33 ^ s.charCodeAt(i)) >>> 0; return { ...p, id: 'm' + x.toString(36) }; }); }
  const own = (g, a, b) => { const by = l => new Map(ids(l).map(p => [p.id, p])), Q = by(g), R = by(b), o = []; ids(a).forEach(p => { const q = R.get(p.id), z = Q.get(p.id), keep = z && same(p, z); R.delete(p.id); if (q) o.push(keep ? q : p); else if (!keep) o.push(p); }); R.forEach((q, id) => { const z = Q.get(id); if (!z || !same(q, z)) o.push(q); }); return o; };
  const merge = (g, a, b) => { if (!b) return a; const z = k => g && g[k]; return { v: Math.max(a.v || 0, b.v || 0), me: who(z('me'), a.me, b.me || {}), set: field(z('set'), a.set, b.set || {}), ex: map(score, z('ex'), a.ex, b.ex), rhy: map(count, z('rhy'), a.rhy, b.rhy), iv: map(count, z('iv'), a.iv, b.iv), ear: map(count, z('ear'), a.ear, b.ear), done: map(top, z('done'), a.done, b.done), song: map(top, z('song'), a.song, b.song), de: map(top, z('de'), a.de, b.de), fin: { ...b.fin, ...a.fin }, hist: hist(z('hist'), a.hist, b.hist || []), mine: own(z('mine'), a.mine, b.mine) }; };
  G.Merge = { pick, merge, str, same };
})(typeof window !== 'undefined' ? window : globalThis);
