// Lý thuyết âm nhạc. Nốt = {l:0..6 (Đô..Si), a:dấu hóa -2..2, o:quãng tám}. Trường độ tính bằng tick, nốt đen = 12.
(function (G) {
  const SEMI = [0, 2, 4, 5, 7, 9, 11];
  const VN = ['Đô', 'Rê', 'Mi', 'Fa', 'Son', 'La', 'Si'], EN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const ACC = { '-2': ' giáng kép', '-1': ' giáng', 0: '', 1: ' thăng', 2: ' thăng kép' };
  const Q = 12;
  const midi = n => 12 * (n.o + 1) + SEMI[n.l] + n.a;
  const dia = n => n.o * 7 + n.l;
  const freq = m => 440 * Math.pow(2, (m - 69) / 12);
  const toMidi = f => 69 + 12 * Math.log2(f / 440);
  const cents = (f, m) => 100 * (toMidi(f) - m);
  const fromDia = (d, sig) => { const l = ((d % 7) + 7) % 7; return { l, a: sigAcc(sig, l), o: Math.floor(d / 7) }; };
  const SHARPS = [3, 0, 4, 1, 5, 2, 6], FLATS = [6, 2, 5, 1, 4, 0, 3];
  // sig: số dấu hóa, dương = thăng, âm = giáng
  function sigAcc(sig, l) {
    if (sig > 0) return SHARPS.slice(0, sig).includes(l) ? 1 : 0;
    if (sig < 0) return FLATS.slice(0, -sig).includes(l) ? -1 : 0;
    return 0;
  }
  // âm chủ theo hóa biểu và thể
  function tonic(sig, mode) {
    const l = ((4 * sig) % 7 + 7) % 7;
    const t = mode === 'min' ? (l + 5) % 7 : l;
    return { l: t, a: sigAcc(sig, t) };
  }
  const nm = (n, en) => en ? EN[n.l] + ({ '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: 'x' })[n.a] : VN[n.l] + ACC[n.a];
  // tên giọng kiểu giáo trình: Son trưởng (G-dur), La thứ (a-moll)
  function ger(sig, mode) { const t = tonic(sig, mode); let x = 'CDEFGAH'[t.l]; if (t.l === 6 && t.a === -1) x = 'B'; else if (t.a > 0) x += 'is'; else if (t.a < 0) x += t.l === 2 || t.l === 5 ? 's' : 'es'; return mode === 'min' ? x.toLowerCase() + '-moll' : x + '-dur'; }
  const keyName = (sig, mode, en) => en ? ger(sig, mode) : nm(tonic(sig, mode)) + (mode === 'min' ? ' thứ' : ' trưởng') + ' (' + ger(sig, mode) + ')';
  // gộp các nốt nối trường độ thành một âm; is = chỉ số các nốt viết
  function sound(ev) { const o = []; let op = null; ev.forEach((e, i) => { if (e.r) { op = null; return; } if (op) { op.d += e.d; op.is.push(i); } else { op = { n: e.n, d: e.d, t: e.t, is: [i] }; o.push(op); } if (!e.tie) op = null; }); return o; }
  const VEXKEY = { '-7': 'Cb', '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', 6: 'F#', 7: 'C#' };
  // quãng giữa hai nốt
  const PERF = [1, 4, 5], BASE = [0, 2, 4, 5, 7, 9, 11];
  function interval(a, b) {
    let lo = a, hi = b;
    if (dia(a) > dia(b) || (dia(a) === dia(b) && midi(a) > midi(b))) { lo = b; hi = a; }
    const steps = dia(hi) - dia(lo), semi = midi(hi) - midi(lo), num = steps + 1;
    const s = steps % 7, d = semi - 12 * Math.floor(steps / 7) - BASE[s], perfect = PERF.includes(s + 1);
    const q = perfect ? ({ '-2': 'giảm kép', '-1': 'giảm', 0: 'đúng', 1: 'tăng', 2: 'tăng kép' })[d] : ({ '-3': 'giảm kép', '-2': 'giảm', '-1': 'thứ', 0: 'trưởng', 1: 'tăng', 2: 'tăng kép' })[d];
    return { num, semi, q: q || 'khác', name: num + ' ' + (q || '?') };
  }
  const CHORDS = {
    tr: ['Ba trưởng', [0, 4, 7]], th: ['Ba thứ', [0, 3, 7]], gi: ['Ba giảm', [0, 3, 6]], ta: ['Ba tăng', [0, 4, 8]],
    b7: ['Bảy át (trưởng thứ)', [0, 4, 7, 10]], tr7: ['Bảy trưởng', [0, 4, 7, 11]], th7: ['Bảy thứ', [0, 3, 7, 10]], bg7: ['Bảy bán giảm', [0, 3, 6, 10]], g7: ['Bảy giảm', [0, 3, 6, 9]]
  };
  const SCALES = {
    trTN: ['Trưởng tự nhiên', [0, 2, 4, 5, 7, 9, 11, 12]], trHT: ['Trưởng hòa âm', [0, 2, 4, 5, 7, 8, 11, 12]],
    thTN: ['Thứ tự nhiên', [0, 2, 3, 5, 7, 8, 10, 12]], thHT: ['Thứ hòa âm', [0, 2, 3, 5, 7, 8, 11, 12]], thGD: ['Thứ giai điệu', [0, 2, 3, 5, 7, 9, 11, 12]]
  };
  const METERS = { '2/4': { bar: 24, beat: 12, beats: 2 }, '3/4': { bar: 36, beat: 12, beats: 3 }, '4/4': { bar: 48, beat: 12, beats: 4 }, '3/8': { bar: 18, beat: 18, beats: 1, sub: 6 }, '6/8': { bar: 36, beat: 18, beats: 2, sub: 6 },
    '2/2': { bar: 48, beat: 24, beats: 2, tick: 12 }, '9/8': { bar: 54, beat: 18, beats: 3, sub: 6 }, '12/8': { bar: 72, beat: 18, beats: 4, sub: 6 }, '6/4': { bar: 72, beat: 36, beats: 2, tick: 12 } };
  // dịch giọng: giữ nguyên bậc và khoảng nâng, hạ của dấu hóa bất thường, chỉ đổi hóa biểu; d = số bậc xê dịch trên khuông (0: nốt nằm nguyên chỗ)
  const shift = (n, s1, s2, d) => { const k = dia(n) + d, l = ((k % 7) + 7) % 7; return { l, a: sigAcc(s2, l) + n.a - sigAcc(s1, n.l), o: Math.floor(k / 7) }; };
  function rng(seed) { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  G.T = { SEMI, VN, EN, Q, midi, dia, freq, toMidi, cents, fromDia, sigAcc, tonic, nm, ger, keyName, sound, VEXKEY, interval, CHORDS, SCALES, METERS, rng, shift, SHARPS, FLATS };
})(typeof window !== 'undefined' ? window : globalThis);
