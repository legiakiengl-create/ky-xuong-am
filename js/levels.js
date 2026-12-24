// Lộ trình bám trình tự "Tài liệu giảng dạy Đọc âm nhạc – Quyển 1" (Nguyễn Minh Khôi, Nhạc viện TP.HCM)..
(function (G) {
  const N = 'q h', E2 = N + ' ee', D = E2 + ' q.e', S = D + ' e.s ess ssss sse';
  G.LEVELS = [
    { id: 1, stage: 'Trình độ 1', name: 'Đô trưởng: nốt trắng, nốt đen', keys: [[0, 'maj']], meters: ['2/4'], cells: N, leap: 4, span: [0, 7], book: '1–10', bpm: 76 },
    { id: 2, stage: 'Trình độ 1', name: 'Đô trưởng: nốt móc đơn, dấu lặng', keys: [[0, 'maj']], meters: ['2/4'], cells: E2 + ' qr er', leap: 4, span: [0, 7], book: '11–41', bpm: 80 },
    { id: 3, stage: 'Trình độ 1', name: 'Đô trưởng: nốt đen chấm dôi', keys: [[0, 'maj']], meters: ['2/4'], cells: D + ' qr er', leap: 4, span: [-1, 7], book: '42–51', bpm: 80 },
    { id: 4, stage: 'Trình độ 1', name: 'Đô trưởng: nhịp 3/4', keys: [[0, 'maj']], meters: ['3/4'], cells: D + ' qr', leap: 4, span: [-1, 8], book: '52–61', bpm: 88 },
    { id: 5, stage: 'Trình độ 1', name: 'Son trưởng', keys: [[1, 'maj']], meters: ['2/4', '3/4', '4/4'], cells: D + ' qr er', leap: 5, span: [-3, 6], book: '62–81', bpm: 84 },
    { id: 6, stage: 'Trình độ 1', name: 'Đô trưởng: nhịp 4/4', keys: [[0, 'maj']], meters: ['4/4'], cells: D + ' qr er', leap: 5, span: [-1, 8], book: '82–96', bpm: 88 },
    { id: 7, stage: 'Trình độ 1', name: 'La thứ tự nhiên', keys: [[0, 'min']], minor: 'tn', meters: ['2/4', '3/4', '4/4'], cells: D + ' qr', leap: 5, span: [-3, 5], book: '97–109', bpm: 84 },
    { id: 8, stage: 'Trình độ 1', name: 'La thứ hòa âm', keys: [[0, 'min']], minor: 'ht', meters: ['2/4', '3/4', '4/4'], cells: D + ' qr', leap: 5, span: [-3, 5], book: '110–118', bpm: 80 },
    { id: 9, stage: 'Trình độ 1', name: 'La thứ giai điệu', keys: [[0, 'min']], minor: 'gd', meters: ['2/4', '3/4', '4/4'], cells: D + ' qr', leap: 5, span: [-3, 5], book: '119–127', bpm: 80 },
    { id: 10, stage: 'Trình độ 2', name: 'Đô trưởng và La thứ: nốt kép, nhịp 3/8', keys: [[0, 'maj'], [0, 'min']], minor: 'ht', meters: ['2/4', '3/4', '3/8'], cells: S + ' er', leap: 5, span: [-3, 6], book: '128–167', bpm: 72 },
    { id: 11, stage: 'Trình độ 2', name: 'Son trưởng và Mi thứ: chùm ba, đảo phách', keys: [[1, 'maj'], [1, 'min']], minor: 'ht', meters: ['2/4', '3/4', '4/4'], cells: S + ' eqe trip er', leap: 5, span: [-3, 6], book: '168–220', bpm: 72 },
    { id: 12, stage: 'Trình độ 2', name: 'Fa trưởng', keys: [[-1, 'maj']], meters: ['2/4', '3/4', '3/8'], cells: S + ' eqe er', leap: 6, span: [-3, 6], book: '221–241', bpm: 72 },
    { id: 13, stage: 'Trình độ 3', name: 'Fa trưởng và Rê thứ: biến âm', keys: [[-1, 'maj'], [-1, 'min']], minor: 'gd', meters: ['2/4', '4/4', '6/8'], cells: S + ' eqe eq. ses er', leap: 6, span: [-3, 7], chrom: 1, book: '242–295', bpm: 72 },
    { id: 14, stage: 'Trình độ 3', name: 'Rê trưởng và Si thứ', keys: [[2, 'maj'], [2, 'min']], minor: 'gd', meters: ['2/4', '3/4', '4/4', '6/8'], cells: S + ' eqe eq. ses trip re er', leap: 7, span: [-3, 7], chrom: 1, book: '296–342', bpm: 72 },
    { id: 15, stage: 'Luyện đề', name: '2–3 dấu hóa, ly điệu, 6/8', keys: [[2, 'maj'], [-2, 'maj'], [3, 'maj'], [-3, 'maj'], [2, 'min'], [-2, 'min'], [3, 'min'], [-3, 'min']], minor: 'gd', meters: ['2/4', '3/4', '4/4', '6/8'], cells: S + ' eqe eq. ses trip re er', leap: 7, span: [-4, 7], chrom: 2, book: null, bpm: 72 }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
