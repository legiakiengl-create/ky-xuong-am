// Đăng nhập bằng Google và đồng bộ tiến độ qua Firebase. Mọi kết quả lưu trên máy trước, mất mạng vẫn học được; có mạng thì gộp với bản trên mây.
// Mỗi người một tài liệu hocvien/{uid} trong Firestore: v (phiên bản), data (tiến độ, dạng JSON), at (giờ lưu), dev (loại máy).
(function () {
  const W = window, K = W.K, CF = W.FBCONF, M = W.Merge, { h, btn, ibtn, ic } = K, KEY = 'ky-xuong-am', GOC = KEY + ':goc', UA = navigator.userAgent;
  const C = K.cloud = { on: !!(CF && CF.apiKey && M), user: null, st: '', at: 0, err: '', busy: false };
  const DEV = /iPhone|iPad|iPod/.test(UA) ? 'iOS' : /Android/.test(UA) ? 'Android' : 'may tinh', get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  // Google không cho đăng nhập trong trình duyệt nhúng của app khác
  const INAPP = /FBAN|FBAV|FB_IAB|Instagram|Zalo|Line\/|MicroMessenger|TikTok|musical_ly|; wv\)/i.test(UA) || (/iPhone|iPad|iPod/.test(UA) && !/Safari\//.test(UA));
  let F, auth, db, goc = null, sig0 = '', timer = null, again = false, first = false, swapped = false, ready = null, boxes = [];
  const paint = () => { boxes = boxes.filter(b => b.el.isConnected || b.n++ < 1); boxes.forEach(b => b.el.replaceChildren(...[b.f()].flat().filter(Boolean))); }, set = (st, err = '') => { C.st = st; C.err = err; paint(); };
  // dấu vết gọn của những gì cần đồng bộ, để biết có thay đổi hay không mà không phải so cả bản
  const sum = o => { let t = 0; for (const k in o) { const e = o[k]; t += (e.n || 0) * 101 + (e.b || 0) + (e.ok || 0) * 7 + (typeof e === 'number' ? e : 0); } return t; };
  const sig = () => { const S = K.S, s = { ...S.set }; ['lat', 'tap', 'volGo', 'volNen', 'volDan', 'mic'].forEach(k => delete s[k]); return JSON.stringify([S.me, s, S.mine, S.fin, S.hist.length, S.hist.slice(-3), sum(S.ex), sum(S.rhy), sum(S.iv), sum(S.ear), sum(S.de)]); };

  C.load = () => ready = ready || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'js/firebase.js'; s.onerror = () => { ready = null; no(Object.assign(Error('mang'), { code: 'auth/network-request-failed' })); };
    s.onload = () => { try { F = W.FB; const app = F.initializeApp(CF); auth = F.initializeAuth(app, { persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence], popupRedirectResolver: F.browserPopupRedirectResolver }); auth.languageCode = 'vi'; db = F.getFirestore(app); F.onAuthStateChanged(auth, who); ok(); } catch (e) { no(e); } }; document.head.append(s);
  });

  // ---------- Ai đang đăng nhập ----------
  function who(u) {
    C.code = ''; if (!u) { C.user = null; goc = null; set(''); return; }
    const x = get(GOC); C.user = { uid: u.uid, mail: u.email || '', name: u.displayName || u.email || 'Em' }; first = !(x && x.uid === u.uid);
    if (x && x.uid !== u.uid && x.mail !== C.user.mail) {
      // máy dùng chung: cất tiến độ của tài khoản trước, mở tiến độ của tài khoản này
      put(KEY + ':' + x.uid, { s: K.S, g: x.data }); const y = get(KEY + ':' + u.uid); K.swap(y && y.s); goc = y && y.g || null; swapped = true; put(GOC, { uid: u.uid, mail: C.user.mail, data: goc });
      K.toast('Máy này đang giữ bài của tài khoản khác. Thầy cất riêng, không trộn vào bài của em.'); K.go('home');
    } else goc = x && x.uid === u.uid ? x.data : null;
    sync();
  }
  let fail = null; // lỗi đăng nhập gần nhất, giữ trên trang cho tới lần bấm sau
  const WHY = { 'auth/cancelled-popup-request': '', 'auth/user-cancelled': '', 'auth/popup-closed-by-user': 'Cửa sổ Google đã đóng trước khi đăng nhập xong. Em bấm lại để thử tiếp.', 'auth/internal-error': 'Phần đăng nhập của Google bị chặn. Em tắt tiện ích chặn quảng cáo cho trang này rồi thử lại.', 'auth/popup-blocked': 'Trình duyệt vừa chặn cửa sổ đăng nhập. Em bấm lại lần nữa, hoặc cho phép cửa sổ bật lên.', 'auth/network-request-failed': 'Không vào mạng được. Em thử lại khi có mạng.', 'auth/unauthorized-domain': 'Trang này chưa được thêm vào danh sách Authorized domains của Firebase.', 'auth/operation-not-allowed': 'Firebase chưa bật cách đăng nhập bằng Google.', 'auth/configuration-not-found': 'Firebase chưa bật phần Authentication.', 'auth/web-storage-unsupported': 'Trình duyệt đang chặn lưu dữ liệu, hãy tắt chế độ ẩn danh.' };
  async function login() {
    if (C.busy) return; C.busy = true; swapped = false; fail = null; paint();
    try { await C.load(); const p = new F.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); await F.signInWithPopup(auth, p); if (!swapped) K.toast('Đăng nhập xong. Từ giờ tiến độ tự lưu vào tài khoản của em.'); } catch (e) { const c = e.code || '', m = c in WHY ? WHY[c] : 'Chưa đăng nhập được (' + (c || e.message) + ').'; if (m) fail = { c, m }; }
    C.busy = false; paint();
  }
  // Lỗi do phần cài đặt Firebase còn thiếu: chỉ đúng trang cần sửa. Khi cài đặt đủ thì người học không bao giờ thấy khối này.
  const RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /hocvien/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
