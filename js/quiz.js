// 150 câu nhạc lý, mỗi chặng 10 câu. Đáp án đúng luôn viết đầu tiên, app tự đảo chỗ khi hỏi.
// [câu hỏi, [đúng, sai, sai, sai], giải thích, hình?]; hình: {a: nốt kiểu ABC, m: nhịp, s: hóa biểu, k: khóa, r: khuông một dòng}
(function (G) {
  G.QUIZ = {
    1: [
      ['Một nốt trắng bằng mấy nốt đen?', ['2 nốt đen', '1 nốt đen', '3 nốt đen', '4 nốt đen'], 'Nốt đen một phách thì nốt trắng ngân hai phách.'],
      ['Số chỉ nhịp 2/4 cho biết điều gì?', ['Mỗi ô nhịp 2 phách, mỗi phách một nốt đen', 'Mỗi ô nhịp 4 phách, mỗi phách một nốt trắng', 'Mỗi ô nhịp 2 phách, mỗi phách một móc đơn', 'Mỗi ô nhịp 2 nốt tròn'], 'Số trên là số phách trong ô nhịp, số dưới cho biết hình nốt dùng làm một phách: 4 là nốt đen.'],
      ['Trong nhịp 2/4, phách nào mạnh?', ['Phách 1', 'Phách 2', 'Cả hai phách như nhau', 'Tùy bài'], 'Phách đứng ngay sau vạch nhịp là phách mạnh.'],
      ['Hóa biểu của giọng Đô trưởng có gì?', ['Không có dấu hóa nào', 'Một dấu thăng', 'Một dấu giáng', 'Hai dấu thăng'], 'Đô trưởng chỉ dùng các phím trắng của đàn piano.'],
      ['Hợp âm chủ của Đô trưởng gồm những âm nào?', ['Đô, Mi, Son', 'Đô, Fa, La', 'Rê, Fa, La', 'Son, Si, Rê'], 'Lấy bậc I, III, V của gam: Đô, Mi, Son.'],
      ['Trong gam Đô trưởng, nửa cung nằm ở đâu?', ['Mi – Fa và Si – Đô', 'Rê – Mi và La – Si', 'Đô – Rê và Fa – Son', 'Mi – Fa và La – Si'], 'Giữa Mi và Fa, giữa Si và Đô không có phím đen.'],
      ['Nốt trên khuông tên gì?', ['Son', 'La', 'Fa', 'Mi'], 'Khóa Son ôm dòng hai, nốt nằm trên dòng hai là Son.', { a: 'G8', m: '4/4' }],
      ['Nốt trên khuông tên gì?', ['Đô', 'Rê', 'Si', 'Mi'], 'Nốt có một dòng kẻ phụ ngay dưới khuông khóa Son là Đô.', { a: 'C8', m: '4/4' }],
      ['Khóa Son đặt ở dòng kẻ thứ mấy, đếm từ dưới lên?', ['Dòng 2', 'Dòng 1', 'Dòng 3', 'Dòng 4'], 'Vòng xoắn của khóa Son bắt đầu ở dòng hai, đó là chỗ của nốt Son.'],
      ['Ô nhịp này thuộc loại nhịp nào?', ['2/4', '3/4', '4/4', '3/8'], 'Hai nốt đen là hai phách đen, nên là nhịp 2/4.', { a: 'C2C2', m: '2/4', r: 1, h: 1 }]
    ],
    2: [
      ['Hai nốt móc đơn bằng một nốt gì?', ['Nốt đen', 'Nốt trắng', 'Nốt tròn', 'Nốt móc kép'], 'Mỗi móc đơn bằng nửa nốt đen.'],
      ['Dấu lặng đen nghỉ bao lâu?', ['Bằng một nốt đen', 'Bằng một nốt trắng', 'Bằng một móc đơn', 'Nghỉ tùy ý'], 'Mỗi hình nốt có một dấu lặng dài đúng bằng nó.'],
      ['Nhóm nào đủ một ô nhịp 2/4?', ['Một đen, hai móc đơn', 'Một trắng, một đen', 'Ba nốt đen', 'Hai móc đơn'], 'Đen là một phách, hai móc đơn là một phách, cộng lại đủ hai.'],
      ['Gặp dấu lặng, em phải làm gì?', ['Im tiếng nhưng vẫn đếm phách', 'Dừng đếm, chờ nốt sau', 'Ngân nốt trước cho hết', 'Hát nhỏ lại'], 'Dấu lặng có độ dài chính xác, phách vẫn chạy đều.'],
      ['Nốt móc đơn đứng một mình viết thế nào?', ['Đầu đặc, có đuôi và một móc', 'Đầu rỗng, có đuôi', 'Đầu đặc, có đuôi, không móc', 'Đầu đặc, có đuôi và hai móc'], 'Thêm mỗi cái móc thì trường độ giảm một nửa: một móc là móc đơn, hai móc là móc kép.'],
      ['Dòng kẻ phụ dùng để làm gì?', ['Ghi nốt cao hoặc thấp hơn khuông nhạc', 'Đánh dấu chỗ lấy hơi', 'Ngăn các ô nhịp', 'Nối hai khuông nhạc'], 'Khuông chỉ có năm dòng, nốt vượt ra ngoài thì thêm dòng kẻ phụ ngắn.'],
      ['Từ Đô lên Son là quãng mấy?', ['Quãng 5 đúng', 'Quãng 4 đúng', 'Quãng 5 giảm', 'Quãng 6 trưởng'], 'Đếm cả hai đầu: Đô, Rê, Mi, Fa, Son là năm bậc, rộng ba cung rưỡi.'],
      ['Đếm "một và hai và" ứng với hình nào trong nhịp 2/4?', ['Bốn móc đơn', 'Hai nốt đen', 'Một nốt trắng', 'Bốn móc kép'], 'Mỗi chữ là nửa phách, bằng một móc đơn.'],
      ['Bậc V của Đô trưởng là âm nào?', ['Son', 'Fa', 'La', 'Mi'], 'Đếm từ Đô: Đô I, Rê II, Mi III, Fa IV, Son V.'],
      ['Ô nhịp này còn thiếu gì để đủ nhịp 2/4?', ['Một nốt đen', 'Một nốt trắng', 'Một móc đơn', 'Không thiếu gì'], 'Hai móc đơn mới là một phách, còn thiếu một phách.', { a: 'CCx2', m: '2/4', r: 1 }]
    ],
    3: [
      ['Dấu chấm đặt sau nốt có tác dụng gì?', ['Thêm một nửa trường độ của nốt đó', 'Tăng gấp đôi trường độ', 'Giảm một nửa trường độ', 'Hát nảy nốt đó'], 'Nốt đen là một phách, thêm nửa phách thành một phách rưỡi.'],
      ['Nốt đen chấm dôi bằng mấy móc đơn?', ['3', '2', '4', '1'], 'Nốt đen bằng hai móc đơn, dấu chấm thêm một móc đơn nữa.'],
      ['Nhịp 2/4, sau nốt đen chấm dôi cần thêm gì cho đủ ô?', ['Một móc đơn', 'Một nốt đen', 'Hai móc đơn', 'Một móc kép'], 'Đã dùng một phách rưỡi, còn nửa phách.'],
      ['Dấu nối (đường cong giữa hai nốt cùng cao độ) nghĩa là gì?', ['Hát một lần, ngân bằng tổng hai nốt', 'Hát hai lần thật nhanh', 'Nghỉ ở nốt thứ hai', 'Hát nốt sau to hơn'], 'Dấu nối cộng trường độ, nốt sau không hát lại.'],
      ['Dấu luyến khác dấu nối ở điểm nào?', ['Dấu luyến nối các nốt khác cao độ, hát liền hơi', 'Dấu luyến chỉ dùng cho dấu lặng', 'Dấu luyến làm nốt ngắn lại', 'Hai dấu là một'], 'Cùng là đường cong, nhìn cao độ hai đầu là biết: giống nhau thì nối, khác nhau thì luyến.'],
      ['Nốt đen nối với móc đơn ngân bao lâu?', ['Một phách rưỡi', 'Hai phách', 'Nửa phách', 'Một phách'], 'Bằng đúng nốt đen chấm dôi, chỉ khác cách viết.'],
      ['Nốt trắng chấm dôi ngân mấy phách đen?', ['3 phách', '2 phách rưỡi', '4 phách', '2 phách'], 'Trắng là hai phách, thêm một nửa là một phách.'],
      ['Từ Mi lên Fa là quãng gì?', ['2 thứ', '2 trưởng', '3 thứ', '1 đúng'], 'Mi và Fa liền bậc và chỉ cách nhau nửa cung.'],
      ['Quãng trên khuông là quãng gì?', ['3 trưởng', '3 thứ', '4 đúng', '2 trưởng'], 'Đô lên Mi có ba bậc và rộng hai cung.', { a: 'C4E4', m: '4/4' }],
      ['Máy đếm hai tiếng cho ô nhịp này. Em gõ mấy cái?', ['Hai cái', 'Một cái', 'Ba cái', 'Bốn cái'], 'Đen chấm dôi gõ một cái, móc đơn gõ một cái. Nốt dài chỉ gõ lúc vào.', { a: 'C3C', m: '2/4', r: 1 }]
    ],
    4: [
      ['Trong nhịp 3/4, phách nào mạnh?', ['Phách 1', 'Phách 2', 'Phách 3', 'Phách 1 và 3'], 'Nhịp ba có một phách mạnh rồi hai phách nhẹ.'],
      ['Nốt nào ngân trọn một ô nhịp 3/4?', ['Trắng chấm dôi', 'Nốt tròn', 'Nốt trắng', 'Đen chấm dôi'], 'Ba phách đen bằng một nốt trắng thêm một nốt đen.'],
      ['Nhịp lấy đà là gì?', ['Ô nhịp đầu bài không đủ phách', 'Ô nhịp nhanh hơn các ô khác', 'Ô nhịp chỉ có dấu lặng', 'Hai ô nhịp đầu bài'], 'Bài vào từ phách nhẹ, phách mạnh đầu tiên nằm sau vạch nhịp thứ nhất.'],
      ['Bài 3/4 lấy đà một phách, ô cuối thường có mấy phách?', ['2 phách', '3 phách', '1 phách', '4 phách'], 'Ô lấy đà và ô cuối cộng lại đủ một ô nhịp: 1 + 2 = 3.'],
      ['Điệu nào thường viết ở nhịp 3/4?', ['Valse', 'Hành khúc', 'Polka', 'Tango'], 'Valse xoay theo vòng ba phách. Hành khúc thường ở nhịp chẵn cho hai chân.'],
      ['Nhóm nào đủ một ô nhịp 3/4?', ['Đen chấm dôi, móc đơn, đen', 'Trắng, trắng', 'Đen, đen', 'Trắng, móc đơn'], '1 rưỡi + nửa + 1 = 3 phách.'],
      ['Từ Đô đi lên quãng 4 đúng là âm nào?', ['Fa', 'Mi', 'Son', 'Fa thăng'], 'Đô, Rê, Mi, Fa: bốn bậc, rộng hai cung rưỡi.'],
      ['Bậc IV của giọng gọi là gì?', ['Âm hạ át', 'Âm át', 'Âm dẫn', 'Âm chủ'], 'Bậc I là âm chủ, bậc IV là hạ át, bậc V là át, bậc VII là âm dẫn.'],
      ['Hợp âm bậc V của Đô trưởng gồm những âm nào?', ['Son, Si, Rê', 'Fa, La, Đô', 'Son, Đô, Mi', 'La, Đô, Mi'], 'Chồng quãng ba từ bậc V: Son, Si, Rê.'],
      ['Đánh nhịp 3/4, tay phải đi theo hình nào?', ['Xuống, sang ngoài, lên', 'Xuống, lên', 'Xuống, vào trong, ra ngoài, lên', 'Lên, xuống, lên'], 'Phách mạnh luôn đánh xuống, phách cuối đưa tay lên để chuẩn bị ô sau.']
    ],
    5: [
      ['Hóa biểu của Son trưởng có gì?', ['Một dấu thăng ở Fa', 'Một dấu giáng ở Si', 'Một dấu thăng ở Đô', 'Hai dấu thăng'], 'Dấu thăng đầu tiên trong hóa biểu luôn là Fa thăng.'],
      ['Âm dẫn của Son trưởng là âm nào?', ['Fa thăng', 'Fa', 'La', 'Rê'], 'Âm dẫn là bậc VII, cách âm chủ nửa cung ở phía dưới.'],
      ['Hợp âm chủ của Son trưởng gồm những âm nào?', ['Son, Si, Rê', 'Son, Đô, Mi', 'Rê, Fa thăng, La', 'Đô, Mi, Son'], 'Bậc I, III, V của Son trưởng.'],
      ['Dấu thăng có tác dụng gì?', ['Nâng nốt lên nửa cung', 'Nâng nốt lên một cung', 'Hạ nốt xuống nửa cung', 'Trả nốt về tự nhiên'], 'Thăng lên nửa cung, giáng xuống nửa cung, bình thì hủy cả hai.'],
      ['Vì sao Son trưởng cần Fa thăng?', ['Để bậc VII cách bậc I nửa cung', 'Để bài hát cao hơn', 'Để dễ đọc hơn', 'Để có hợp âm chủ'], 'Nếu giữ Fa tự nhiên, khoảng Fa – Son là một cung, không còn âm dẫn.'],
      ['Dấu thăng ở hóa biểu có hiệu lực thế nào?', ['Cho mọi nốt cùng tên trong cả bài', 'Chỉ cho ô nhịp đầu', 'Chỉ cho nốt ở đúng dòng đó', 'Chỉ cho nốt đầu tiên'], 'Fa ở quãng tám nào cũng thăng, đến khi có dấu bình hoặc hóa biểu mới.'],
      ['Công thức của gam trưởng là gì?', ['1 – 1 – ½ – 1 – 1 – 1 – ½', '1 – ½ – 1 – 1 – ½ – 1 – 1', '1 – 1 – 1 – ½ – 1 – 1 – ½', '½ – 1 – 1 – 1 – ½ – 1 – 1'], 'Nửa cung nằm giữa bậc III – IV và bậc VII – I.'],
      ['Bậc V của Son trưởng là âm nào?', ['Rê', 'Đô', 'Mi', 'Si'], 'Son I, La II, Si III, Đô IV, Rê V.'],
      ['Dấu hóa bất thường có hiệu lực đến đâu?', ['Hết ô nhịp đó', 'Hết bài', 'Hết khuông nhạc', 'Chỉ một nốt'], 'Sang vạch nhịp mới, dấu hóa bất thường hết hiệu lực.'],
      ['Hóa biểu này là giọng trưởng nào?', ['Son trưởng', 'Đô trưởng', 'Fa trưởng', 'Rê trưởng'], 'Dấu thăng cuối là Fa thăng, lên nửa cung là Son.', { a: 'z8', m: '4/4', s: 1 }]
    ],
    6: [
      ['Độ mạnh nhẹ của bốn phách trong nhịp 4/4?', ['Mạnh, nhẹ, mạnh vừa, nhẹ', 'Mạnh, nhẹ, nhẹ, nhẹ', 'Mạnh, mạnh, nhẹ, nhẹ', 'Nhẹ, mạnh, nhẹ, mạnh'], 'Nhịp 4/4 như hai ô 2/4 ghép lại, nên phách ba mạnh vừa.'],
      ['Chữ C sau khóa nhạc nghĩa là gì?', ['Nhịp 4/4', 'Giọng Đô trưởng', 'Hát chậm', 'Nhịp 2/2'], 'Chữ C ở vị trí số chỉ nhịp là nhịp 4/4. Có thêm gạch dọc mới là 2/2.'],
      ['Nốt tròn ngân mấy phách trong nhịp 4/4?', ['4 phách', '2 phách', '3 phách', '1 phách'], 'Nốt tròn bằng bốn nốt đen, trọn một ô nhịp.'],
      ['Andante là tốc độ thế nào?', ['Thong thả, khoan thai', 'Rất nhanh', 'Hơi nhanh', 'Rất chậm'], 'Andante gần với tốc độ đi bộ.'],
      ['Allegro là tốc độ thế nào?', ['Nhanh', 'Vừa phải', 'Chậm', 'Chậm dần'], 'Allegro nhanh, vui. Allegretto chậm hơn Allegro một chút.'],
      ['Moderato là tốc độ thế nào?', ['Vừa phải', 'Nhanh', 'Chậm rãi', 'Nhanh dần'], 'Moderato nằm giữa Andante và Allegro.'],
      ['Dấu lặng trắng nghỉ mấy phách trong nhịp 4/4?', ['2 phách', '1 phách', '4 phách', 'Nửa phách'], 'Lặng trắng dài bằng nốt trắng.'],
      ['Nhóm nào thừa phách trong nhịp 4/4?', ['Trắng, trắng, móc đơn', 'Trắng, đen, đen', 'Đen chấm dôi, móc đơn, trắng', 'Bốn nốt đen'], 'Hai nốt trắng đã đủ bốn phách, thêm móc đơn là thừa nửa phách.'],
      ['Bài hát thường kết ở bậc nào để nghe trọn vẹn?', ['Bậc I', 'Bậc II', 'Bậc IV', 'Bậc VII'], 'Âm chủ là chỗ ổn định nhất của giọng.'],
      ['Dấu nhắc lại (vạch kép có hai chấm) nghĩa là gì?', ['Hát lại đoạn giữa hai dấu', 'Hát chậm lại', 'Kết bài', 'Nghỉ một ô nhịp'], 'Nếu không có dấu mở đầu thì quay về đầu bài.']
    ],
    7: [
      ['La thứ song song với giọng nào?', ['Đô trưởng', 'La trưởng', 'Son trưởng', 'Fa trưởng'], 'Hai giọng song song có cùng hóa biểu, ở đây là không dấu.'],
      ['Hợp âm chủ của La thứ gồm những âm nào?', ['La, Đô, Mi', 'La, Đô thăng, Mi', 'La, Rê, Fa', 'Mi, Son, Si'], 'Bậc I, III, V của La thứ.'],
      ['Từ La lên Đô là quãng gì?', ['3 thứ', '3 trưởng', '2 trưởng', '4 đúng'], 'Ba bậc, rộng một cung rưỡi. Đây là dấu hiệu của giọng thứ.'],
      ['Hai giọng song song giống nhau ở điểm nào?', ['Cùng hóa biểu', 'Cùng âm chủ', 'Cùng tên', 'Cùng hợp âm chủ'], 'Cùng hóa biểu, khác âm chủ. Cùng âm chủ như La trưởng, La thứ thì gọi là cùng tên.'],
      ['Âm chủ giọng thứ song song là bậc mấy của giọng trưởng?', ['Bậc VI', 'Bậc III', 'Bậc V', 'Bậc II'], 'Bậc VI của Đô trưởng là La, nên có La thứ.'],
      ['Công thức của gam thứ tự nhiên là gì?', ['1 – ½ – 1 – 1 – ½ – 1 – 1', '1 – 1 – ½ – 1 – 1 – 1 – ½', '1 – ½ – 1 – 1 – ½ – 1½ – ½', '½ – 1 – 1 – 1 – ½ – 1 – 1'], 'Nửa cung nằm giữa bậc II – III và bậc V – VI.'],
      ['Bậc VII của La thứ tự nhiên là âm nào?', ['Son', 'Son thăng', 'Fa', 'Si'], 'Dạng tự nhiên giữ nguyên các âm của Đô trưởng.'],
      ['Trong La thứ tự nhiên, nửa cung nằm ở đâu?', ['Si – Đô và Mi – Fa', 'La – Si và Rê – Mi', 'Đô – Rê và Fa – Son', 'Son – La và Đô – Rê'], 'Vẫn là hai chỗ nửa cung tự nhiên, chỉ khác vị trí bậc.'],
      ['Cách nhanh nhất để phân biệt giọng trưởng với giọng thứ bằng tai?', ['Nghe quãng 3 từ bậc I lên bậc III', 'Nghe nốt cao nhất', 'Nghe tốc độ bài', 'Đếm số ô nhịp'], 'Ba trưởng nghe sáng, ba thứ nghe trầm hơn.'],
      ['Quãng trên khuông là quãng gì?', ['3 thứ', '3 trưởng', '4 đúng', '2 trưởng'], 'La lên Đô rộng một cung rưỡi.', { a: 'A4c4', m: '4/4' }]
    ],
    8: [
      ['La thứ hòa âm khác dạng tự nhiên ở nốt nào?', ['Son thành Son thăng', 'Fa thành Fa thăng', 'Đô thành Đô thăng', 'Si thành Si giáng'], 'Dạng hòa âm nâng bậc VII nửa cung.'],
      ['Từ Fa lên Son thăng là quãng gì?', ['2 tăng', '3 thứ', '2 trưởng', '3 giảm'], 'Vẫn là hai bậc liền nhau nhưng rộng một cung rưỡi, nên gọi là 2 tăng.'],
      ['Vì sao dạng hòa âm nâng bậc VII?', ['Để có âm dẫn cách âm chủ nửa cung', 'Để dễ hát hơn', 'Để thành giọng trưởng', 'Để bỏ nửa cung'], 'Son thăng kéo về La mạnh hơn Son nhiều.'],
      ['Hợp âm bậc V của La thứ hòa âm gồm những âm nào?', ['Mi, Son thăng, Si', 'Mi, Son, Si', 'Rê, Fa, La', 'Si, Rê, Fa'], 'Có âm dẫn Son thăng nên hợp âm át nghe rõ.'],
      ['Hợp âm Mi, Son thăng, Si thuộc loại nào?', ['Ba trưởng', 'Ba thứ', 'Ba giảm', 'Ba tăng'], 'Mi – Son thăng là 3 trưởng, Son thăng – Si là 3 thứ.'],
      ['Son thăng của La thứ hòa âm viết ở đâu?', ['Ngay trước nốt, vì là dấu hóa bất thường', 'Ở hóa biểu đầu khuông', 'Ở cuối bài', 'Không cần viết'], 'Hóa biểu của La thứ vẫn để trống như Đô trưởng.'],
      ['Quãng 2 tăng rộng bao nhiêu?', ['1½ cung', '1 cung', '2 cung', '½ cung'], '2 trưởng là một cung, tăng thêm nửa cung.'],
      ['Từ Son thăng lên La là quãng gì?', ['2 thứ', '2 trưởng', '1 tăng', '3 giảm'], 'Hai bậc liền nhau, cách nửa cung.'],
      ['Khi hát Son thăng về La, lỗi nào hay gặp nhất?', ['Son thăng hát thấp', 'Son thăng hát cao', 'La hát quá ngắn', 'Bỏ mất La'], 'Âm dẫn phải thật sát âm chủ, thiếu một chút là nghe tụt.'],
      ['Hợp âm Si, Rê, Fa thuộc loại nào?', ['Ba giảm', 'Ba thứ', 'Ba trưởng', 'Ba tăng'], 'Hai quãng 3 thứ chồng lên nhau, khoảng Si – Fa là 5 giảm.']
    ],
    9: [
      ['La thứ giai điệu khi đi lên nâng những bậc nào?', ['Bậc VI và VII', 'Chỉ bậc VII', 'Bậc III và VI', 'Bậc II và VII'], 'Fa thành Fa thăng, Son thành Son thăng.'],
      ['Khi đi xuống, La thứ giai điệu thế nào?', ['Trở về dạng tự nhiên', 'Giữ nguyên như khi đi lên', 'Chỉ giữ Son thăng', 'Chuyển sang La trưởng'], 'Đi xuống hát La, Son, Fa, Mi không có dấu thăng.'],
      ['Bốn âm cuối khi đi lên của La thứ giai điệu là gì?', ['Mi, Fa thăng, Son thăng, La', 'Mi, Fa, Son, La', 'Mi, Fa, Son thăng, La', 'Mi, Fa thăng, Son, La'], 'Giống bốn âm cuối của La trưởng.'],
      ['Vì sao nâng thêm bậc VI?', ['Để tránh quãng 2 tăng giữa bậc VI và VII', 'Để hát to hơn', 'Để đổi hóa biểu', 'Để kết ở bậc V'], 'Fa thăng – Son thăng là một cung, dễ hát hơn Fa – Son thăng.'],
      ['Từ La lên Fa thăng là quãng gì?', ['6 trưởng', '6 thứ', '5 tăng', '7 thứ'], 'Sáu bậc, rộng bốn cung rưỡi.'],
      ['Từ La lên Fa tự nhiên là quãng gì?', ['6 thứ', '6 trưởng', '5 đúng', '6 giảm'], 'Sáu bậc, rộng bốn cung.'],
      ['Dấu bình có tác dụng gì?', ['Hủy dấu thăng hoặc giáng của nốt đó', 'Nâng nốt lên nửa cung', 'Hạ nốt xuống nửa cung', 'Kéo dài nốt'], 'Nốt trở về cao độ tự nhiên cho đến hết ô nhịp.'],
      ['Đảo của quãng 3 trưởng là quãng gì?', ['6 thứ', '6 trưởng', '5 đúng', '4 đúng'], 'Hai quãng đảo cộng lại bằng 9, trưởng đổi thành thứ.'],
      ['Đảo của quãng 4 đúng là quãng gì?', ['5 đúng', '5 giảm', '4 đúng', '6 thứ'], '4 + 5 = 9, quãng đúng đảo vẫn là đúng.'],
      ['Năm âm đầu của ba dạng La thứ thế nào?', ['Giống hệt nhau', 'Khác ở Đô', 'Khác ở Rê', 'Khác ở Mi'], 'La, Si, Đô, Rê, Mi không đổi. Chỉ bậc VI và VII thay đổi.']
    ],
    10: [
      ['Một nốt đen bằng mấy móc kép?', ['4', '2', '3', '8'], 'Đen bằng hai móc đơn, mỗi móc đơn bằng hai móc kép.'],
      ['Hình này gọi là gì?', ['Kép sau', 'Kép trước', 'Móc giật', 'Chùm ba'], 'Một móc đơn rồi hai móc kép: hai nốt kép đứng sau.', { a: 'CC/C/', m: '2/4', r: 1, p: 1 }],
      ['Nhịp 3/8 nghĩa là gì?', ['Mỗi ô 3 phách, mỗi phách một móc đơn', 'Mỗi ô 3 phách, mỗi phách một nốt đen', 'Mỗi ô 8 phách', 'Mỗi ô 3 nốt móc kép'], 'Số 8 ở dưới là hình móc đơn.'],
      ['Móc đơn chấm dôi bằng mấy móc kép?', ['3', '2', '4', '1'], 'Móc đơn là hai móc kép, dấu chấm thêm một.'],
      ['Sau móc đơn chấm dôi cần gì để đủ một phách đen?', ['Một móc kép', 'Một móc đơn', 'Hai móc kép', 'Một nốt đen'], '3 + 1 = 4 móc kép.'],
      ['Nốt nào ngân trọn một ô nhịp 3/8?', ['Đen chấm dôi', 'Nốt đen', 'Nốt trắng', 'Trắng chấm dôi'], 'Ba móc đơn bằng một nốt đen chấm dôi.'],
      ['Hình này dài một phách. Em gõ mấy cái?', ['Ba cái', 'Hai cái', 'Một cái', 'Bốn cái'], 'Hai móc kép rồi một móc đơn: ba cái trong một tiếng máy đếm, hai cái đầu nhanh.', { a: 'C/C/C', m: '2/4', r: 1, p: 1 }],
      ['Nhóm nào đủ một phách đen?', ['Móc đơn chấm dôi, móc kép', 'Móc đơn, móc kép', 'Ba móc kép', 'Hai móc đơn, một móc kép'], 'Đổi hết ra móc kép rồi cộng: phải được 4.'],
      ['Adagio là tốc độ thế nào?', ['Chậm', 'Nhanh', 'Vừa phải', 'Hơi nhanh'], 'Adagio chậm hơn Andante.'],
      ['Nhịp 3/8 có mấy phách mạnh trong một ô?', ['1, ở móc đơn đầu', '2', '3', 'Không có'], 'Giống nhịp 3/4: mạnh, nhẹ, nhẹ.']
    ],
    11: [
      ['Chùm ba móc đơn bằng một nốt gì?', ['Nốt đen', 'Đen chấm dôi', 'Nốt trắng', 'Móc đơn'], 'Ba nốt hát trong thời gian của hai móc đơn, tức một phách đen.'],
      ['Đảo phách là gì?', ['Âm vào ở phần nhẹ rồi ngân sang phần mạnh', 'Hát nhanh gấp đôi', 'Đổi chỗ hai ô nhịp', 'Nghỉ ở phách cuối'], 'Chỗ nhấn dời sang phách nhẹ hoặc phần nhẹ của phách.'],
      ['Giọng thứ song song của Son trưởng là giọng nào?', ['Mi thứ', 'La thứ', 'Son thứ', 'Si thứ'], 'Bậc VI của Son trưởng là Mi.'],
      ['Hợp âm chủ của Mi thứ gồm những âm nào?', ['Mi, Son, Si', 'Mi, Son thăng, Si', 'Mi, La, Đô', 'Son, Si, Rê'], 'Bậc I, III, V của Mi thứ.'],
      ['Mi thứ hòa âm nâng nốt nào?', ['Rê thành Rê thăng', 'Đô thành Đô thăng', 'Son thành Son thăng', 'La thành La thăng'], 'Bậc VII của Mi thứ là Rê.'],
      ['Hình này nhấn vào nốt nào?', ['Nốt đen ở giữa', 'Móc đơn đầu', 'Móc đơn cuối', 'Cả ba nốt đều nhau'], 'Nốt đen vào giữa phách một và ngân qua đầu phách hai: đảo phách.', { a: 'CC2C', m: '2/4', r: 1 }],
      ['Chùm ba khác "kép trước" ở điểm nào?', ['Ba nốt chùm ba dài bằng nhau', 'Chùm ba có bốn nốt', 'Chùm ba dài hơn một phách', 'Chỉ khác cách viết'], 'Kép trước là ngắn, ngắn, dài. Chùm ba đều cả ba.'],
      ['Hợp âm bậc V của Mi thứ hòa âm gồm những âm nào?', ['Si, Rê thăng, Fa thăng', 'Si, Rê, Fa thăng', 'La, Đô, Mi', 'Si, Rê, Fa'], 'Có Fa thăng ở hóa biểu và Rê thăng bất thường.'],
      ['Nghịch phách khác đảo phách ở điểm nào?', ['Phần mạnh là dấu lặng', 'Phần mạnh hát to hơn', 'Chỉ có ở nhịp 3/4', 'Không khác gì'], 'Đảo phách ngân qua phần mạnh, nghịch phách thì im ở phần mạnh.'],
      ['Từ Mi lên Rê thăng là quãng gì?', ['7 trưởng', '7 thứ', '6 trưởng', '8 giảm'], 'Bảy bậc, kém quãng 8 đúng nửa cung.']
    ],
    12: [
      ['Hóa biểu của Fa trưởng có gì?', ['Một dấu giáng ở Si', 'Một dấu thăng ở Fa', 'Một dấu giáng ở Mi', 'Hai dấu giáng'], 'Dấu giáng đầu tiên trong hóa biểu luôn là Si giáng.'],
      ['Âm dẫn của Fa trưởng là âm nào?', ['Mi', 'Si giáng', 'Đô', 'Mi giáng'], 'Mi cách Fa nửa cung.'],
      ['Hợp âm chủ của Fa trưởng gồm những âm nào?', ['Fa, La, Đô', 'Fa, Si giáng, Rê', 'Đô, Mi, Son', 'La, Đô, Mi'], 'Bậc I, III, V của Fa trưởng.'],
      ['Dấu giáng có tác dụng gì?', ['Hạ nốt xuống nửa cung', 'Hạ nốt xuống một cung', 'Nâng nốt lên nửa cung', 'Làm nốt ngắn lại'], 'Si giáng nằm giữa La và Si.'],
      ['Trong gam Fa trưởng, nửa cung nằm ở đâu?', ['La – Si giáng và Mi – Fa', 'Si – Đô và Mi – Fa', 'Son – La và Rê – Mi', 'Đô – Rê và La – Si giáng'], 'Đúng vị trí bậc III – IV và VII – I.'],
      ['Bậc IV của Fa trưởng là âm nào?', ['Si giáng', 'Si', 'Đô', 'La'], 'Fa I, Son II, La III, Si giáng IV.'],
      ['Từ Fa lên Si bình là quãng gì?', ['4 tăng', '4 đúng', '5 giảm', '5 đúng'], 'Rộng ba cung nên còn gọi là tam cung, rất khó hát.'],
      ['Từ Fa lên Si giáng là quãng gì?', ['4 đúng', '4 tăng', '3 trưởng', '5 giảm'], 'Rộng hai cung rưỡi.'],
      ['Hợp âm bậc IV của Fa trưởng gồm những âm nào?', ['Si giáng, Rê, Fa', 'Si, Rê, Fa', 'Đô, Mi, Son', 'Rê, Fa, La'], 'Chồng quãng ba từ bậc IV.'],
      ['Hai móc kép trong ô này rơi vào đâu?', ['Nửa sau phách hai', 'Nửa đầu phách hai', 'Nửa sau phách một', 'Đầu phách một'], 'Đen chấm dôi chiếm một phách rưỡi, còn lại nửa sau phách hai.', { a: 'C3C/C/', m: '2/4', r: 1 }]
    ],
    13: [
      ['Nhịp 6/8 có mấy phách lớn?', ['2, mỗi phách một đen chấm dôi', '6, mỗi phách một nốt đen', '3, mỗi phách một nốt đen', '4, mỗi phách một móc đơn'], 'Sáu móc đơn chia thành hai nhóm ba.'],
      ['Trong nhịp 6/8, móc đơn nào được nhấn?', ['Thứ 1 mạnh, thứ 4 mạnh vừa', 'Thứ 1, 3 và 5', 'Thứ 2 và 5', 'Cả sáu như nhau'], 'Đó là đầu của hai phách lớn.'],
      ['Rê thứ song song với giọng nào?', ['Fa trưởng', 'Rê trưởng', 'Si giáng trưởng', 'Đô trưởng'], 'Cùng hóa biểu một dấu giáng.'],
      ['Rê thứ hòa âm nâng nốt nào?', ['Đô thành Đô thăng', 'Si giáng thành Si bình', 'Fa thành Fa thăng', 'Son thành Son thăng'], 'Bậc VII của Rê thứ là Đô.'],
      ['Nốt biến âm là gì?', ['Nốt không thuộc gam, do dấu hóa bất thường tạo ra', 'Nốt cao nhất của bài', 'Nốt cuối câu', 'Nốt ngân dài nhất'], 'Biến âm thường kéo về nốt liền kề, nên nghe là đoán được hướng đi.'],
      ['Trong Fa trưởng có câu Si bình lên Đô. Si bình đóng vai gì?', ['Âm dẫn tạm của Đô', 'Âm chủ mới', 'Bậc IV của Fa', 'Nốt viết sai'], 'Si bình cách Đô nửa cung, giống âm dẫn của Đô trưởng.'],
      ['Sáu móc đơn trong 3/4 và 6/8 chia nhóm khác nhau thế nào?', ['3/4 nhóm đôi, 6/8 nhóm ba', '3/4 nhóm ba, 6/8 nhóm đôi', 'Giống nhau', 'Cả hai không chia nhóm'], '3/4 có ba phách chia đôi, 6/8 có hai phách chia ba.'],
      ['Nốt nào ngân trọn một ô nhịp 6/8?', ['Trắng chấm dôi', 'Nốt tròn', 'Nốt trắng', 'Đen chấm dôi'], 'Sáu móc đơn bằng ba nốt đen, bằng một trắng chấm dôi.'],
      ['Hợp âm chủ của Rê thứ gồm những âm nào?', ['Rê, Fa, La', 'Rê, Fa thăng, La', 'Rê, Son, Si giáng', 'Fa, La, Đô'], 'Bậc I, III, V của Rê thứ.'],
      ['Từ Si giáng lên Đô thăng là quãng gì?', ['2 tăng', '3 thứ', '2 trưởng', '3 giảm'], 'Đây là quãng đặc trưng của Rê thứ hòa âm, rộng một cung rưỡi.']
    ],
    14: [
      ['Hóa biểu của Rê trưởng có những dấu nào?', ['Fa thăng, Đô thăng', 'Fa thăng, Son thăng', 'Đô thăng, Son thăng', 'Si giáng, Mi giáng'], 'Thêm Đô thăng sau Fa thăng.'],
      ['Thứ tự các dấu thăng trong hóa biểu là gì?', ['Fa, Đô, Son, Rê, La, Mi, Si', 'Si, Mi, La, Rê, Son, Đô, Fa', 'Đô, Son, Rê, La, Mi, Si, Fa', 'Fa, Son, La, Si, Đô, Rê, Mi'], 'Mỗi dấu cách dấu trước một quãng 5 đúng đi lên.'],
      ['Giọng thứ song song của Rê trưởng là giọng nào?', ['Si thứ', 'Mi thứ', 'Fa thăng thứ', 'La thứ'], 'Bậc VI của Rê trưởng là Si.'],
      ['Hợp âm chủ của Rê trưởng gồm những âm nào?', ['Rê, Fa thăng, La', 'Rê, Fa, La', 'Rê, Son, Si', 'La, Đô thăng, Mi'], 'Fa thăng tạo quãng 3 trưởng với Rê.'],
      ['Si thứ hòa âm nâng nốt nào?', ['La thành La thăng', 'Son thành Son thăng', 'Rê thành Rê thăng', 'Mi thành Mi thăng'], 'Bậc VII của Si thứ là La.'],
      ['Hóa biểu có dấu thăng, tìm giọng trưởng thế nào?', ['Dấu thăng cuối lên nửa cung là âm chủ', 'Dấu thăng đầu là âm chủ', 'Dấu thăng áp cuối là âm chủ', 'Đếm số dấu rồi tính từ Đô'], 'Dấu thăng cuối luôn là âm dẫn của giọng trưởng.'],
      ['Âm dẫn của Rê trưởng là âm nào?', ['Đô thăng', 'Đô', 'Fa thăng', 'La'], 'Cách Rê nửa cung ở phía dưới.'],
      ['Hợp âm bậc V của Si thứ hòa âm gồm những âm nào?', ['Fa thăng, La thăng, Đô thăng', 'Fa thăng, La, Đô thăng', 'Mi, Son, Si', 'La, Đô thăng, Mi'], 'La thăng là âm dẫn của Si thứ.'],
      ['Ô nhịp này có hiện tượng gì?', ['Nghịch phách', 'Đảo phách', 'Chùm ba', 'Nhịp lấy đà'], 'Đầu mỗi phách là dấu lặng, nốt rơi vào nửa sau.', { a: 'zCzC', m: '2/4', r: 1 }],
      ['Hóa biểu này là giọng trưởng nào?', ['Rê trưởng', 'La trưởng', 'Son trưởng', 'Si giáng trưởng'], 'Dấu thăng cuối là Đô thăng, lên nửa cung là Rê.', { a: 'z8', m: '4/4', s: 2 }]
    ],
    15: [
      ['La trưởng có mấy dấu hóa?', ['3 dấu thăng', '2 dấu thăng', '3 dấu giáng', '4 dấu thăng'], 'Fa, Đô, Son thăng. Son thăng lên nửa cung là La.'],
      ['Thứ tự các dấu giáng trong hóa biểu là gì?', ['Si, Mi, La, Rê, Son, Đô, Fa', 'Fa, Đô, Son, Rê, La, Mi, Si', 'Si, La, Son, Fa, Mi, Rê, Đô', 'Mi, Si, La, Rê, Son, Đô, Fa'], 'Ngược lại hoàn toàn với thứ tự dấu thăng.'],
      ['Hóa biểu có từ hai dấu giáng, tìm giọng trưởng thế nào?', ['Dấu giáng áp cuối là âm chủ', 'Dấu giáng cuối là âm chủ', 'Dấu giáng cuối lên nửa cung', 'Dấu giáng đầu là âm chủ'], 'Ba dấu Si, Mi, La giáng: áp cuối là Mi giáng, nên là Mi giáng trưởng.'],
      ['Hóa biểu này là giọng trưởng nào?', ['Mi giáng trưởng', 'La trưởng', 'Si giáng trưởng', 'La giáng trưởng'], 'Ba dấu giáng, dấu áp cuối là Mi giáng.', { a: 'z8', m: '4/4', s: -3 }],
      ['Đô thứ song song với giọng nào?', ['Mi giáng trưởng', 'Đô trưởng', 'La giáng trưởng', 'Si giáng trưởng'], 'Cùng ba dấu giáng.'],
      ['Ly điệu là gì?', ['Chuyển tạm sang giọng khác rồi quay về ngay', 'Kết bài ở giọng mới', 'Hát sai giọng', 'Đổi loại nhịp'], 'Ly điệu chỉ ghé qua, không có kết ở giọng mới.'],
      ['Chuyển điệu khác ly điệu ở điểm nào?', ['Ở lại giọng mới và có kết ở đó', 'Chỉ dài một ô nhịp', 'Không dùng dấu hóa', 'Chỉ có ở giọng thứ'], 'Chuyển điệu thật sự xác lập một âm chủ mới.'],
      ['Trong Đô trưởng gặp Fa thăng dẫn lên Son, câu nhạc ghé sang giọng nào?', ['Son trưởng', 'Fa trưởng', 'La thứ', 'Rê thứ'], 'Fa thăng là âm dẫn của Son.'],
      ['Hợp âm bảy át của Đô trưởng gồm những âm nào?', ['Son, Si, Rê, Fa', 'Son, Si, Rê, Fa thăng', 'Đô, Mi, Son, Si', 'Rê, Fa, La, Đô'], 'Hợp âm ba bậc V thêm một quãng 3 thứ ở trên.'],
      ['Hai giọng họ hàng gần có hóa biểu thế nào?', ['Giống nhau hoặc hơn kém một dấu', 'Hơn kém ba dấu', 'Phải cùng số dấu thăng', 'Không liên quan'], 'Vì thế ly điệu hay ghé sang giọng của bậc IV, V, VI.']
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
