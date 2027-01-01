// Các bộ tiếng gõ cho phần tiết tấu. Tiếng nằm trong samples.js, thu âm thật và cắt gọn. r: các tiếng chồng nhau, mỗi tiếng kèm độ to.
// Máy đếm nhịp có tiếng riêng (audio.js), không lấy từ đây, để tai tách được phách và nốt.
(function (G) {
  const KITS = {
    jazz: { name: 'Trống jazz mộc', r: [['con', .8], ['tram', .7]] }, wood: { name: 'Woodblock', r: [['gotram', 1]] }, con: { name: 'Trống con khô', r: [['con', 1]] },
    phach: { name: 'Phách gỗ', r: [['phach', 1]] }, cajon: { name: 'Cajon', r: [['cajcao', 1]] }, vo: { name: 'Vỗ tay', r: [['tay', 1.1]] }
  }, OLD = { trong: 'jazz', hoi: 'con' };
  const id = k => KITS[k] ? k : OLD[k] || 'jazz', kit = k => KITS[id(k)];
  G.Drum = { KITS, id, kit, tieng: k => kit(k).r.map(x => x[0]) };
})(typeof window !== 'undefined' ? window : globalThis);