`, SUA = {
    google: ['/authentication/providers', 'Mở trang bật Google', 'Chọn Google, gạt Enable, bấm Save. Xong thì quay lại đây bấm đăng nhập.'],
    mien: ['/authentication/settings', 'Mở trang Settings', 'Ở mục Authorized domains, thêm ' + location.hostname + '. Xong thì quay lại đây bấm đăng nhập.'],
    luat: ['/firestore/rules', 'Mở trang Rules', 'Chép đoạn luật, mở trang Rules, xóa hết chữ cũ rồi dán vào và bấm Publish. Đợi vài phút, quay lại đây bấm Đồng bộ ngay.'],
    kho: ['/firestore', 'Mở Firestore', 'Bấm Create database, chọn production mode. Xong thì quay lại đây bấm Đồng bộ ngay.']
  }, LOAI = { 'auth/operation-not-allowed': 'google', 'auth/configuration-not-found': 'google', 'auth/unauthorized-domain': 'mien', 'permission-denied': 'luat', 'not-found': 'kho' };
  const chep = async () => { try { await navigator.clipboard.writeText(RULES); K.toast('Đã chép đoạn luật. Dán vào trang Rules rồi bấm Publish.'); } catch (e) { K.toast('Trình duyệt không cho chép. Đoạn luật nằm trong tệp firestore.rules trên GitHub.'); } };
  const fix = (c, luc) => { const k = LOAI[c], x = SUA[k]; return x ? h('div', { cls: 'ma fix' }, h('b', {}, 'Cách sửa, dành cho chủ trang'), h('p', {}, x[2]), h('div', { cls: 'row' }, ...(k === 'luat' ? [btn('Chép đoạn luật', chep, 'go')] : []), h('a', { cls: 'btn', href: 'https://console.firebase.google.com/project/' + CF.projectId + x[0], target: '_blank', rel: 'noopener' }, x[1])), h('p', { cls: 'sub' }, 'Mã lỗi: ' + c + (luc ? ', lúc ' + luc : ''))) : null; };
  const note = () => fail ? [h('p', { cls: 'loi', role: 'alert' }, fail.m), fix(fail.c)] : [];
  async function logout() { clearTimeout(timer); timer = null; await Promise.race([sync(), new Promise(ok => setTimeout(ok, 6000))]); /* mạng chậm thì không bắt em chờ, phần chưa gửi vẫn nằm trên máy */ try { await F.signOut(auth); K.toast('Đã đăng xuất. Tiến độ vẫn còn trên máy này.'); } catch (e) { K.toast('Chưa đăng xuất được, em thử lại nhé.'); } }
  async function wipe() { // xóa hẳn bản trên mây và tài khoản trong app; bản trên máy giữ nguyên
    const u = auth.currentUser; if (!u) return; clearTimeout(timer); timer = null; try { await F.deleteDoc(F.doc(db, 'hocvien', u.uid)); localStorage.removeItem(GOC); C.user = null; try { await F.deleteUser(u); } catch (e) { await F.signOut(auth); } K.toast('Đã xóa dữ liệu trên mây. Tiến độ trên máy này vẫn còn.'); } catch (e) { K.toast('Chưa xóa được, em thử lại khi có mạng.'); }
  }

  // ---------- Đồng bộ: đọc bản trên mây, gộp, ghi lại trong một giao dịch ----------
  let run = null; const OFF = 'Đang không có mạng. Kết quả vẫn lưu trên máy, có mạng sẽ tự đồng bộ.';
  function sync() {
    if (!C.user || !db) return Promise.resolve(); if (run) { again = true; return run; } if (navigator.onLine === false) { set('loi', OFF); return Promise.resolve(); }
    let slow = 0; run = (async () => {
      const uid = C.user.uid, a = M.pick(K.S); let had = false, luc = 'đọc'; set('dang'); slow = setTimeout(() => set('loi', 'Mạng đang chậm. Kết quả vẫn lưu trên máy, thầy vẫn đang thử gửi lại.'), 10000);
      try {
        const m = await F.runTransaction(db, async tx => { const ref = F.doc(db, 'hocvien', uid), d = await tx.get(ref), b = (luc = 'ghi', d.exists()) ? JSON.parse(d.data().data) : null; had = !!b; if (b && b.v > K.S.v) throw Object.assign(Error('cu'), { code: 'cu' }); const r = M.merge(b ? goc : null, a, b), s = M.str(r); if (!b || s !== M.str(b)) tx.set(ref, { v: r.v, data: s, at: F.serverTimestamp(), dev: DEV }); return r; });
        if (!C.user || C.user.uid !== uid) return; const changed = !M.same(m, a), now = M.pick(K.S), still = M.same(now, a); /* trong lúc chờ mạng em có thể vừa làm thêm bài: gộp tiếp phần đó */ K.adopt(still ? m : M.merge(a, now, m)); goc = m; put(GOC, { uid, mail: C.user.mail, data: m }); sig0 = still ? sig() : ''; if (!still) again = true; C.at = Date.now(); C.wait = 0; C.code = ''; set('xong');
        if (changed) redraw(); if (first && had) K.toast('Đã gộp với tiến độ trong tài khoản. Em có ' + Object.keys(K.S.ex).filter(id => K.st(id) === 'ok').length + ' bài đã đạt.'); first = false;
      } catch (e) { const c = String(e.code || '').replace(/^.*\//, ''); C.code = c; C.luc = luc; set('loi', c === 'cu' ? 'Trang đang mở là bản cũ. Em tải lại trang để đồng bộ tiếp.' : !navigator.onLine || c === 'unavailable' ? OFF : c === 'permission-denied' ? 'Kho dữ liệu đang từ chối vì luật (Rules) chưa được Publish. Kết quả vẫn lưu trên máy.' : c === 'not-found' ? 'Firebase chưa tạo Firestore Database. Kết quả vẫn lưu trên máy.' : 'Chưa đồng bộ được (' + (c || e.message) + '). Kết quả vẫn lưu trên máy.'); C.wait = Math.min(300, (C.wait || 15) * 2); if (c !== 'cu') { clearTimeout(timer); timer = setTimeout(check, C.wait * 1000); } }
    })().finally(() => { run = null; clearTimeout(slow); if (again) { again = false; touch(); } }); return run;
  }
  const idle = W.requestIdleCallback ? f => W.requestIdleCallback(f, { timeout: 9000 }) : f => setTimeout(f, 50);
  function check() { timer = null; if (C.user && (C.st === 'loi' || sig() !== sig0)) idle(sync); }
  function touch() { if (C.user && !timer) timer = setTimeout(check, Math.max(1500, 8000 - (Date.now() - C.at))); }
  // có kết quả từ máy khác: vẽ lại những trang chỉ để xem, không đụng vào bài đang làm
  function redraw() { const S = K.S, f = document.activeElement; if (['home', 'path', 'me'].includes(S.ui.tab) && !S.ui.ses && !(f && /INPUT|SELECT|TEXTAREA/.test(f.tagName))) K.refresh(); }
  // sau khi khôi phục từ bản sao lưu bằng tay: gộp như lần đầu, để bản sao lưu cũ không xóa mất bài đang có trên mây
  C.join = () => { goc = null; if (C.user) put(GOC, { uid: C.user.uid, mail: C.user.mail, data: null }); return sync(); };
  C.sync = sync; C.start = () => {
    if (!C.on) return; K.onsave = touch; if (get(GOC)) C.load().catch(() => { });
    addEventListener('online', () => sync()); document.addEventListener('visibilitychange', () => { if (!C.user) return; if (document.hidden) { if (sig() !== sig0) sync(); } else if (Date.now() - C.at > 45000) sync(); });
  };

  // ---------- Mảnh giao diện ----------
  const box = (tag, cls, f) => { const el = h(tag, { cls }); boxes.push({ el, f, n: 0 }); el.replaceChildren(...[f()].flat().filter(Boolean)); return el; };
  const clock = t => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }, state = () => C.st === 'dang' ? 'Đang đồng bộ…' : C.st === 'loi' ? C.err : C.at ? 'Đã đồng bộ lúc ' + clock(C.at) : 'Đang kết nối…';
  const entry = () => INAPP ? [h('p', { cls: 'sub' }, 'Google không cho đăng nhập khi trang mở bên trong app khác. Em mở trang này bằng Safari hoặc Chrome rồi đăng nhập.'), btn('Chép đường dẫn', async () => { try { await navigator.clipboard.writeText(location.href); K.toast('Đã chép. Em dán vào Safari hoặc Chrome.'); } catch (e) { K.toast(location.href); } })] : ibtn('nguoi', C.busy ? 'Đang chờ em chọn tài khoản…' : 'Đăng nhập bằng Google', login, 'go', { disabled: C.busy });
  // trang Của em
  C.panel = () => {
    if (!C.on) return null; if (!C.user && !INAPP) C.load().catch(() => { }); let sure = false;
    return box('section', 'acc', () => C.user ? [h('h2', {}, 'Tài khoản'), h('div', { cls: 'who' }, h('span', { cls: 'ini', 'aria-hidden': 'true' }, C.user.name.trim()[0].toUpperCase()), h('div', {}, h('b', {}, C.user.name), h('span', {}, C.user.mail), h('small', { cls: C.st === 'loi' ? 'loi' : '', role: 'status' }, state()))), h('div', { cls: 'row' }, btn('Đồng bộ ngay', () => sync(), '', { disabled: C.st === 'dang' }), btn('Đăng xuất', logout)), C.code ? fix(C.code, C.luc) : null, h('details', {}, h('summary', {}, 'Dữ liệu được lưu'), h('p', {}, 'Tài khoản giữ tên em đặt trong app, điểm từng bài, cài đặt và bài em tự soạn. Giọng hát chỉ nằm trên máy, không gửi đi đâu.'), btn(sure ? 'Bấm lần nữa để xóa hẳn' : 'Xóa dữ liệu trên mây', () => { if (sure) return wipe(); sure = true; paint(); boxes.forEach(b => { const d = b.el.querySelector('details'); if (d) d.open = true; }); }, 'sm'))]
      : [h('h2', {}, 'Tài khoản'), h('p', {}, 'Đăng nhập một lần, tiến độ tự lưu lại và mở tiếp được trên điện thoại, máy tính khác. Kết quả đang có trên máy này sẽ được gộp vào.'), h('div', { cls: 'row' }, entry()), ...note(), h('p', { cls: 'sub' }, 'Chỉ lưu tên em đặt trong app, điểm và cài đặt. Giọng hát không gửi đi đâu.')]);
  };
  // trang Hôm nay, khi chưa đăng nhập
  C.card = fresh => {
    if (!C.on || C.user || !fresh && K.S.ui.noAcc) return null; if (!INAPP) setTimeout(() => C.load().catch(() => { }), 1500);
    return box('section', 'acc', () => C.user ? null : fresh ? [h('h3', {}, 'Đã học trên máy khác?'), h('p', { cls: 'sub' }, 'Đăng nhập để lấy lại tiến độ.'), h('div', { cls: 'row' }, entry()), ...note()] : [h('h2', {}, 'Học tiếp trên máy khác'), h('p', { cls: 'sub' }, 'Đăng nhập một lần, tiến độ tự theo em sang điện thoại hay máy tính khác.'), h('div', { cls: 'row' }, entry(), btn('Để sau', () => { K.S.ui.noAcc = true; K.save(); K.refresh(); }, 'txt')), ...note()]);
  };
  // cuối thanh bên trên máy tính
  C.line = () => C.on ? box('span', 'syn', () => C.user ? [ic(C.st === 'loi' ? 'nguoi' : 'check', 16), C.st === 'loi' ? 'Chưa đồng bộ' : C.st === 'dang' ? 'Đang đồng bộ…' : 'Đã đồng bộ'] : null) : null;
})();
