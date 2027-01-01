// Mười một chặng dấu hóa, từ hai dấu giáng tới bảy dấu: giọng, nhịp, tiết tấu, câu hỏi, bài giảng, bốn buổi học của mỗi chặng.
// Mã chặng 16–26 đặt sau chặng 15 để không đụng tới tiến độ cũ; thứ tự học nằm trong ORDER, số hiện trên màn hình là no.
(function (G) {
  const { T, LEVELS, LESSONS, QUIZ } = G, KEP = 'q h ee q.e e.s ess ssss sse eqe eq. ses trip re er';
  // [mã, nhóm, hóa biểu, tên, các loại nhịp, tốc độ]
  [
    [16, '2–3 dấu hóa', -2, 'Si giáng trưởng và Son thứ', ['2/4', '3/4', '4/4', '2/2'], 76],
    [17, '2–3 dấu hóa', 3, 'La trưởng và Fa thăng thứ', ['2/4', '3/4', '4/4', '2/2'], 76],
    [18, '2–3 dấu hóa', -3, 'Mi giáng trưởng và Đô thứ', ['3/4', '4/4', '6/8', '12/8'], 72],
    [19, '4–5 dấu hóa', 4, 'Mi trưởng và Đô thăng thứ', ['2/4', '4/4', '3/8', '6/8'], 72],
    [20, '4–5 dấu hóa', -4, 'La giáng trưởng và Fa thứ', ['3/4', '2/2', '6/8', '9/8'], 72],
    [21, '4–5 dấu hóa', 5, 'Si trưởng và Son thăng thứ', ['3/4', '4/4', '6/8'], 69],
    [22, '4–5 dấu hóa', -5, 'Rê giáng trưởng và Si giáng thứ', ['2/4', '3/4', '4/4', '6/8'], 69],
    [23, '6–7 dấu hóa', 6, 'Fa thăng trưởng và Rê thăng thứ', ['2/4', '3/4', '4/4', '6/8'], 66],
    [24, '6–7 dấu hóa', -6, 'Son giáng trưởng và Mi giáng thứ', ['2/4', '3/4', '3/8', '6/8'], 66],
    [25, '6–7 dấu hóa', 7, 'Đô thăng trưởng và La thăng thứ', ['2/4', '3/4', '4/4', '3/8'], 63],
    [26, '6–7 dấu hóa', -7, 'Đô giáng trưởng và La giáng thứ', ['2/4', '3/4', '4/4', '3/8'], 63]
  ].forEach(([id, stage, sig, name, meters, bpm]) => LEVELS.push({ id, stage, name, keys: [[sig, 'maj'], [sig, 'min']], minor: 'ht', meters, cells: KEP, leap: sig % 2 ? 6 : 7, span: [-3, 7], chrom: 1, book: null, sig, bpm }));
  G.ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 15]; G.ORDER.forEach((id, i) => { LEVELS[id - 1].no = i + 1; });
  // số dấu hóa -> các chặng học giọng đó
  G.DAU = { 0: [1, 2, 3, 4, 6, 7, 8, 9, 10], 1: [5, 11], '-1': [12, 13], 2: [14], '-2': [16], 3: [17], '-3': [18], 4: [19], '-4': [20], 5: [21], '-5': [22], 6: [23], '-6': [24], 7: [25], '-7': [26] };

  // ---------- Bài dịch giọng: [bài gốc...] sang hóa biểu của chặng, nốt nằm nguyên chỗ trên khuông ----------
  const D1 = l => l.map(n => 'D1-' + n), D2 = l => l.map(n => 'D2-' + n), D3 = l => l.map(n => 'D3-' + n);
  [
    [17, 3, [...D2(['23b', 71, 72, 73]), ...D3([1, 7])]],
    [18, -3, [...D2([67, 68, 70]), 'D3-9']],
    [19, 4, [...D2([46, 47, 54, 55, 56, 57, 58, 65, 74, 77]), 'D3-4']],
    [20, -4, D2([41, 42, 43, '44b', 45, 63, 64, 87])],
    [21, 5, [...D1([138, 139, 140, 141, 142, 144, 145, 146]), ...D2([35, 36, 38, 39, 40, 53, 66])]],
    [22, -5, [...D1([130, 131, 132, 133, 135, 136, 169]), ...D2([29, 30, 31, 32, 33, 34, 48])]],
    [23, 6, [...D1([119, 120, 121, 124, 125, 126, 127, 128, 162, 163, 167]), ...D2([15, 16, 18, 20, 21, 23, 24])]],
    [24, -6, [...D1([108, 109, 113, 114, 115, 116, 158, 165]), ...D2([7, 8, 9, 12, 13, 59, 60, 61])]],
    [25, 7, [33, 82, 84, 86, 88, 94, 131, 136, 140, 148, 151, 99, 111, 118, 125, 157]],
    [26, -7, [36, 83, 85, 87, 90, 91, 93, 129, 141, 142, 146, 150, 105, 109, 112, 155, 162]]
  ].forEach(([lv, sig, L]) => G.addShift(L.map(no => [no, lv, sig])));

  // ---------- Tiết tấu: tám bài mỗi chặng, cùng trình tự với các chặng trước ----------
  G.addRX({
    16: [
      ['2/2', 112, 'Nhịp 2/2, hai phách trắng', 'Mỗi ô chỉ có hai phách, mỗi phách một nốt trắng. Máy đếm hai tiếng một ô, nốt tròn gõ một cái cho cả hai tiếng.', 'C4C4|C4C2C2|C2C2C4|C8'],
      ['2/2', 112, 'Nốt đen trong nhịp 2/2', 'Nốt đen bây giờ chỉ dài nửa phách. Đọc như móc đơn của nhịp 2/4.', 'C2C2C2C2|C4C2C2|C3CC4|C8'],
      ['2/2', 108, 'Lặng đen đầu phách', 'Dấu lặng đen là nửa phách. Hít nhẹ rồi vào ngay sau tiếng máy.', 'z2C2C4|C2z2C2C2|z2C2z2C2|C6z2'],
      ['2/2', 108, 'Nghe và gõ lại', 'Đếm "một, hai" thật rộng. Câu ba mở đầu bằng dấu lặng.', 'C4C2C2|C6C2;C2C2C2C2|C4C4;z2C2C2C2|C4C4;C3CC2C2|C8'],
      ['4/4', 80, 'Câu bốn ô nhịp 4/4', 'Quay lại đếm bốn phách. Ô ba đảo phách hai lần, tiếng máy vẫn đi đều.', 'C3CC2CC|C2CCC4|CC2CC2CC|C6z2'],
      ['2/2', 96, 'Chia đôi nốt trắng', 'Ô một mỗi tiếng máy gõ hai cái. Ô cuối gõ một cái rồi để máy đếm đủ hai tiếng.', 'C2C2C2C2|C4C2C2|C3CC2C2|C8'],
      ['3/4', 88, 'Đoạn tám ô nhịp 3/4', 'Ô bốn và ô tám là chỗ nghỉ. Chia đoạn thành hai câu cho dễ nhớ.', 'C2C2CC|C3CC2|CCCCC2|C4z2|C2C2CC|C3CC2|C/C/CC2C2|C6'],
      ['2/2', 120, 'Về đích', 'Đảo phách rộng: nốt trắng vào giữa hai phách. Máy vẫn hai tiếng một ô.', 'C2C4C2|C4C2C2|C2C4C2|C2z2C4|z2C2C2C2|C2C4C2|C3CC2C2|C8']
    ],
    17: [
      ['2/4', 69, 'Đổi hai và ba', 'Hai móc đơn rồi chùm ba, cùng dài một phách. Tiếng máy giữ đều, chỉ có tay đổi.', 'CC(3CCC|CC(3CCC|(3CCCCC|C4'],
      ['2/4', 72, 'Chùm ba vào sau dấu lặng', 'Chùm ba bắt đầu bằng dấu lặng: tiếng máy kêu thì tay im, rồi gõ hai cái cách đều nhau.', '(3zCCC2|(3CCC(3zCC|C2(3zCC|C2z2'],
      ['2/4', 66, 'Móc giật và kép trước', 'Móc giật có nốt cuối rất ngắn, kép trước có hai nốt đầu ngắn. Đừng để hai hình giống nhau.', 'C3/C/C/C/C|C3/C/C2|C/C/CC3/C/|C4'],
      ['2/4', 72, 'Nghe và gõ lại', 'Nghe kỹ: phách nào chia hai, phách nào chia ba.', '(3CCCCC|C4;CC(3CCC|C2C2;C3/C/(3CCC|C2z2;(3zCC(3CCC|C4'],
      ['4/4', 84, 'Câu bốn ô nhịp 4/4', 'Ô hai có chùm ba ở phách ba. Nhấn nhẹ đầu chùm rồi thả đều.', 'C2C3/C/C2CC|C4(3CCCC2|C2CCC/C/CC2|C6z2'],
      ['2/4', 56, 'Chùm ba và nốt đen', 'Ô một gõ sáu cái, ô hai gõ hai cái, máy vẫn đếm hai tiếng. Giữ ba cái trong chùm cách đều nhau.', '(3CCC(3CCC|C2C2|(3CCC(3CCC|C4'],
      ['3/4', 84, 'Đoạn tám ô nhịp 3/4', 'Ô ba và ô bảy dày nốt nhất. Tập riêng hai ô đó trước.', 'C2CCC2|C3CC2|C/C/C/C/CCC2|C4z2|C2(3CCCC2|C3CC2|CC/C/C3/C/C2|C6'],
      ['2/4', 88, 'Về đích', 'Bốn hình trong tám ô: chùm ba, móc giật, kép trước, kép sau.', '(3CCCC3/C/|CC/C/C2|C/C/C(3CCC|C2z2|C3/C/C3/C/|(3CCCCC/C/|C/C/C/C/CC|C4']
    ],
    18: [
      ['12/8', 84, 'Nhịp 12/8, bốn phách lớn', 'Mười hai móc đơn chia thành bốn nhóm ba, máy đếm mười hai tiếng. Nốt đen chấm dôi gõ một cái, ngân ba tiếng.', 'C3C3C3C3|CCCC3CCCC3|C6C6|C12'],
      ['12/8', 84, 'Đen và móc đơn', 'Hình "đen, móc đơn" là dài rồi ngắn, đung đưa như ru.', 'C2CC2CC3C3|C2CCCCC2CC3|C2CC3C2CC3|C6C3z3'],
      ['12/8', 76, 'Móc đơn chấm dôi trong 12/8', 'Móc đơn chấm dôi, móc kép, móc đơn: lướt nhẹ. Nốt móc kép đi sát nốt sau nó.', 'C3/C/CC3C3/C/CC3|C2CC2CC3z3|C3/C/CC2CC2CC3|C6z6'],
      ['6/8', 60, 'Nghe và gõ lại', 'Mỗi câu hai ô 6/8. Nghe hai phách lớn trước, chi tiết sau.', 'C2CCCC|C3C3;C3/C/CC3|C2CC3;CCCC2C|C6;C3CC/C/C|C3z3'],
      ['4/4', 80, 'Câu bốn ô nhịp 4/4', 'Đen chấm dôi hai lần trong một ô. Đếm đủ rồi mới gõ nốt móc đơn.', 'C3CC3C|C2C2C4|C3CCCCC|C6z2'],
      ['12/8', 72, 'Đung đưa rồi ngân', 'Ba ô đầu đung đưa dài ngắn, ô cuối gõ đúng một cái cho cả mười hai tiếng máy.', 'C2CC2CC2CC2C|CCCC3CCCC3|C2CC2CC3C3|C12'],
      ['6/8', 63, 'Đoạn tám ô nhịp 6/8', 'Câu sau nhắc lại câu trước, chỉ đổi hai ô cuối.', 'C2CC2C|C3/C/CC3|CCCC2C|C3z3|C2CC2C|C3/C/CC3|C/C/CCCCC|C6'],
      ['12/8', 92, 'Về đích', 'Ô ba có dấu nối từ phách lớn một sang phách lớn hai. Nốt sau dấu nối không gõ lại.', 'C2CC2CCCCC3|C3/C/CC3/C/CC3C3|C3-CCCC3C3|C6C3z3']
    ],
    19: [
      ['2/4', 66, 'Bốn móc kép đổi chỗ', 'Nhóm bốn móc kép lúc ở phách một, lúc ở phách hai. Giữ đúng một tốc độ.', 'C/C/C/C/C2|C2C/C/C/C/|C/C/C/C/CC|C4'],
      ['2/4', 66, 'Lặng kép đầu phách', 'Dấu lặng chỉ bằng một móc kép. Nghe tiếng máy rồi ba nốt vào ngay.', 'z/C/C/C/C2|CCz/C/C/C/|z/C/C/C/CC|C2z2'],
      ['3/8', 69, 'Nhịp 3/8 với móc kép', 'Đếm ba móc đơn một ô. Ô hai có sáu móc kép, chia đều cho ba.', 'C2C|C/C/C/C/C/C/|CC/C/C|C3'],
      ['2/4', 69, 'Nghe và gõ lại', 'Câu hai và câu bốn mở đầu bằng dấu lặng kép.', 'C/C/C/C/CC|C4;z/C/C/C/C2|C2C2;C3/C/C/C/C|C2z2;z/C/C/C/z/C/C/C/|C4'],
      ['4/4', 80, 'Câu bốn ô nhịp 4/4', 'Ô ba đầy móc kép ở hai phách giữa. Lấy hơi ở dấu lặng cuối ô hai.', 'C2C/C/C/C/C2CC|C3CC2z2|C2C/C/C/C/C/C/C/C/C2|C6z2'],
      ['2/4', 58, 'Bốn móc kép đều tay', 'Ô ba gõ tám cái liền, cứ bốn cái một tiếng máy. Cái đầu mỗi nhóm phải trùng tiếng máy.', 'C/C/C/C/C2|C2C/C/C/C/|C/C/C/C/C/C/C/C/|C4'],
      ['6/8', 60, 'Đoạn tám ô nhịp 6/8', 'Ô ba có hai móc kép ở giữa nhóm ba: dài, ngắn ngắn, dài.', 'C2CCCC|C3C2C|CC/C/CC3|C3z3|C2CCCC|C3/C/CC2C|C/C/CCC/C/CC|C6'],
      ['2/4', 80, 'Về đích', 'Lặng kép, móc giật và bốn móc kép nối nhau. Gõ nhẹ tay mới kịp.', 'C/C/C/C/C3/C/|z/C/C/C/C2|CC/C/C/C/C|C2z2|z/C/C/C/C3/C/|C/C/CCC/C/|C/C/C/C/C/C/C/C/|C4']
    ],
    20: [
      ['9/8', 84, 'Nhịp 9/8, ba phách lớn', 'Máy đếm chín tiếng một ô, chia ba nhóm ba. Nốt đen chấm dôi gõ một cái, ngân trọn một nhóm.', 'C3C3C3|CCCC3C3|C3CCCC3|C6z3'],
      ['9/8', 84, 'Dài rồi ngắn', 'Đen rồi móc đơn trong từng phách lớn. Phách một nhấn, hai phách sau thả.', 'C2CC2CC3|CCCC2CC3|C2CCCCC2C|C6C3'],
      ['9/8', 80, 'Nghỉ trọn phách lớn', 'Dấu lặng dài đúng ba móc đơn: để máy đếm đủ ba tiếng rồi vào.', 'C3C3z3|C2CC3z3|z3CCCC3|C6z3'],
      ['9/8', 76, 'Nghe và gõ lại', 'Mỗi câu hai ô 9/8. Nghe xem phách lớn nào được chia nhỏ.', 'C3CCCC3|C6z3;C2CC2CC2C|C3C6;CCCCCCC3|C3C3z3;C2CC3C3|C6C3'],
      ['2/2', 104, 'Câu bốn ô nhịp 2/2', 'Về lại hai phách trắng. Ô ba đảo phách, nốt trắng nằm giữa ô.', 'C4C2C2|C3CC4|C2C4C2|C6z2'],
      ['9/8', 72, 'Nốt dài cuối ô', 'Phách lớn cuối ô nào cũng là một nốt dài: gõ một cái, để máy đếm ba tiếng. Nốt đầu ô bốn ngân tới sáu tiếng.', 'C3CCCC3|C2CC2CC3|CCCCCCC3|C6C3'],
      ['3/4', 88, 'Đoạn tám ô nhịp 3/4', 'Móc giật ở phách một nghe trang trọng. Đừng kéo nó thành chùm ba.', 'C3/C/C2C2|C3CC2|C3/C/C3/C/C2|C4z2|C3/C/C2C2|C3CCC|C/C/CCCC2|C6'],
      ['9/8', 92, 'Về đích', 'Ô hai có móc kép trong nhóm ba, ô bốn nối qua phách. Giữ ba phách lớn thật chắc.', 'C2CC2CC3|CC/C/CC2CC3|C3/C/CC2CC3|C3-CCCC3|C2CC3CCC|C6z3']
    ],
    21: [
      ['3/4', 80, 'Nối qua vạch nhịp', 'Nốt cuối ô ngân sang ô sau: tiếng mạnh của máy kêu mà tay không gõ.', 'C2C2C2-|C2C2C2|C2C2CC-|CCC2C2'],
      ['4/4', 80, 'Đảo phách trong 4/4', 'Ô một mở đầu bằng ngắn, dài, ngắn. Phách hai rơi vào giữa nốt dài.', 'CC2CC2C2|C2CC2CC2|CC2CCC2C|C6z2'],
      ['3/4', 84, 'Lặng đơn đầu ô', 'Ba ô đều mở đầu bằng lặng đơn. Hít vào đúng phách một.', 'zCC2C2|zCCCC2|zCC2CC|C4z2'],
      ['4/4', 80, 'Nghe và gõ lại', 'Câu nào đảo phách, câu nào lặng đầu ô? Nghe ra rồi mới gõ.', 'CC2CC4|C8;zCCCC4|C4C4;C2C2CC2C|C6z2;zCC2CC2C|C8'],
      ['3/4', 88, 'Câu bốn ô nhịp 3/4', 'Chùm ba ở phách ba đẩy sang ô sau. Vào phách một cho vững.', 'C2C2(3CCC|C4(3CCC|C2CCC/C/C/C/|C4z2'],
      ['4/4', 63, 'Lách vào giữa phách', 'Nốt dài của đảo phách vào giữa hai tiếng máy. Gõ xong thì giữ, đừng gõ thêm khi tiếng máy kêu giữa chừng.', 'CC2CC2C2|CC2CCC2C|C2CC2CC2|C8'],
      ['6/8', 63, 'Đoạn tám ô nhịp 6/8', 'Có hai nốt nối giữa hai phách lớn: tiếng thứ tư không gõ lại, ngân đủ rồi mới tới nốt sau.', 'C2CC2C|C3-CCC|C2CC3/C/C|C3z3|CCCC2C|C3-C2C|C/C/CCCCC|C6'],
      ['4/4', 88, 'Về đích', 'Đảo phách, lặng đơn, chùm ba, móc kép: mỗi ô một kiểu. Nhìn trước một ô.', 'CC2CC2CC|zCCCC2C2|C2(3CCCC3/C/C2|C4z2CC|CC2CC/C/C/C/C2|C3CCC/C/C2|(3CCC(3CCCC2C2|C8']
    ],
    22: [
      ['6/4', 120, 'Nhịp 6/4, hai phách lớn', 'Sáu nốt đen chia hai nhóm ba. Máy đếm sáu tiếng, tiếng một và tiếng bốn mạnh hơn.', 'C6C6|C2C2C2C6|C4C2C4C2|C12'],
      ['6/4', 120, 'Trắng và đen', 'Hình "trắng, đen" trong 6/4 giống "đen, móc đơn" của 6/8, chỉ viết to gấp đôi.', 'C4C2C2C2C2|C4C2C6|C2C2C2C4C2|C6z6'],
      ['6/4', 116, 'Lặng đen đầu nhóm', 'Nghỉ nốt đen đầu tiên, vào nốt thứ hai. Đếm thầm cho đủ sáu.', 'z2C2C2C6|C2C2C2z2C2C2|z2C2C2z2C2C2|C6z6'],
      ['6/4', 112, 'Nghe và gõ lại', 'Câu dài và rộng. Nhớ theo hai nhóm, đừng nhớ từng nốt.', 'C4C2C4C2|C12;C2C2C2C6|C6C6;z2C2C2C4C2|C6z6;C4C2C2C2C2|C12'],
      ['2/4', 72, 'Câu bốn ô nhịp 2/4', 'Ô hai có lặng kép, ô ba có móc giật. Hai hình dễ lẫn, gõ thật chậm trước.', 'C2C/C/C/C/|z/C/C/C/C2|C3/C/CC|C4'],
      ['6/4', 104, 'Từ sáu cái đến một cái', 'Ô đầu gõ sáu cái theo sáu tiếng máy, ô cuối gõ đúng một cái cho cả sáu tiếng.', 'C2C2C2C2C2C2|C4C2C6|C4C2C4C2|C12'],
      ['3/4', 88, 'Đoạn tám ô nhịp 3/4', 'Đen chấm dôi và chùm ba thay nhau. Câu hai bắt đầu nhẹ hơn.', 'C3CC2|C2(3CCCC2|C3CCC|C4z2|C2CC/C/C2|(3CCCC2C2|C3CC/C/C/C/|C6'],
      ['6/4', 132, 'Về đích', 'Ô ba nối từ nhóm trước sang nhóm sau. Đếm sáu cho tới khi hai phách lớn tự chạy.', 'C4C2C2C2C2|z2C2C2C4C2|C6-C2C2C2|C4C2C6|C2CCC2C4C2|C12']
    ],
    23: [
      ['4/4', 80, 'Chấm dôi và móc kép', 'Sau móc đơn chấm dôi, nốt móc kép phải thật ngắn, sát ngay trước tiếng máy kế tiếp.', 'C3/C/C2C3/C/C2|C3CC2C2|C3/C/C3/C/C4|C6z2'],
      ['6/8', 56, 'Sáu móc kép một phách lớn', 'Nghĩ thành ba cặp hai nốt, mỗi cặp một móc đơn.', 'C/C/C/C/C/C/C3|C2CC/C/C/C/C/C/|CCCC/C/CC|C6'],
      ['3/4', 76, 'Lặng kép và móc kép', 'Ô ba có hai dấu lặng kép. Tay nhấc gọn, nghe tiếng máy rồi vào ngay.', 'z/C/C/C/C2C2|C2z/C/C/C/C2|z/C/C/C/z/C/C/C/C2|C4z2'],
      ['4/4', 80, 'Nghe và gõ lại', 'Câu dài hơn mọi khi. Lần nghe đầu bắt hình, lần hai nhớ thứ tự.', 'C3/C/C2CCC2|C8;C2C/C/C/C/C4|C4C4;CC2CC3/C/C2|C6z2;(3CCCC2C3C|C8'],
      ['2/2', 108, 'Câu bốn ô nhịp 2/2', 'Nốt trắng vắt qua giữa ô: tiếng máy thứ hai kêu lúc nốt đang ngân, tay giữ yên.', 'C2C4C2|C3CC2C2|C2C4C2|C6z2'],
      ['3/4', 63, 'Dày đầu ô, thưa cuối ô', 'Phách một dày nốt nhất, phách ba chỉ một nốt. Dồn sức vào đầu ô rồi thả nhẹ.', 'C/C/C/C/C2C2|CCC2C2|C/C/C/C/C/C/C/C/C2|C6'],
      ['4/4', 84, 'Đoạn tám ô nhịp 4/4', 'Ô ba và ô bảy chỉ khác nhau một phách. Tìm ra chỗ khác trước khi gõ.', 'C2CCC2CC|C3CC4|C2C/C/C/C/CCC2|C6z2|C2CCC2CC|C3CC4|C2C/C/C/C/C3/C/C2|C8'],
      ['6/8', 66, 'Về đích', 'Móc kép, móc giật và dấu nối trong nhịp 6/8. Hai phách lớn giữ chắc thì tay sẽ kịp.', 'C2CC3/C/C|C/C/C/C/C/C/C3|CC/C/CC2C|C3-CCC|C3/C/CC/C/CC|C2CC/C/C/C/C/C/|CCCC2C|C6']
    ],
    24: [
      ['3/8', 46, 'Nốt móc tam', 'Móc tam có ba móc, dài bằng nửa móc kép. Hai nốt móc tam lướt sát vào nốt sau.', 'C3/C//C//C|C2C|CC3/C//C//|C3'],
      ['2/4', 58, 'Chùm ba móc kép', 'Ba nốt gói trong nửa phách: gõ ba cái thật nhanh và đều rồi dừng ở nốt móc đơn.', 'C2(3C/C/C/C|C2C2|(3C/C/C/CC2|C4'],
      ['3/8', 66, 'Nốt ngân qua ô', 'Nốt cuối ô nối sang đầu ô sau. Đừng gõ lại, để máy đếm.', 'CCC-|CCC|C2C-|CCC|CCC-|C2C|C2z|C3'],
      ['2/4', 60, 'Nghe và gõ lại', 'Có câu dùng chùm ba móc kép. Nghe như một cái rung nhẹ rồi dừng.', 'C2(3C/C/C/C|C4;CCC/C/C/C/|C2C2;(3C/C/C/CCC|C2z2;C3/C/C2|C4'],
      ['3/4', 80, 'Câu bốn ô nhịp 3/4', 'Đầu ba ô đều là đen chấm dôi, câu nhạc như thở dài. Đừng cắt ngắn.', 'C3CCC|C3CC2|C3C(3CCC|C4z2'],
      ['6/8', 54, 'Nhịp ru', 'Nhịp 6/8 đung đưa hai phách lớn. Ô cuối gõ một cái rồi ngân đủ sáu tiếng máy.', 'C3CCC|C2CC3|CCCC2C|C6'],
      ['2/2', 108, 'Đoạn tám ô nhịp 2/2', 'Ô năm lặng nửa phách rồi mới vào. Giữ hai phách trắng trong người.', 'C4C2C2|C2C2C4|C3CC2C2|C6z2|z2C2C2C2|C4C3C|C2C4C2|C8'],
      ['3/8', 76, 'Về đích', 'Nhịp 3/8 nhanh hơn, hai ô gộp thành một hơi. Nhấn phách một của ô lẻ.', 'C/C/CC|C3/C/C|C/C/C/C/C|C2z|CC/C/C|C/C/C/C/C/C/|C2C|C3']
    ],
    25: [
      ['4/4', 84, 'Tám móc đơn thật đều', 'Đọc nhiều dấu thăng dễ làm nhịp chậm lại. Tập cho tay đều trước đã.', 'CCCCCCCC|C2CCC2CC|CCCCC4|C6z2'],
      ['2/4', 69, 'Kép sau rồi kép trước', 'Hai hình soi gương nhau trong một ô: dài, ngắn ngắn, rồi ngắn ngắn, dài.', 'CC/C/C/C/C|C2CC/C/|C/C/CCC/C/|C4'],
      ['3/4', 84, 'Lặng đen ở phách giữa', 'Phách hai im. Nghe khoảng trống đó như một phần của câu nhạc.', 'C2z2C2|CCz2CC|C2z2(3CCC|C4z2'],
      ['2/4', 72, 'Nghe và gõ lại', 'Bốn câu, bốn hình khác nhau. Gọi tên hình ngay sau khi nghe.', 'CC/C/CC|C4;C/C/CC2|C2C2;CC2C|C2z2;C3/C/CC/C/|C4'],
      ['4/4', 84, 'Câu bốn ô nhịp 4/4', 'Câu hỏi hai ô, câu đáp hai ô. Câu đáp có thêm chùm ba.', 'C3CC2CC|C4C2z2|C3C(3CCCC2|C6z2'],
      ['2/4', 56, 'Tám cái rồi hai cái', 'Ô một gõ tám cái, ô hai gõ hai cái. Tay nhanh gấp bốn mà tiếng máy không nhanh theo.', 'C/C/C/C/C/C/C/C/|C2C2|C/C/C/C/CC|C4'],
      ['3/8', 72, 'Đoạn tám ô nhịp 3/8', 'Ô nhịp ngắn nên trôi nhanh. Nhìn trước ít nhất một ô.', 'CCC|C2C|C/C/C/C/C|C2z|CCC|C3/C/C|C/C/C/C/C/C/|C3'],
      ['4/4', 92, 'Về đích', 'Những hình tiết tấu hay gặp nhất, gom vào một bài. Đạt 8 điểm rồi thì chỉ còn lo cao độ.', 'C2CC/C/C2CC|CC2CC4|C3/C/C2C/C/CC2|C4z2C2|C3CCCCC|zCCCC2C2|C2(3CCCCC/C/C2|C8']
    ],
    26: [
      ['3/4', 84, 'Ba phách bình thản', 'Toàn nốt đen và móc đơn, để đầu óc rảnh mà đọc dấu giáng.', 'C2C2C2|CCC2CC|C4C2|C4z2'],
      ['4/4', 80, 'Đen chấm dôi nối nhau', 'Hai lần chấm dôi trong một ô. Nốt móc đơn nhẹ, dẫn sang nốt dài sau.', 'C3CC3C|C4C4|C3CC2CC|C8'],
      ['2/4', 76, 'Lặng đơn giữa phách', 'Gõ rồi im ngay, như nhón chân. Ô ba đảo lại: im trước, gõ sau.', 'CzCz|CzC2|zCzC|C2z2'],
      ['3/4', 84, 'Nghe và gõ lại', 'Nhịp ba, mỗi câu hai ô. Câu ba vào bằng lặng đơn.', 'C2CCC2|C6;C3CC2|C4z2;zCC2C2|C2C2C2;CCCCCC|C6'],
      ['3/8', 69, 'Câu bốn ô nhịp 3/8', 'Đếm móc đơn. Ô ba đủ sáu móc kép.', 'C2C|C/C/CC|C/C/C/C/C/C/|C3'],
      ['3/4', 80, 'Nghỉ phách mạnh', 'Ba ô đầu, máy kêu tiếng mạnh thì tay im, gõ ở phách hai và ba. Ô cuối mới gõ vào phách một.', 'z2C2C2|z2CCC2|z2C2CC|C6'],
      ['4/4', 80, 'Đoạn tám ô nhịp 4/4', 'Hai câu mở đầu giống nhau, tới ô bảy mới đổi.', 'C2C2C3C|C4C2z2|C2CCC2CC|C6z2|C2C2C3C|C4C2CC|CC2CC3/C/C2|C8'],
      ['6/8', 66, 'Về đích', 'Bài cuối của phần dấu hóa. Không còn hình nào mới, chỉ cần thật vững.', 'C2CCCC|C3/C/CC2C|C3-CCC|C3z3|CC/C/CC2C|C2CC3/C/C|CCCC/C/CC|C6']
    ]
  });

  // ---------- Bài giảng: trọng tâm, nhóm tiết tấu, điều cần nhớ ----------
  G.DHLY = {
    16: { f: 'Si giáng và Mi giáng cùng lúc. Fa thăng là âm dẫn của Son thứ.', c: ['h', 'q', 'q.e', 'ee'], m: ['Thứ tự dấu giáng: Si, Mi, La, Rê, Son, Đô, Fa. Hai dấu đầu là Si giáng và Mi giáng.', 'Từ hai dấu giáng trở lên, dấu áp cuối là âm chủ giọng trưởng. Chỉ Fa trưởng, một dấu giáng, là phải nhớ riêng.', 'Nhịp 2/2 có hai phách, mỗi phách một nốt trắng. Trong sách in còn viết bằng chữ C có gạch đứng.', 'Son thứ hòa âm nâng Fa thành Fa thăng, tạo quãng 2 tăng Mi giáng lên Fa thăng.'] },
    17: { f: 'Thêm Son thăng, âm dẫn của La. Mi thăng là âm dẫn của Fa thăng thứ.', c: ['trip', 'e.s', 'sse', 'ess'], m: ['Dấu thăng thứ ba là Son thăng. Dấu thăng cuối luôn là âm dẫn, lên nửa cung là âm chủ: La.', 'Mi thăng nghe giống Fa, nhưng phải viết là Mi thăng vì nó là bậc VII, dẫn lên Fa thăng.', 'Hai giọng cùng tên, một trưởng một thứ, hơn kém nhau ba dấu hóa: La trưởng ba dấu thăng, La thứ không dấu.'] },
    18: { f: 'Thêm La giáng. Nhịp 12/8 đếm bốn phách lớn.', c: ['q.e', 'e.s', 'ee', 're'], m: ['Ba dấu giáng: Si, Mi, La. Dấu áp cuối là Mi giáng, nên là Mi giáng trưởng.', 'Đô thứ hòa âm nâng Si giáng thành Si bình. Muốn nâng một nốt đang giáng thì dùng dấu bình.', 'Nhịp 12/8 có bốn phách lớn: mạnh, nhẹ, mạnh vừa, nhẹ. Mỗi phách lớn là một đen chấm dôi.', 'So Đô trưởng với Đô thứ hòa âm: chỉ khác bậc III và bậc VI.'] },
    19: { f: 'Bốn dấu thăng, chỉ Mi, La, Si là không thăng. Si thăng dẫn lên Đô thăng.', c: ['ssss', 'e.s', 'sse', 'ess'], m: ['Nhiều dấu hóa thì nhớ ngược lại cho nhanh: Mi trưởng chỉ có Mi, La, Si là không thăng.', 'Đô thăng thứ hòa âm nâng Si thành Si thăng. Si thăng nghe như Đô nhưng đứng ở chỗ của Si.', 'Dấu bình trong giọng nhiều dấu thăng làm nốt thấp xuống nửa cung.'] },
    20: { f: 'Bốn dấu giáng, chỉ Đô, Fa, Son là không giáng. Nhịp 9/8 đếm ba phách lớn.', c: ['e.s', 'q.e', 'ee', 'trip'], m: ['La giáng trưởng chỉ có Đô, Fa, Son là không giáng.', 'Fa thứ hòa âm nâng Mi giáng thành Mi bình. Hợp âm bậc V là Đô, Mi, Son, giống hợp âm chủ của Đô trưởng.', 'Nhịp 9/8 có ba phách lớn: mạnh, nhẹ, nhẹ. Đánh tay như nhịp 3/4.'] },
    21: { f: 'Năm dấu thăng, chỉ Mi và Si là không thăng. Gặp dấu thăng kép lần đầu.', c: ['eqe', 're', 'trip', 'ses'], m: ['Dấu thăng kép viết như chữ x, nâng nốt lên cả một cung. Fa thăng kép nghe như Son.', 'Son thăng thứ hòa âm nâng Fa thăng thành Fa thăng kép, vì Fa vốn đã thăng sẵn trong hóa biểu.', 'Si trưởng chỉ có Mi và Si là không thăng.'] },
    22: { f: 'Năm dấu giáng, chỉ Đô và Fa là không giáng. Nhịp 6/4 đếm hai phách lớn.', c: ['h.', 'h', 'q', 'q.e'], m: ['Rê giáng trưởng chỉ có Đô và Fa là không giáng.', 'Si giáng thứ hòa âm nâng La giáng thành La bình.', 'Nhịp 6/4 có hai phách lớn, mỗi phách một trắng chấm dôi. Cảm giác giống 6/8, chỉ viết bằng hình nốt lớn gấp đôi.', 'Rê giáng trưởng trùng âm với Đô thăng trưởng: viết khác, nghe như nhau.'] },
    23: { f: 'Sáu dấu thăng, chỉ còn Si là không thăng. Mi thăng nghe như Fa.', c: ['e.s', 'ssss', 'ess', 'eqe'], m: ['Fa thăng trưởng chỉ có Si là không thăng.', 'Âm dẫn của Fa thăng trưởng là Mi thăng, nghe như Fa.', 'Rê thăng thứ hòa âm nâng Đô thăng thành Đô thăng kép, nghe như Rê.', 'Fa thăng trưởng trùng âm với Son giáng trưởng. Sáu dấu thăng hay sáu dấu giáng, trên đàn là một.'] },
    24: { f: 'Sáu dấu giáng, chỉ còn Fa là không giáng. Đô giáng nghe như Si.', c: ['q.e', 'e.s', 'trip', 'sse'], m: ['Son giáng trưởng chỉ có Fa là không giáng.', 'Đô giáng nghe như Si, nhưng là bậc IV nên phải mang tên Đô. Mỗi bậc của gam dùng một tên nốt riêng.', 'Mi giáng thứ hòa âm nâng Rê giáng thành Rê bình.', 'Móc tam có ba móc, dài bằng nửa móc kép. Một nốt đen bằng tám móc tam.'] },
    25: { f: 'Cả bảy nốt đều thăng: đọc như Đô trưởng rồi nâng tất cả nửa cung.', c: ['ess', 'sse', 'eqe', 'trip'], m: ['Bảy dấu thăng là mọi nốt đều thăng, nên không cần nhớ nốt nào ngoại lệ.', 'Bài Đô trưởng đổi hóa biểu thành bảy dấu thăng là thành Đô thăng trưởng, nốt nằm nguyên chỗ.', 'Dấu hóa bất thường cũng dịch theo: Fa thăng thành Fa thăng kép, Si giáng thành Si bình.', 'La thăng thứ hòa âm nâng Son thăng thành Son thăng kép.'] },
    26: { f: 'Cả bảy nốt đều giáng: đọc như Đô trưởng rồi hạ tất cả nửa cung.', c: ['q.e', 'er', 'ee', 'e.s'], m: ['Bảy dấu giáng: Si, Mi, La, Rê, Son, Đô, Fa. Dấu áp cuối là Đô giáng, đúng như quy tắc.', 'Đô giáng trưởng trùng âm với Si trưởng. Fa giáng nghe như Mi, Đô giáng nghe như Si.', 'Dấu giáng kép viết hai dấu giáng liền nhau, hạ nốt xuống cả một cung.', 'Có 15 hóa biểu, mỗi hóa biểu một giọng trưởng và một giọng thứ, tất cả là 30 giọng. Em đã đi hết.'] }
  };

  // ---------- Mười câu nhạc lý mỗi chặng, đáp án đúng viết đầu tiên ----------
  const HB = (s, q, a, w) => [q, a, w, { a: 'z8', m: '4/4', s }];
  Object.assign(QUIZ, {
    16: [
      ['Hóa biểu hai dấu giáng gồm những dấu nào?', ['Si giáng, Mi giáng', 'Si giáng, La giáng', 'Mi giáng, La giáng', 'Fa thăng, Đô thăng'], 'Dấu giáng luôn xuất hiện theo thứ tự Si, Mi, La, Rê, Son, Đô, Fa.'],
      ['Hai dấu giáng là giọng trưởng nào?', ['Si giáng trưởng', 'Mi giáng trưởng', 'Fa trưởng', 'Rê trưởng'], 'Từ hai dấu giáng trở lên, dấu áp cuối là âm chủ: Si giáng.'],
      ['Giọng thứ song song của Si giáng trưởng là giọng nào?', ['Son thứ', 'Đô thứ', 'Rê thứ', 'Si giáng thứ'], 'Bậc VI của Si giáng trưởng là Son.'],
      ['Hợp âm chủ của Si giáng trưởng gồm những âm nào?', ['Si giáng, Rê, Fa', 'Si giáng, Rê giáng, Fa', 'Si giáng, Mi giáng, Son', 'Fa, La, Đô'], 'Lấy bậc I, III, V của gam.'],
      ['Son thứ hòa âm nâng nốt nào?', ['Fa thành Fa thăng', 'Mi giáng thành Mi bình', 'Si giáng thành Si bình', 'Đô thành Đô thăng'], 'Bậc VII của Son thứ là Fa. Nâng lên thì có âm dẫn Fa thăng.'],
      ['Từ Mi giáng lên Fa thăng là quãng gì?', ['2 tăng', '3 thứ', '2 trưởng', '3 giảm'], 'Hai bậc liền nhau mà rộng một cung rưỡi, dấu ấn của Son thứ hòa âm.'],
      ['Nhịp 2/2 có mấy phách, mỗi phách là nốt gì?', ['2 phách, mỗi phách một nốt trắng', '4 phách, mỗi phách một nốt đen', '2 phách, mỗi phách một nốt đen', '2 phách, mỗi phách một nốt tròn'], 'Số dưới là 2, nghĩa là nốt trắng làm một phách.'],
      ['Nửa cung của gam Si giáng trưởng nằm ở đâu?', ['Rê – Mi giáng và La – Si giáng', 'Đô – Rê và Son – La', 'Si giáng – Đô và Fa – Son', 'Mi giáng – Fa và La – Si giáng'], 'Gam trưởng nào cũng có nửa cung ở bậc III – IV và bậc VII – I.'],
      HB(-2, 'Hóa biểu này là giọng thứ nào?', ['Son thứ', 'Rê thứ', 'Đô thứ', 'Si thứ'], 'Hai dấu giáng: Si giáng trưởng hoặc Son thứ.'),
      ['Nốt trên khuông đọc là gì?', ['Mi giáng', 'Mi', 'Rê', 'Fa'], 'Hóa biểu có Mi giáng, nên mọi nốt Mi trong bài đều là Mi giáng.', { a: 'e8', m: '4/4', s: -2 }]
    ],
    17: [
      ['Hóa biểu ba dấu thăng gồm những dấu nào?', ['Fa, Đô, Son', 'Fa, Đô, Rê', 'Đô, Son, Rê', 'Fa, Son, La'], 'Thứ tự dấu thăng: Fa, Đô, Son, Rê, La, Mi, Si.'],
      ['Ba dấu thăng là giọng trưởng nào?', ['La trưởng', 'Mi trưởng', 'Rê trưởng', 'Mi giáng trưởng'], 'Dấu thăng cuối là Son thăng, lên nửa cung là La.'],
      ['Giọng thứ song song của La trưởng là giọng nào?', ['Fa thăng thứ', 'Đô thăng thứ', 'La thứ', 'Fa thứ'], 'Bậc VI của La trưởng là Fa thăng.'],
      ['Fa thăng thứ hòa âm nâng nốt nào?', ['Mi thành Mi thăng', 'Rê thành Rê thăng', 'La thành La thăng', 'Si thành Si thăng'], 'Bậc VII là Mi. Nâng lên thành Mi thăng, dẫn về Fa thăng.'],
      ['Trong Fa thăng thứ, vì sao viết Mi thăng mà không viết Fa?', ['Vì bậc VII phải mang tên Mi', 'Vì Mi thăng cao hơn Fa', 'Vì khuông nhạc không có chỗ cho Fa', 'Vì hóa biểu không cho dùng Fa'], 'Mỗi bậc của gam dùng một tên nốt riêng. Tên Fa đã thuộc về âm chủ Fa thăng.'],
      ['Hợp âm chủ của La trưởng gồm những âm nào?', ['La, Đô thăng, Mi', 'La, Đô, Mi', 'La, Rê, Fa thăng', 'Mi, Son thăng, Si'], 'Đô thăng tạo quãng 3 trưởng với La.'],
      ['La trưởng và La thứ hơn kém nhau mấy dấu hóa?', ['3 dấu', '1 dấu', '2 dấu', 'Không khác'], 'La thứ không có dấu, La trưởng có ba dấu thăng. Hai giọng cùng tên luôn cách nhau ba dấu.'],
      ['Hợp âm bậc V của La trưởng gồm những âm nào?', ['Mi, Son thăng, Si', 'Mi, Son, Si', 'Rê, Fa thăng, La', 'Đô thăng, Mi, Son thăng'], 'Bậc V của La là Mi, Son thăng là âm dẫn.'],
      ['Từ La lên Son thăng là quãng gì?', ['7 trưởng', '7 thứ', '8 đúng', '6 trưởng'], 'Son thăng chỉ còn cách La ở trên nửa cung.'],
      HB(3, 'Hóa biểu này là giọng trưởng nào?', ['La trưởng', 'Rê trưởng', 'Mi trưởng', 'La giáng trưởng'], 'Dấu cuối là Son thăng, lên nửa cung là La.')
    ],
    18: [
      ['Hóa biểu ba dấu giáng gồm những dấu nào?', ['Si, Mi, La', 'Si, Mi, Rê', 'Mi, La, Rê', 'Si, La, Son'], 'Ba dấu đầu trong thứ tự Si, Mi, La, Rê, Son, Đô, Fa.'],
      ['Ba dấu giáng là giọng trưởng nào?', ['Mi giáng trưởng', 'La giáng trưởng', 'Si giáng trưởng', 'La trưởng'], 'Dấu áp cuối là Mi giáng.'],
      ['Đô thứ hòa âm nâng nốt nào?', ['Si giáng thành Si bình', 'La giáng thành La bình', 'Mi giáng thành Mi bình', 'Son thành Son thăng'], 'Bậc VII là Si giáng, nâng nửa cung thành Si bình.'],
      ['Muốn nâng Si giáng lên nửa cung thì viết dấu gì?', ['Dấu bình', 'Dấu thăng', 'Dấu giáng kép', 'Không cần viết gì'], 'Dấu bình xóa dấu giáng của hóa biểu, nên nốt cao lên nửa cung.'],
      ['Đô trưởng và Đô thứ hòa âm khác nhau ở những bậc nào?', ['Bậc III và bậc VI', 'Bậc II và bậc V', 'Bậc IV và bậc V', 'Bậc I và bậc VII'], 'Đô thứ hòa âm có Mi giáng và La giáng. Bậc VII ở cả hai đều là Si.'],
      ['Nhịp 12/8 có mấy phách lớn?', ['4, mỗi phách một đen chấm dôi', '12, mỗi phách một móc đơn', '3, mỗi phách một nốt trắng', '6, mỗi phách một nốt đen'], 'Mười hai móc đơn chia thành bốn nhóm ba.'],
      ['Hợp âm chủ của Mi giáng trưởng gồm những âm nào?', ['Mi giáng, Son, Si giáng', 'Mi giáng, Son giáng, Si giáng', 'Mi giáng, La giáng, Đô', 'Si giáng, Rê, Fa'], 'Bậc I, III, V của gam.'],
      ['Từ La giáng lên Si bình là quãng gì?', ['2 tăng', '3 thứ', '2 trưởng', '2 thứ'], 'Hai bậc liền nhau, rộng một cung rưỡi: quãng đặc trưng của Đô thứ hòa âm.'],
      ['Mi giáng trưởng và Mi trưởng có gì chung?', ['Nốt nằm cùng chỗ trên khuông', 'Cùng hóa biểu', 'Cùng số dấu hóa', 'Cùng âm dẫn'], 'Ba dấu giáng và bốn dấu thăng, cộng lại bằng bảy. Đổi hóa biểu là xong, nốt không phải viết lại.'],
      HB(-3, 'Hóa biểu này là giọng thứ nào?', ['Đô thứ', 'Fa thứ', 'Son thứ', 'La thứ'], 'Ba dấu giáng: Mi giáng trưởng hoặc Đô thứ.')
    ],
    19: [
      ['Hóa biểu bốn dấu thăng gồm những dấu nào?', ['Fa, Đô, Son, Rê', 'Fa, Đô, Son, La', 'Fa, Son, La, Rê', 'Đô, Rê, Son, La'], 'Thêm Rê thăng sau Fa, Đô, Son.'],
      ['Bốn dấu thăng là giọng trưởng nào?', ['Mi trưởng', 'Si trưởng', 'La trưởng', 'La giáng trưởng'], 'Dấu cuối là Rê thăng, lên nửa cung là Mi.'],
      ['Trong Mi trưởng, những nốt nào không có dấu thăng?', ['Mi, La, Si', 'Mi, Son, Si', 'Đô, Fa, Son', 'Rê, Mi, La'], 'Nhớ ba nốt này nhanh hơn nhớ bốn nốt thăng.'],
      ['Giọng thứ song song của Mi trưởng là giọng nào?', ['Đô thăng thứ', 'Son thăng thứ', 'Mi thứ', 'Fa thăng thứ'], 'Bậc VI của Mi trưởng là Đô thăng.'],
      ['Đô thăng thứ hòa âm nâng nốt nào?', ['Si thành Si thăng', 'La thành La thăng', 'Mi thành Mi thăng', 'Son thăng thành Son thăng kép'], 'Bậc VII của Đô thăng thứ là Si.'],
      ['Si thăng trùng âm với nốt nào?', ['Đô', 'Si giáng', 'Đô thăng', 'La thăng'], 'Cùng một phím đàn, khác tên. Viết Si thăng vì nó dẫn lên Đô thăng.'],
      ['Âm dẫn của Mi trưởng là âm nào?', ['Rê thăng', 'Rê', 'Fa thăng', 'Si'], 'Rê thăng ở ngay dưới Mi nửa cung.'],
      ['Hợp âm chủ của Đô thăng thứ gồm những âm nào?', ['Đô thăng, Mi, Son thăng', 'Đô thăng, Mi thăng, Son thăng', 'Đô, Mi giáng, Son', 'Mi, Son thăng, Si'], 'Đô thăng lên Mi là quãng 3 thứ.'],
      ['Mi trưởng và Mi thứ hơn kém nhau mấy dấu hóa?', ['3 dấu', '1 dấu', '4 dấu', '2 dấu'], 'Mi thứ một dấu thăng, Mi trưởng bốn dấu thăng.'],
      HB(4, 'Hóa biểu này là giọng trưởng nào?', ['Mi trưởng', 'La trưởng', 'Si trưởng', 'Rê trưởng'], 'Bốn dấu thăng, dấu cuối là Rê thăng.')
    ],
    20: [
      ['Hóa biểu bốn dấu giáng gồm những dấu nào?', ['Si, Mi, La, Rê', 'Si, Mi, La, Son', 'Mi, La, Rê, Son', 'Si, La, Rê, Đô'], 'Thêm Rê giáng sau Si, Mi, La.'],
      ['Bốn dấu giáng là giọng trưởng nào?', ['La giáng trưởng', 'Rê giáng trưởng', 'Mi giáng trưởng', 'Mi trưởng'], 'Dấu áp cuối là La giáng.'],
      ['Trong La giáng trưởng, những nốt nào không có dấu giáng?', ['Đô, Fa, Son', 'Đô, Rê, Son', 'Fa, Son, Si', 'Đô, Mi, Fa'], 'Chỉ còn Đô, Fa, Son. Gặp bốn nốt kia thì hạ xuống.'],
      ['Giọng thứ song song của La giáng trưởng là giọng nào?', ['Fa thứ', 'Đô thứ', 'La giáng thứ', 'Si giáng thứ'], 'Bậc VI của La giáng trưởng là Fa.'],
      ['Fa thứ hòa âm nâng nốt nào?', ['Mi giáng thành Mi bình', 'Rê giáng thành Rê bình', 'La giáng thành La bình', 'Si giáng thành Si bình'], 'Bậc VII của Fa thứ là Mi giáng.'],
      ['Nhịp 9/8 có mấy phách lớn?', ['3, mỗi phách một đen chấm dôi', '9, mỗi phách một móc đơn', '4, mỗi phách một nốt đen', '2, mỗi phách một trắng chấm dôi'], 'Chín móc đơn chia thành ba nhóm ba.'],
      ['Hợp âm chủ của Fa thứ gồm những âm nào?', ['Fa, La giáng, Đô', 'Fa, La, Đô', 'Fa, Si giáng, Rê giáng', 'Đô, Mi, Son'], 'La giáng tạo quãng 3 thứ với Fa.'],
      ['Fa trưởng và Fa thứ hơn kém nhau mấy dấu giáng?', ['3 dấu', '1 dấu', '2 dấu', '4 dấu'], 'Fa trưởng một dấu giáng, Fa thứ bốn dấu giáng.'],
      ['Muốn hát một bài La trưởng thành La giáng trưởng mà không viết lại nốt thì làm gì?', ['Đổi ba dấu thăng thành bốn dấu giáng', 'Thêm một dấu giáng', 'Bỏ hết dấu thăng', 'Đổi khóa nhạc'], 'Ba cộng bốn bằng bảy: mọi nốt nằm nguyên chỗ, chỉ thấp xuống nửa cung.'],
      HB(-4, 'Hóa biểu này là giọng trưởng nào?', ['La giáng trưởng', 'Mi giáng trưởng', 'Rê giáng trưởng', 'La trưởng'], 'Bốn dấu giáng, dấu áp cuối là La giáng.')
    ],
    21: [
      ['Hóa biểu năm dấu thăng gồm những dấu nào?', ['Fa, Đô, Son, Rê, La', 'Fa, Đô, Son, Rê, Mi', 'Đô, Son, Rê, La, Si', 'Fa, Son, La, Si, Đô'], 'Thêm La thăng vào bốn dấu của Mi trưởng.'],
      ['Năm dấu thăng là giọng trưởng nào?', ['Si trưởng', 'Fa thăng trưởng', 'Mi trưởng', 'Rê giáng trưởng'], 'Dấu cuối là La thăng, lên nửa cung là Si.'],
      ['Trong Si trưởng chỉ có hai nốt không thăng. Đó là hai nốt nào?', ['Mi và Si', 'Si và Đô', 'Mi và La', 'Fa và Si'], 'Gặp Mi, Si thì để nguyên, còn lại thăng hết.'],
      ['Giọng thứ song song của Si trưởng là giọng nào?', ['Son thăng thứ', 'Rê thăng thứ', 'Si thứ', 'Đô thăng thứ'], 'Bậc VI của Si trưởng là Son thăng.'],
      ['Son thăng thứ hòa âm nâng nốt nào?', ['Fa thăng thành Fa thăng kép', 'Mi thành Mi thăng', 'Rê thăng thành Rê thăng kép', 'Si thành Si thăng'], 'Bậc VII là Fa thăng. Đã thăng sẵn nên nâng thêm thì thành thăng kép.'],
      ['Dấu thăng kép nâng nốt lên bao nhiêu?', ['Một cung', 'Nửa cung', 'Một cung rưỡi', 'Hai cung'], 'Hai lần nửa cung. Dấu thăng kép viết như chữ x.'],
      ['Fa thăng kép nghe giống nốt nào?', ['Son', 'Fa', 'Son thăng', 'Mi'], 'Fa lên một cung là Son.'],
      ['Hợp âm chủ của Si trưởng gồm những âm nào?', ['Si, Rê thăng, Fa thăng', 'Si, Rê, Fa thăng', 'Si, Mi, Son thăng', 'Fa thăng, La thăng, Đô thăng'], 'Rê thăng tạo quãng 3 trưởng với Si.'],
      ['Si trưởng viết cùng chỗ trên khuông với giọng nào?', ['Si giáng trưởng, hai dấu giáng', 'Si thứ, hai dấu thăng', 'La trưởng, ba dấu thăng', 'Mi trưởng, bốn dấu thăng'], 'Năm dấu thăng cộng hai dấu giáng bằng bảy.'],
      HB(5, 'Hóa biểu này là giọng trưởng nào?', ['Si trưởng', 'Mi trưởng', 'Fa thăng trưởng', 'La trưởng'], 'Năm dấu thăng, dấu cuối là La thăng.')
    ],
    22: [
      ['Hóa biểu năm dấu giáng gồm những dấu nào?', ['Si, Mi, La, Rê, Son', 'Si, Mi, La, Rê, Đô', 'Mi, La, Rê, Son, Đô', 'Si, La, Son, Fa, Mi'], 'Thêm Son giáng sau Si, Mi, La, Rê.'],
      ['Năm dấu giáng là giọng trưởng nào?', ['Rê giáng trưởng', 'Son giáng trưởng', 'La giáng trưởng', 'Si trưởng'], 'Dấu áp cuối là Rê giáng.'],
      ['Trong Rê giáng trưởng, hai nốt nào không giáng?', ['Đô và Fa', 'Đô và Son', 'Fa và Si', 'Mi và La'], 'Đô là âm dẫn, Fa là bậc III.'],
      ['Giọng thứ song song của Rê giáng trưởng là giọng nào?', ['Si giáng thứ', 'Fa thứ', 'Rê giáng thứ', 'Mi giáng thứ'], 'Bậc VI của Rê giáng trưởng là Si giáng.'],
      ['Si giáng thứ hòa âm nâng nốt nào?', ['La giáng thành La bình', 'Son giáng thành Son bình', 'Rê giáng thành Rê bình', 'Mi giáng thành Mi bình'], 'Bậc VII của Si giáng thứ là La giáng.'],
      ['Nhịp 6/4 có mấy phách lớn?', ['2, mỗi phách một trắng chấm dôi', '6, mỗi phách một nốt trắng', '3, mỗi phách một nốt trắng', '4, mỗi phách một nốt đen'], 'Sáu nốt đen chia thành hai nhóm ba.'],
      ['Hợp âm chủ của Rê giáng trưởng gồm những âm nào?', ['Rê giáng, Fa, La giáng', 'Rê giáng, Fa giáng, La giáng', 'Rê, Fa thăng, La', 'La giáng, Đô, Mi giáng'], 'Bậc I, III, V của gam.'],
      ['Rê giáng trùng âm với nốt nào?', ['Đô thăng', 'Rê thăng', 'Đô', 'Mi giáng'], 'Cùng phím đen nằm giữa Đô và Rê.'],
      ['Nửa cung của gam Rê giáng trưởng nằm ở đâu?', ['Fa – Son giáng và Đô – Rê giáng', 'Mi giáng – Fa và La giáng – Si giáng', 'Rê giáng – Mi giáng và Si giáng – Đô', 'Son giáng – La giáng và Đô – Rê giáng'], 'Bậc III – IV và bậc VII – I.'],
      HB(-5, 'Hóa biểu này là giọng thứ nào?', ['Si giáng thứ', 'Fa thứ', 'Mi giáng thứ', 'Son thứ'], 'Năm dấu giáng: Rê giáng trưởng hoặc Si giáng thứ.')
    ],
    23: [
      ['Hóa biểu sáu dấu thăng gồm những dấu nào?', ['Fa, Đô, Son, Rê, La, Mi', 'Fa, Đô, Son, Rê, La, Si', 'Đô, Rê, Mi, Son, La, Si', 'Fa, Son, La, Si, Đô, Rê'], 'Chỉ còn thiếu Si thăng là đủ bảy.'],
      ['Sáu dấu thăng là giọng trưởng nào?', ['Fa thăng trưởng', 'Đô thăng trưởng', 'Si trưởng', 'Son trưởng'], 'Dấu cuối là Mi thăng, lên nửa cung là Fa thăng.'],
      ['Trong Fa thăng trưởng chỉ một nốt không thăng. Đó là nốt nào?', ['Si', 'Mi', 'Fa', 'Đô'], 'Si là bậc IV của Fa thăng trưởng.'],
      ['Giọng thứ song song của Fa thăng trưởng là giọng nào?', ['Rê thăng thứ', 'La thăng thứ', 'Fa thăng thứ', 'Son thăng thứ'], 'Bậc VI của Fa thăng trưởng là Rê thăng.'],
      ['Rê thăng thứ hòa âm nâng nốt nào?', ['Đô thăng thành Đô thăng kép', 'La thăng thành La thăng kép', 'Si thành Si thăng', 'Fa thăng thành Fa thăng kép'], 'Bậc VII là Đô thăng, nâng thêm nửa cung thành thăng kép.'],
      ['Mi thăng trùng âm với nốt nào?', ['Fa', 'Mi giáng', 'Fa thăng', 'Rê thăng'], 'Giữa Mi và Fa không có phím đen.'],
      ['Fa thăng trưởng trùng âm với giọng nào?', ['Son giáng trưởng', 'Fa trưởng', 'Mi trưởng', 'La giáng trưởng'], 'Sáu dấu thăng hay sáu dấu giáng, nghe y như nhau.'],
      ['Hợp âm chủ của Fa thăng trưởng gồm những âm nào?', ['Fa thăng, La thăng, Đô thăng', 'Fa thăng, La, Đô thăng', 'Fa, La, Đô', 'Fa thăng, Si, Rê thăng'], 'Cả ba âm đều thăng.'],
      ['Bài Fa trưởng đổi hóa biểu thành mấy dấu thăng thì nốt vẫn nằm nguyên chỗ?', ['6 dấu thăng', '5 dấu thăng', '7 dấu thăng', '1 dấu thăng'], 'Fa trưởng một dấu giáng. Một cộng sáu bằng bảy.'],
      HB(6, 'Hóa biểu này là giọng trưởng nào?', ['Fa thăng trưởng', 'Si trưởng', 'Đô thăng trưởng', 'Mi trưởng'], 'Sáu dấu thăng, dấu cuối là Mi thăng.')
    ],
    24: [
      ['Hóa biểu sáu dấu giáng gồm những dấu nào?', ['Si, Mi, La, Rê, Son, Đô', 'Si, Mi, La, Rê, Son, Fa', 'Mi, La, Rê, Son, Đô, Fa', 'Đô, Rê, Mi, Son, La, Fa'], 'Chỉ còn thiếu Fa giáng là đủ bảy.'],
      ['Sáu dấu giáng là giọng trưởng nào?', ['Son giáng trưởng', 'Rê giáng trưởng', 'Đô giáng trưởng', 'La giáng trưởng'], 'Dấu áp cuối là Son giáng.'],
      ['Trong Son giáng trưởng chỉ một nốt không giáng. Đó là nốt nào?', ['Fa', 'Đô', 'Si', 'Mi'], 'Fa là âm dẫn của Son giáng.'],
      ['Giọng thứ song song của Son giáng trưởng là giọng nào?', ['Mi giáng thứ', 'Si giáng thứ', 'La giáng thứ', 'Son giáng thứ'], 'Bậc VI của Son giáng trưởng là Mi giáng.'],
      ['Mi giáng thứ hòa âm nâng nốt nào?', ['Rê giáng thành Rê bình', 'Đô giáng thành Đô bình', 'Son giáng thành Son bình', 'La giáng thành La bình'], 'Bậc VII của Mi giáng thứ là Rê giáng.'],
      ['Đô giáng trùng âm với nốt nào?', ['Si', 'Si giáng', 'Đô', 'La'], 'Giữa Si và Đô không có phím đen, nên Đô hạ nửa cung là Si.'],
      ['Gam Son giáng trưởng viết Đô giáng mà không viết Si. Vì sao?', ['Vì mỗi bậc phải có một tên nốt riêng', 'Vì Đô giáng cao hơn Si', 'Vì Si không có trên khuông', 'Vì viết thế dễ hát hơn'], 'Bậc III đã là Si giáng, nên bậc IV phải mang tên Đô.'],
      ['Hợp âm chủ của Mi giáng thứ gồm những âm nào?', ['Mi giáng, Son giáng, Si giáng', 'Mi giáng, Son, Si giáng', 'Mi, Son, Si', 'Mi giáng, La giáng, Đô giáng'], 'Son giáng tạo quãng 3 thứ với Mi giáng.'],
      ['Nốt móc tam dài bằng bao nhiêu?', ['Nửa nốt móc kép', 'Nửa nốt móc đơn', 'Bằng nốt móc kép', 'Một phần tư nốt móc kép'], 'Một nốt đen bằng bốn móc kép, bằng tám móc tam.'],
      HB(-6, 'Hóa biểu này là giọng trưởng nào?', ['Son giáng trưởng', 'Rê giáng trưởng', 'Đô giáng trưởng', 'La giáng trưởng'], 'Sáu dấu giáng, dấu áp cuối là Son giáng.')
    ],
    25: [
      ['Hóa biểu bảy dấu thăng có nghĩa là gì?', ['Cả bảy tên nốt đều thăng', 'Chỉ nốt Si không thăng', 'Có hai nốt thăng kép', 'Âm chủ là Si thăng'], 'Bảy tên nốt, bảy dấu thăng, không có ngoại lệ.'],
      ['Bảy dấu thăng là giọng trưởng nào?', ['Đô thăng trưởng', 'Fa thăng trưởng', 'Si trưởng', 'Đô trưởng'], 'Dấu cuối là Si thăng, lên nửa cung là Đô thăng.'],
      ['Giọng thứ song song của Đô thăng trưởng là giọng nào?', ['La thăng thứ', 'Rê thăng thứ', 'Đô thăng thứ', 'La thứ'], 'Bậc VI của Đô thăng trưởng là La thăng.'],
      ['La thăng thứ hòa âm nâng nốt nào?', ['Son thăng thành Son thăng kép', 'Fa thăng thành Fa thăng kép', 'Mi thăng thành Mi thăng kép', 'Rê thăng thành Rê thăng kép'], 'Bậc VII là Son thăng.'],
      ['Đô thăng trưởng trùng âm với giọng nào?', ['Rê giáng trưởng', 'Đô trưởng', 'Rê trưởng', 'Si giáng trưởng'], 'Bảy dấu thăng hoặc năm dấu giáng, trên đàn là một.'],
      ['Cách đọc nhanh một bài Đô thăng trưởng là gì?', ['Đọc như Đô trưởng, mọi nốt cao lên nửa cung', 'Đọc như Rê trưởng', 'Đọc như khóa Fa', 'Bỏ qua các dấu thăng'], 'Nốt nằm đúng chỗ của Đô trưởng, chỉ khác hóa biểu.'],
      ['Bài Đô trưởng có nốt Fa thăng. Viết sang Đô thăng trưởng thì nốt đó thành gì?', ['Fa thăng kép', 'Fa thăng', 'Son thăng', 'Mi thăng'], 'Mọi nốt lên nửa cung, Fa thăng lên nửa cung là Fa thăng kép.'],
      ['Hợp âm chủ của Đô thăng trưởng gồm những âm nào?', ['Đô thăng, Mi thăng, Son thăng', 'Đô thăng, Mi, Son thăng', 'Đô, Mi, Son', 'Đô thăng, Fa thăng, La thăng'], 'Đô, Mi, Son cùng lên nửa cung.'],
      ['Bài đang ở Fa thăng trưởng muốn sang giọng bậc V thì đến giọng nào?', ['Đô thăng trưởng', 'Rê giáng thứ', 'Si trưởng', 'Son trưởng'], 'Bậc V của Fa thăng là Đô thăng. Giữ dấu thăng thì mắt không phải đổi cách đọc.'],
      HB(7, 'Hóa biểu này là giọng trưởng nào?', ['Đô thăng trưởng', 'Fa thăng trưởng', 'Đô giáng trưởng', 'Si trưởng'], 'Đủ bảy dấu thăng.')
    ],
    26: [
      ['Bảy dấu giáng xuất hiện theo thứ tự nào?', ['Si, Mi, La, Rê, Son, Đô, Fa', 'Fa, Đô, Son, Rê, La, Mi, Si', 'Đô, Rê, Mi, Fa, Son, La, Si', 'Si, La, Son, Fa, Mi, Rê, Đô'], 'Đọc ngược thứ tự dấu thăng là ra thứ tự dấu giáng.'],
      ['Bảy dấu giáng là giọng trưởng nào?', ['Đô giáng trưởng', 'Son giáng trưởng', 'Rê giáng trưởng', 'Đô trưởng'], 'Dấu áp cuối là Đô giáng.'],
      ['Giọng thứ song song của Đô giáng trưởng là giọng nào?', ['La giáng thứ', 'Mi giáng thứ', 'Đô thứ', 'Fa thứ'], 'Bậc VI của Đô giáng trưởng là La giáng.'],
      ['La giáng thứ hòa âm nâng nốt nào?', ['Son giáng thành Son bình', 'Fa giáng thành Fa bình', 'Mi giáng thành Mi bình', 'Đô giáng thành Đô bình'], 'Bậc VII của La giáng thứ là Son giáng.'],
      ['Đô giáng trưởng trùng âm với giọng nào?', ['Si trưởng', 'Đô trưởng', 'Si giáng trưởng', 'La trưởng'], 'Bảy dấu giáng hoặc năm dấu thăng, nghe như nhau.'],
      ['Fa giáng trùng âm với nốt nào?', ['Mi', 'Fa', 'Mi giáng', 'Rê'], 'Giữa Mi và Fa không có phím đen.'],
      ['Có tất cả bao nhiêu hóa biểu, tính cả hóa biểu không dấu?', ['15', '12', '14', '24'], 'Bảy hóa biểu thăng, bảy hóa biểu giáng và một hóa biểu trống.'],
      ['30 giọng trưởng và thứ, nghe thật ra chỉ có 24. Vì sao?', ['Vì có 6 cặp giọng trùng âm', 'Vì 6 giọng không ai dùng', 'Vì đàn piano thiếu phím', 'Vì giọng thứ không tính'], 'Năm, sáu, bảy dấu thăng trùng âm với bảy, sáu, năm dấu giáng: ba cặp trưởng, ba cặp thứ.'],
      ['Bài Đô trưởng có nốt Si giáng. Viết sang Đô giáng trưởng thì nốt đó thành gì?', ['Si giáng kép', 'Si giáng', 'La giáng', 'Si bình'], 'Mọi nốt xuống nửa cung, Si giáng xuống nửa cung là Si giáng kép.'],
      HB(-7, 'Hóa biểu này là giọng trưởng nào?', ['Đô giáng trưởng', 'Son giáng trưởng', 'Đô thăng trưởng', 'Rê giáng trưởng'], 'Đủ bảy dấu giáng, dấu áp cuối là Đô giáng.')
    ]
  });

  // ---------- Giáo án: bốn buổi mỗi chặng ----------
  // khung chung của bốn buổi; X là mười hai bài hát theo thứ tự dễ đến khó, N là tên và mục tiêu từng buổi
  const ses = (N, X) => [
    ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:gam:1', ...X.slice(0, 3), 'ga:1', 'nn:1', 'cn:1', 'ta:1'], ['ly', 'tt:3', 'tt:4', 'gam:rai', 'gam:rai:1', ...X.slice(3, 6), 'ga:3', 'cn:2', 'cn:3', 'ta:2'],
    ['tt:5', 'tt:6', 'gam:m3', 'gam:q3:1', ...X.slice(6, 9), 'xg:1', 'ga:4', 'cn:4', 'dn:1', 'ta:3'], ['tt:7', 'tt:8', 'gam:q4', ...X.slice(9, 12), 'xg:2', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']
  ].map((ids, i) => [...N[i], ids.map(x => /^(D\d-|\d)/.test(x) ? 'xa:' + x : x)]);
  LESSONS.push(
    { short: 'Hai dấu giáng', hi: 'Si giáng đã quen rồi, giờ thêm Mi giáng. Hai dấu này hay đi cặp với nhau, em tập cho mắt thấy cả hai cùng lúc.',
      aims: ['Nhớ Si giáng và Mi giáng ở mọi quãng tám.', 'Nghe được Fa thăng kéo về Son trong Son thứ.', 'Đếm nhịp 2/2 theo hai phách trắng.'],
      traps: [['Nhớ Si giáng mà quên Mi giáng.', 'Hát rải Si giáng, Rê, Fa rồi thêm Rê, Mi giáng, Rê vài lượt.'], ['Fa thăng của Son thứ hát thấp.', 'Hát Son, Fa thăng, Son trước khi vào bài.'], ['Nhịp 2/2 hát nặng nề như bốn phách.', 'Chỉ nhấn hai lần trong một ô, mỗi lần một nốt trắng.']],
      off: ['Viết gam Si giáng trưởng và Son thứ cạnh nhau, khoanh hai âm chủ.', 'Tay vỗ nốt đen, chân gõ nốt trắng, một phút không ngừng.'],
      ses: ses([['Thêm Mi giáng', 'Đọc gam Si giáng trưởng và Son thứ, chưa cần nhanh.'], ['Son thứ và Fa thăng', 'Âm dẫn Fa thăng sát dưới Son.'], ['Câu nhạc cổ điển', 'Giữ hai dấu giáng khi giai điệu đi nhanh hơn.'], ['Kiểm tra hai dấu giáng', 'Ba bài ba loại nhịp, hát liền mạch.']],
        ['D1-138', 'D1-140', 'D1-139', 'D1-144', 'D1-146', 'D1-145', 'D1-141', 'D1-142', 'D2-35', 'D2-39', 'D2-38', 'D2-66']) },
    { short: 'Ba dấu thăng', hi: 'Thêm Son thăng là đủ ba. Đừng nhớ từng dấu rời rạc, hãy nhớ cả hợp âm La, Đô thăng, Mi.',
      aims: ['Nhớ đủ Fa thăng, Đô thăng, Son thăng.', 'Hát chắc quãng 3 trưởng La, Đô thăng.', 'Đọc được Mi thăng, âm dẫn của Fa thăng thứ.'],
      traps: [['Son thăng hát thành Son.', 'Hát La, Son thăng, La, nghe nửa cung thật sát.'], ['Đô thăng hát thấp.', 'Hát La, Si, Đô thăng rồi bỏ Si.'], ['Thấy Mi thăng thì khựng lại.', 'Mi thăng nghe như Fa và luôn đi lên Fa thăng.']],
      off: ['Đọc thầm gam La trưởng, gập một ngón tay mỗi khi gặp nốt thăng.', 'Lấy một bài Son trưởng đã thuộc, hát lại bắt đầu từ La.'],
      ses: ses([['Ba âm La, Đô thăng, Mi', 'Tìm chỗ tựa của La trưởng.'], ['Fa thăng thứ', 'Gặp Mi thăng mà không ngập ngừng.'], ['Chùm ba và móc kép', 'Tiết tấu dày hơn, dấu hóa vẫn đúng.'], ['Kiểm tra ba dấu thăng', 'Bài dài, có khóa Fa, giữ sức tới cuối.']],
        ['D2-44b', 'D2-23bks3', 'D2-42', 'D2-72ks3', 'D2-73ks3', 'D2-45', 'D2-43', 'D2-71ks3', 'D2-64', 'D2-41', 'D3-7ks3', 'D2-63']) },
    { short: 'Ba dấu giáng', hi: 'Mi giáng trưởng ấm, Đô thứ trầm. Cùng ba dấu giáng mà hai màu khác hẳn, em nghe thử xem.',
      aims: ['Nhớ đủ Si giáng, Mi giáng, La giáng.', 'Phân biệt Đô thứ với Đô trưởng qua Mi giáng.', 'Đếm nhịp 12/8 theo bốn phách lớn.'],
      traps: [['Quên La giáng khi câu nhạc đi xuống.', 'Khoanh mọi nốt La trong bài trước khi hát.'], ['Đô thứ nghe ra Đô trưởng.', 'Hát Đô, Mi giáng, Son, Đô. Mi giáng thấp hơn Mi nửa cung.'], ['Quên dấu bình trước Si trong Đô thứ.', 'Ở câu kết, Si bình dẫn về Đô. Hát Đô, Si, Đô trước.']],
      off: ['Hát gam Đô trưởng rồi Đô thứ, so bậc III và bậc VI.', 'Chân gõ bốn phách lớn, miệng đếm "một hai ba" trong mỗi phách.'],
      ses: ses([['Mi giáng trưởng', 'Ba dấu giáng, giọng ấm và rộng.'], ['Đô thứ', 'Si bình dẫn về Đô ở câu kết.'], ['Nhịp 6/8 và khóa Fa', 'Phách lớn đung đưa, đọc khóa Son rồi khóa Fa.'], ['Kiểm tra ba dấu giáng', 'Nhịp 12/8 và câu nhạc dài.']],
        ['D2-65', 'D2-46', 'D2-67kf3', 'D2-58', 'D2-47', 'D2-57', 'D2-54', 'D2-74', 'D3-9kf3', 'D2-56', 'D2-77', 'D3-4']) },
    { short: 'Bốn dấu thăng', hi: 'Từ đây trở đi, nhớ nốt không thăng nhanh hơn nhớ nốt thăng. Mi trưởng chỉ chừa Mi, La, Si.',
      aims: ['Nhớ thêm Rê thăng, âm dẫn của Mi.', 'Đọc Si thăng trong Đô thăng thứ mà không nhầm với Đô.', 'Đọc tên nốt đủ nhanh dù có bốn dấu thăng.'],
      traps: [['Nhớ không kịp bốn dấu thăng.', 'Nhớ ngược lại: chỉ Mi, La, Si là không thăng.'], ['Rê thăng hát thấp.', 'Hát Mi, Rê thăng, Mi cho thật sát.'], ['Đọc Si thăng thành Đô.', 'Si thăng đứng ở chỗ của Si và luôn đi lên Đô thăng.']],
      off: ['Viết hóa biểu bốn dấu thăng mười lần, đúng dòng, đúng khe.', 'Đọc tên nốt một bài Mi trưởng trong một phút, chưa hát.'],
      ses: ses([['Mi trưởng', 'Ba nốt không thăng: Mi, La, Si.'], ['Đô thăng thứ', 'Si thăng dẫn lên Đô thăng.'], ['Khóa Fa và móc kép', 'Đọc khóa Fa với bốn dấu thăng.'], ['Kiểm tra bốn dấu thăng', 'Một bài dài của Carulli chờ em ở cuối.']],
        ['D2-65ks4', 'D2-67', 'D2-46ks4', 'D2-58ks4', 'D2-70', 'D2-57ks4', 'D2-68', 'D2-74ks4', 'D3-9', 'D2-54ks4', 'D2-77ks4', 'D2-69']) },
    { short: 'Bốn dấu giáng', hi: 'La giáng trưởng nằm đúng chỗ của La trưởng trên khuông. Em đã đọc La trưởng rồi, giờ chỉ đổi hóa biểu.',
      aims: ['Nhớ bốn dấu giáng, chỉ Đô, Fa, Son để nguyên.', 'Nghe Mi bình kéo về Fa trong Fa thứ.', 'Đếm nhịp 9/8 theo ba phách lớn.'],
      traps: [['Rê giáng bị hát thành Rê.', 'Hát Đô, Rê giáng, Đô: chỉ nửa cung.'], ['Mi giáng và Mi bình lẫn nhau trong Fa thứ.', 'Đi lên về Fa là Mi bình, đi xuống thường là Mi giáng.'], ['Nhịp 9/8 bị đếm thành chín phách.', 'Đánh tay như 3/4, mỗi phách ba móc đơn.']],
      off: ['Mở một bài La trưởng, tưởng tượng hóa biểu bốn dấu giáng rồi đọc tên nốt.', 'Đếm chín móc đơn, chỉ vỗ tay ở số một, bốn, bảy.'],
      ses: ses([['La giáng trưởng', 'Đọc như La trưởng, thấp hơn nửa cung.'], ['Fa thứ', 'Mi bình ở câu kết, Mi giáng ở chỗ khác.'], ['Khóa Fa và câu dài', 'Giữ dấu hóa khi mắt phải nhìn khóa Fa.'], ['Kiểm tra bốn dấu giáng', 'Nhiều nốt biến âm, đi chậm mà chắc.']],
        ['D2-23b', 'D2-44bkf4', 'D2-42kf4', 'D2-72', 'D2-73', 'D2-45kf4', 'D2-43kf4', 'D2-71', 'D3-7', 'D2-88', 'D3-1', 'D2-64kf4']) },
    { short: 'Năm dấu thăng', hi: 'Năm dấu nghe nhiều, nhưng chỉ có Mi và Si là không thăng. Nhớ hai nốt đó là xong.',
      aims: ['Nhớ hai nốt không thăng: Mi và Si.', 'Đọc đúng dấu thăng kép và biết nó đi về đâu.', 'Giữ nhịp khi có đảo phách và nốt nối qua ô.'],
      traps: [['La thăng hát thành La.', 'Hát Si, La thăng, Si: âm dẫn sát âm chủ.'], ['Gặp Fa thăng kép thì đoán bừa.', 'Fa thăng kép nghe như Son và đi lên Son thăng.'], ['Nhiều dấu hóa làm hát chậm dần.', 'Đọc tên nốt theo nhịp gõ trước, chưa cần cao độ.']],
      off: ['Hát một bài Si giáng trưởng đã thuộc, bắt đầu cao hơn nửa cung: đó là Si trưởng.', 'Viết gam Son thăng thứ hòa âm, tô đậm Fa thăng kép.'],
      ses: ses([['Si trưởng', 'Nốt nằm chỗ của Si giáng trưởng, khác hóa biểu.'], ['Đổi hóa biểu, giữ nốt', 'Bài đã hát ở hai dấu giáng, nay năm dấu thăng.'], ['Son thăng thứ', 'Fa thăng kép dẫn lên Son thăng.'], ['Kiểm tra năm dấu thăng', 'Ba bài, bài cuối ở khóa Fa.']],
        ['D1-138ks5', 'D1-140ks5', 'D1-139ks5', 'D1-141ks5', 'D1-142ks5', 'D2-35ks5', 'D1-144ks5', 'D1-146ks5', 'D2-86', 'D2-85', 'D2-66ks5', 'D3-10']) },
    { short: 'Năm dấu giáng', hi: 'Rê giáng trưởng nghe mềm và sâu. Chỉ Đô và Fa là không giáng, em bám vào hai nốt đó.',
      aims: ['Nhớ hai nốt không giáng: Đô và Fa.', 'Nghe La bình kéo về Si giáng trong Si giáng thứ.', 'Đếm nhịp 6/4 theo hai phách lớn.'],
      traps: [['Son giáng bị hát thành Son.', 'Hát Fa, Son giáng, Fa: chỉ nửa cung.'], ['Đọc Rê giáng thành Đô thăng.', 'Cùng âm nhưng tên nốt phải theo hóa biểu.'], ['Nhịp 6/4 kéo lê.', 'Nghĩ hai phách lớn, mỗi phách một hơi đẩy.']],
      off: ['Lấy một bài Rê trưởng, đổi hóa biểu thành năm dấu giáng rồi đọc tên nốt.', 'Đếm sáu nốt đen, vỗ tay ở số một và số bốn.'],
      ses: ses([['Rê giáng trưởng', 'Bài Rê trưởng hát thấp xuống nửa cung.'], ['Si giáng thứ', 'La bình ở câu kết.'], ['Nhịp 6/4', 'Hai phách lớn, sáu nốt đen.'], ['Kiểm tra năm dấu giáng', 'Bài gốc của sách và hai bài dịch giọng.']],
        ['D1-131kf5', 'D2-29kf5', 'D1-130kf5', 'D1-135kf5', 'D2-33kf5', 'D1-136kf5', 'D2-34kf5', 'D2-31kf5', 'D1-132kf5', 'D2-83', 'D2-48kf5', 'D2-30kf5']) },
    { short: 'Sáu dấu thăng', hi: 'Chỉ còn Si là không thăng. Đọc như Fa trưởng, nâng mọi thứ lên nửa cung là ra Fa thăng trưởng.',
      aims: ['Đọc mọi nốt là thăng, trừ Si.', 'Hiểu Mi thăng nghe như Fa.', 'Chuyển nhanh từ một dấu giáng sang sáu dấu thăng.'],
      traps: [['Mi thăng hát thành Mi.', 'Hát Fa thăng, Mi thăng, Fa thăng: âm dẫn phải thật sát.'], ['Si bị nâng theo thói quen.', 'Si là nốt duy nhất để nguyên, khoanh nó lại.'], ['Đô thăng kép của Rê thăng thứ làm em khựng.', 'Nghe như Rê, đi lên Rê thăng.']],
      off: ['Hát gam Fa trưởng, rồi lên nửa cung hát lại bằng tên nốt có thăng.', 'Chép bốn ô nhịp Fa trưởng, đổi hóa biểu thành sáu dấu thăng, đọc lại.'],
      ses: ses([['Fa thăng trưởng', 'Đọc chậm, tên nốt trước, cao độ sau.'], ['Mi thăng và Si', 'Một nốt nghe như Fa, một nốt để nguyên.'], ['Rê thăng thứ', 'Dấu thăng kép và khóa Fa.'], ['Kiểm tra sáu dấu thăng', 'Ba bài ở ba loại nhịp.']],
        ['D1-119ks6', 'D1-120ks6', 'D1-163ks6', 'D1-121ks6', 'D2-18ks6', 'D2-16ks6', 'D1-124ks6', 'D1-125ks6', 'D1-162ks6', 'D1-128ks6', 'D2-20ks6', 'D2-15ks6']) },
    { short: 'Sáu dấu giáng', hi: 'Son giáng trưởng và Fa thăng trưởng nghe y hệt nhau. Khác nhau ở con mắt, nên mình luyện mắt.',
      aims: ['Đọc mọi nốt là giáng, trừ Fa.', 'Hiểu Đô giáng nghe như Si.', 'Đọc được móc tam và chùm ba móc kép.'],
      traps: [['Đô giáng hát thành Đô.', 'Hát Si giáng, Đô giáng, Si giáng: chỉ nửa cung.'], ['Fa bị hạ theo thói quen.', 'Fa là âm dẫn của Son giáng, để nguyên và hát sát lên.'], ['Đọc lẫn sang tên nốt của Fa thăng trưởng.', 'Nhìn hóa biểu, nói to "sáu giáng" trước khi vào.']],
      off: ['Hát gam Son trưởng, rồi xuống nửa cung hát lại bằng tên nốt có giáng.', 'Viết Son giáng trưởng và Fa thăng trưởng cạnh nhau, nối những nốt trùng âm.'],
      ses: ses([['Son giáng trưởng', 'Bài Son trưởng hát thấp xuống nửa cung.'], ['Mi giáng thứ', 'Rê bình dẫn về Mi giáng.'], ['Bài gốc sáu dấu giáng', 'Có chùm ba móc kép, hát thật chậm trước.'], ['Kiểm tra sáu dấu giáng', 'Có nốt móc tam, đọc tiết tấu trước.']],
        ['D1-109kf6', 'D1-108kf6', 'D2-59kf6', 'D1-114kf6', 'D1-113kf6', 'D2-12kf6', 'D2-82', 'D2-8kf6', 'D1-158kf6', 'D2-84', 'D2-13kf6', 'D2-61kf6']) },
    { short: 'Bảy dấu thăng', hi: 'Bảy dấu mà lại dễ nhớ nhất: nốt nào cũng thăng. Em đọc như Đô trưởng, chỉ thêm chữ "thăng".',
      aims: ['Đọc mọi nốt là thăng, không ngoại lệ.', 'Đổi được bài Đô trưởng sang Đô thăng trưởng ngay trên mắt.', 'Hiểu vì sao có dấu thăng kép và dấu bình trong giọng này.'],
      traps: [['Quên chữ "thăng" khi đọc tên nốt.', 'Đọc chậm cả tên: Đô thăng, Rê thăng, Mi thăng.'], ['Thấy dấu bình tưởng về Đô trưởng.', 'Dấu bình ở đây chỉ hạ riêng nốt đó nửa cung.'], ['Lấy giọng lại rơi về Đô trưởng.', 'Bấm Lấy giọng, hát Đô thăng, Mi thăng, Son thăng trước.']],
      off: ['Mở một bài Đô trưởng dễ, đọc lại mọi nốt với chữ "thăng".', 'Viết gam La thăng thứ hòa âm, tìm nốt thăng kép.'],
      ses: ses([['Đô thăng trưởng', 'Bài quen của Đô trưởng, hóa biểu mới.'], ['Giai điệu cổ điển', 'Dvorak, Beethoven và Bellini.'], ['La thăng thứ', 'Son thăng kép dẫn về La thăng.'], ['Kiểm tra bảy dấu thăng', 'Czerny, Haydn và Purcell.']],
        [33, 82, 88, 94, 84, 86, 99, 111, 118, 148, 140, 157].map(n => n + 'ks7')) },
    { short: 'Bảy dấu giáng', hi: 'Hóa biểu cuối cùng. Qua chặng này là em đã đi hết ba mươi giọng, không còn hóa biểu nào lạ nữa.',
      aims: ['Đọc mọi nốt là giáng, không ngoại lệ.', 'Nhận ra Đô giáng nghe như Si, Fa giáng nghe như Mi.', 'Nhìn hóa biểu nào cũng gọi được tên hai giọng.'],
      traps: [['Fa giáng hát thành Fa.', 'Hát Son giáng, Fa giáng: rộng một cung.'], ['Lẫn với Si trưởng vì nghe giống.', 'Tên nốt đi theo hóa biểu, không đi theo tai.'], ['Đọc chậm hẳn vì mọi nốt đều giáng.', 'Đọc tên nốt không cần chữ "giáng" trong lúc luyện nhịp, rồi thêm vào sau.']],
      off: ['Viết đủ 15 hóa biểu ra giấy, ghi tên hai giọng bên cạnh, không nhìn sách.', 'Nhờ người khác giơ số ngón tay và nói thăng hay giáng, em gọi tên giọng ngay.'],
      ses: ses([['Đô giáng trưởng', 'Bài Đô trưởng hát thấp xuống nửa cung.'], ['La giáng thứ', 'Son bình dẫn về La giáng.'], ['Mozart, Beethoven và Glinka', 'Giai điệu quen, tên nốt mới.'], ['Kiểm tra bảy dấu giáng', 'Kết thúc phần dấu hóa bằng một khúc Romance của Schumann.']],
        [36, 83, 146, 105, 112, 162, 85, 87, 91, 129, 142, 109].map(n => n + 'kf7')) }
  );
})(typeof window !== 'undefined' ? window : globalThis);
