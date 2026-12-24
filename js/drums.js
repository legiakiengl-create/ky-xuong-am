// Các bộ gõ. Tiếng nằm trong samples.js, thu âm thật và cắt gọn. r: tay phải (tiết tấu), l: tay trái, dem: tiếng đếm phách mạnh, chọn khác tiếng gõ để không lẫn.
(function (G) {
  const KITS = {
    jazz: { name: 'Trống jazz mộc', r: 'vanh', l: 'tram', dem: 'gotram' }, wood: { name: 'Woodblock', r: 'gocao', l: 'gotram', dem: 'vanh' }, con: { name: 'Trống con khô', r: 'con', l: 'tram', dem: 'gotram' },
    phach: { name: 'Phách gỗ', r: 'phach', l: 'gotram', dem: 'vanh' }, cajon: { name: 'Cajon', r: 'cajcao', l: 'cajtram', dem: 'gotram' }, vo: { name: 'Vỗ tay', r: 'tay', l: 'cajtram', dem: 'gotram' }
  }, OLD = { trong: 'jazz', hoi: 'con' };
  G.Drum = { KITS, id: k => KITS[k] ? k : OLD[k] || 'jazz', kit: k => KITS[G.Drum.id(k)] };
})(typeof window !== 'undefined' ? window : globalThis);
