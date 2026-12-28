// Khởi động: đọc tiến độ đã lưu, vẽ biểu trưng, mở trang.
(function () {
  const S0 = (K.boot(), K.S); window.Au.setVol({ go: S0.set.volGo / 100, nen: S0.set.volNen / 100 }); window.Au.device = S0.set.mic; const b = K.$('#brand'); b.querySelector('.ava').append(K.svg(window.kin('chao', { crop: true }))); b.addEventListener('click', () => K.tab('home')); b.setAttribute('aria-label', 'Ký Xướng Âm, về trang Hôm nay');
  if (S0.ui.last !== K.day()) { S0.ui.last = K.day(); S0.ui.tab = 'home'; S0.ui.ses = null; S0.ui.open = null; }
  K.go(S0.ui.tab); if (K.cloud) K.cloud.start();
})();
