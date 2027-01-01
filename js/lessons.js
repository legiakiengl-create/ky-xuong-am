// Hành trình 15 chặng cùng thầy Jazz Kin: lời mở đầu, mục tiêu, lỗi hay gặp, bài tập không cần máy và bốn buổi học của mỗi chặng.
// Mỗi buổi là danh sách mã bài tập: ly (nhạc lý), tt (tiết tấu), gam, xa (số bài trong sách), xg (bài soạn sẵn cùng dạng), nn, cn, dn (thẩm âm câu nhạc 2, 4, 8 ô nhịp), ta (đề thẩm âm), ga (ghi âm).
(function (G) {
  const L = [
    { short: 'Nốt trắng, nốt đen', hi: 'Mình bắt đầu từ hai hình nốt đơn giản nhất. Chặng này chỉ cần một thứ: phách thật đều.',
      aims: ['Giữ phách đều ở nhịp 2/4, nhấn đúng phách một.', 'Đọc gam Đô trưởng lên và xuống không cần đàn dắt.', 'Hát đúng cao độ Đô, Mi, Son khi nghe hợp âm chủ.'],
      traps: [['Ngân nốt trắng chưa đủ đã sang nốt mới.', 'Đếm "một, hai" thành tiếng trong lúc ngân.'], ['Hát Mi và Si hơi thấp.', 'Nghĩ Mi sát với Fa, Si sát với Đô rồi hát lại.'], ['Lấy hơi giữa câu làm trễ phách.', 'Lấy hơi ở dấu lặng hoặc cuối nốt trắng.']],
      off: ['Đứng đánh nhịp 2/4 hai phút, miệng đếm "một, hai".', 'Chỉ tay vào nốt bất kỳ trong sách, đọc tên nốt trong một giây, làm 30 nốt.'],
      ses: [
        ['Nghe ra phách', 'Đọc được nốt trắng, nốt đen và giữ phách đều.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:1', 'xa:A1', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Dấu lặng cũng là nhạc', 'Nghỉ đúng độ dài, vào lại đúng phách.', ['ly', 'tt:3', 'tt:4', 'gam:m2', 'gam:rai', 'xa:6', 'xa:2', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Đi xa hơn quãng 3', 'Hát chắc các bước nhảy Đô, Mi, Son.', ['tt:5', 'tt:6', 'gam:m3', 'gam:q3', 'xa:8', 'xa:3', 'xa:A3', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 1', 'Làm liền một mạch, mỗi phần từ 7 điểm.', ['tt:7', 'tt:8', 'gam:q4', 'xa:5', 'xa:10', 'ga:6', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Móc đơn, dấu lặng', hi: 'Phách bây giờ được chia đôi. Em đếm "một và hai và" cho thầy nghe nào.',
      aims: ['Chia đôi phách thật đều với hai nốt móc đơn.', 'Phân biệt lặng đen và lặng đơn khi gõ.', 'Đọc trơn các bài Đô trưởng có móc đơn ở nhịp 2/4.'],
      traps: [['Hai móc đơn thành "dài, ngắn".', 'Gõ ở mức Chậm, nghe cho cái thứ hai rơi đúng giữa hai tiếng máy đếm.'], ['Gặp lặng đơn thì dừng cả phách.', 'Đếm chữ "và" vào đúng chỗ lặng.'], ['Càng nhiều móc đơn càng nhanh.', 'Bật máy đếm nhịp và bám theo từng tiếng.']],
      off: ['Chân gõ phách, tay vỗ móc đơn: mỗi lần chân chạm đất, tay vỗ hai cái đều nhau.', 'Chép tay bốn ô nhịp 2/4 bất kỳ, tự kiểm đủ hai phách.'],
      ses: [
        ['Chia đôi một phách', 'Hai móc đơn đều tăm tắp.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:11', 'xa:14', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Lặng đơn, lặng đen', 'Nghỉ đúng nửa phách và một phách.', ['ly', 'tt:3', 'tt:4', 'gam:m2', 'xa:31', 'xa:21', 'xa:17', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Lấy đà và khóa Fa', 'Vào bài ở phách hai, đọc quen khóa Fa.', ['tt:5', 'tt:6', 'gam:m3', 'gam:q3', 'xa:18', 'xa:A25', 'xa:A13', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 2', 'Hát bài dài hơn mà vẫn giữ tốc độ.', ['tt:7', 'tt:8', 'gam:q4', 'xa:20', 'xa:37', 'xa:41', 'ga:6', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Đen chấm dôi', hi: 'Một rưỡi phách, nửa phách. Hình tiết tấu này có mặt trong rất nhiều dân ca, nên tập kỹ một lần dùng mãi.',
      aims: ['Ngân nốt đen chấm dôi đủ một phách rưỡi.', 'Đặt nốt móc đơn đúng nửa sau phách hai.', 'Hiểu dấu nối và dấu chấm dôi viết khác mà nghe giống.'],
      traps: [['Nốt chấm dôi bị rút ngắn thành nốt đen.', 'Đếm "một và hai", gõ móc đơn vào chữ "và" cuối.'], ['Nốt móc đơn bị nhấn mạnh.', 'Hát nốt móc đơn nhẹ, dẫn vào phách một của ô sau.'], ['Quên lấy hơi vì nốt ngân dài.', 'Lấy hơi sau nốt móc đơn cuối câu, không cắt nốt chấm dôi.']],
      off: ['Đi bộ mỗi bước một phách, vỗ tay đen chấm dôi, móc đơn theo bước chân.', 'Tìm ba chỗ có nốt chấm dôi trong một bài dân ca em thuộc, hát lại thật chậm.'],
      ses: [
        ['Từ dấu nối đến chấm dôi', 'Ngân đủ một phách rưỡi.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:42', 'xa:50', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Chấm dôi và móc đơn', 'Không để nốt móc đơn vào sớm.', ['ly', 'tt:3', 'tt:4', 'gam:rai', 'xa:44', 'xa:49', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Câu nhạc rộng hơn', 'Giữ nhịp khi giai điệu nhảy quãng 5, quãng 6.', ['tt:5', 'tt:6', 'gam:m4', 'gam:q3', 'xa:43', 'xa:47', 'xa:46', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 3', 'Hát trọn bài, chấm dôi lần nào cũng đủ dài.', ['tt:7', 'tt:8', 'gam:q4', 'xa:45', 'xa:48', 'xa:A26', 'ga:6', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Nhịp 3/4', hi: 'Mạnh, nhẹ, nhẹ. Nhịp ba có dáng xoay tròn, nên hát cho mềm chứ đừng giật.',
      aims: ['Cảm nhận vòng ba phách: mạnh, nhẹ, nhẹ.', 'Ngân nốt trắng chấm dôi đủ ba phách.', 'Vào đúng phách ba khi bài có nhịp lấy đà.'],
      traps: [['Thêm một phách nghỉ, thành nhịp bốn.', 'Đánh nhịp 3/4 bằng tay trong lúc hát.'], ['Nhấn đều cả ba phách.', 'Chỉ nhấn phách một, hai phách sau hát lướt.'], ['Nốt lấy đà hát quá mạnh.', 'Hát nốt lấy đà nhẹ, để dành lực cho phách một.']],
      off: ['Đánh nhịp 3/4 theo hình xuống, sang ngoài, lên trong hai phút.', 'Nghe một điệu valse bất kỳ, tìm phách một và vỗ tay đúng chỗ đó.'],
      ses: [
        ['Vòng ba phách', 'Nghe ra phách một trong nhịp 3/4.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:57', 'xa:55', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Trắng và đen trong nhịp ba', 'Nốt trắng ở phách một hay phách hai đều chắc.', ['ly', 'tt:3', 'tt:4', 'gam:m3', 'gam:rai', 'xa:53', 'xa:61', 'xa:A17', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Lấy đà ở phách ba', 'Đếm "một, hai" rồi vào, không vội.', ['tt:5', 'tt:6', 'gam:q3', 'xa:54', 'xa:60', 'xa:A5', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 4', 'Câu dài, quãng nhảy rộng, vẫn mềm.', ['tt:7', 'tt:8', 'gam:q4', 'xa:52', 'xa:58', 'xa:59', 'ga:6', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Son trưởng', hi: 'Có thêm một dấu thăng thôi mà cả bài sáng lên. Nhớ Fa thăng kéo em về Son.',
      aims: ['Nhớ Fa thăng ở mọi quãng tám.', 'Nghe được âm dẫn Fa thăng hút về Son.', 'Chuyển nhanh giữa nhịp 2/4, 3/4 và 4/4.'],
      traps: [['Quên Fa thăng khi giai điệu đi xuống.', 'Khoanh mọi nốt Fa trong bài trước khi hát.'], ['Fa thăng hát thấp.', 'Hát Son, Fa thăng, Son ba lần rồi mới vào bài.'], ['Lấy giọng theo Đô vì quen.', 'Nghe hợp âm chủ, hát Son, Si, Rê, Son trước.']],
      off: ['Viết gam Son trưởng một quãng tám, ghi cung và nửa cung bên dưới.', 'Hát gam Đô trưởng rồi hát lại y như vậy bắt đầu từ Son, để ý bậc bảy.'],
      ses: [
        ['Làm quen Fa thăng', 'Đọc gam Son trưởng, chưa cần nhanh.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:rai', 'xa:62', 'xa:66', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Son trưởng ở nhịp ba', 'Giữ giọng khi đổi loại nhịp.', ['ly', 'tt:3', 'tt:4', 'gam:m3', 'xa:71', 'xa:69', 'xa:74', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Quãng 4 và quãng 5', 'Nhảy từ Rê lên Son cho trúng.', ['tt:5', 'tt:6', 'gam:q3', 'gam:q4', 'xa:76', 'xa:73', 'xa:65', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 5', 'Hát bài có lấy đà và câu dài.', ['tt:7', 'tt:8', 'gam:m4', 'xa:75', 'xa:72', 'xa:68', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Nhịp 4/4', hi: 'Bốn phách rộng rãi hơn, nên em phải nghĩ theo câu chứ không theo từng nốt.',
      aims: ['Phân biệt phách mạnh và mạnh vừa trong nhịp 4/4.', 'Ngân nốt tròn đủ bốn phách, đều hơi.', 'Đọc khóa Son và bè hai mà không lạc.'],
      traps: [['Mất phách ba khi có dấu lặng.', 'Chia đôi ô nhịp bằng một vạch chì mờ ở giữa.'], ['Nốt tròn yếu dần rồi tụt giọng.', 'Lấy hơi sâu, giữ hơi đều đến hết phách bốn.'], ['Hát hai bè bị kéo theo bè kia.', 'Hát chắc bè mình trước, bè kia mở nhỏ rồi tăng dần.']],
      off: ['Đánh nhịp 4/4 theo hình xuống, vào trong, ra ngoài, lên trong hai phút.', 'Đọc thầm một bài 4/4, đánh dấu chỗ lấy hơi bằng bút chì.'],
      ses: [
        ['Bốn phách một ô', 'Nhấn phách một, tựa nhẹ phách ba.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:94', 'xa:93', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Câu bốn ô nhịp', 'Hát liền hơi hết một câu.', ['ly', 'tt:3', 'tt:4', 'gam:rai', 'gam:m4', 'xa:83', 'xa:92', 'xa:82', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Lấy đà và hai bè', 'Giữ bè của mình khi có bè khác.', ['tt:5', 'tt:6', 'gam:q3', 'xa:85', 'xa:84', 'xa:96', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 6', 'Bài cổ điển ngắn, đúng tốc độ.', ['tt:7', 'tt:8', 'gam:q4', 'xa:86', 'xa:87', 'xa:A8', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'La thứ tự nhiên', hi: 'Vẫn những nốt của Đô trưởng, nhưng nhà bây giờ là La. Nghe màu buồn hơn một chút.',
      aims: ['Nghe ra âm chủ La thay vì Đô.', 'Hát quãng 3 thứ La, Đô thật chắc.', 'Giữ Son tự nhiên, không nâng lên theo thói quen.'],
      traps: [['Cuối bài kéo về Đô.', 'Hát hợp âm La, Đô, Mi, La trước khi vào bài.'], ['Đô hát cao vì nghĩ theo giọng trưởng.', 'Quãng 3 thứ hẹp hơn: hát La, Si, Đô rồi bỏ Si.'], ['Son bị nâng thành Son thăng.', 'Bản nhạc không có dấu hóa thì giữ nguyên.']],
      off: ['Hát gam Đô trưởng, dừng ở La rồi hát tiếp gam La thứ, nghe màu đổi.', 'Tìm ba bài hát em thuộc ở giọng thứ, hát câu cuối và tìm âm chủ.'],
      ses: [
        ['Âm chủ mới', 'Nghe La là nhà, Đô và Mi là chỗ tựa.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:rai', 'xa:99', 'xa:100', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Quãng 3 thứ', 'La lên Đô không cao, không thấp.', ['ly', 'tt:3', 'tt:4', 'gam:m3', 'xa:104', 'xa:101', 'xa:107', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Câu dài giọng thứ', 'Giữ màu thứ đến hết câu.', ['tt:5', 'tt:6', 'gam:q3', 'xa:105', 'xa:102', 'xa:A62', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 7', 'Ba bài ba dáng khác nhau.', ['tt:7', 'tt:8', 'gam:q4', 'xa:97', 'xa:98', 'xa:109', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'La thứ hòa âm', hi: 'Son thăng xuất hiện. Nó đứng sát La, nên hát thấp một chút là nghe lạc ngay.',
      aims: ['Hát Son thăng sát dưới La nửa cung.', 'Vượt được quãng 2 tăng Fa, Son thăng.', 'Nhận ra Son thăng là dấu hiệu của giọng thứ hòa âm.'],
      traps: [['Son thăng hát thấp.', 'Hát La, Son thăng, La nhiều lần, nghe khoảng cách thật hẹp.'], ['Quãng Fa, Son thăng bị thu hẹp lại.', 'Hát Fa, tưởng tượng La, lùi về Son thăng.'], ['Quên dấu bình khi Son trở lại tự nhiên.', 'Dấu hóa bất thường chỉ có hiệu lực trong một ô nhịp.']],
      off: ['Viết ba dạng của La thứ cạnh nhau, khoanh các nốt khác nhau.', 'Hát La, Son thăng, La mười lần, ghi âm lại nghe thử có tụt không.'],
      ses: [
        ['Âm dẫn Son thăng', 'Son thăng luôn kéo về La.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:A67', 'xa:110', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Dân ca giọng thứ', 'Son thăng đi trong câu hát thật.', ['ly', 'tt:3', 'tt:4', 'gam:rai', 'gam:m2', 'xa:115', 'xa:112', 'xa:111', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Quãng 2 tăng', 'Fa lên Son thăng không hụt.', ['tt:5', 'tt:6', 'gam:m4', 'xa:114', 'xa:116', 'xa:A70', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 8', 'Âm vực rộng, nhảy tới quãng 8.', ['tt:7', 'tt:8', 'gam:q3', 'xa:117', 'xa:113', 'xa:118', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'La thứ giai điệu', hi: 'Đi lên một đường, đi xuống một đường. Lên thì sáng, xuống lại trầm.',
      aims: ['Đi lên nâng Fa và Son, đi xuống trả về tự nhiên.', 'So sánh được ba dạng của giọng thứ.', 'Nhìn dấu hóa bất thường và đoán trước hướng đi của giai điệu.'],
      traps: [['Đi xuống vẫn giữ Fa thăng, Son thăng.', 'Đọc gam xuống năm lần liền, chỉ chiều xuống.'], ['Fa thăng hát thấp vì sợ cao.', 'Nghĩ Mi, Fa thăng là một cung đầy.'], ['Đọc tên nốt chậm vì nhiều dấu.', 'Khoanh các nhóm Fa thăng, Son thăng, La trước.']],
      off: ['Hát gam La thứ giai điệu, tay chỉ lên khi nâng, chỉ xuống khi trả về.', 'Viết lại một câu tám nốt từ La thứ hòa âm sang giai điệu.'],
      ses: [
        ['Lên khác xuống', 'Hai chiều của gam thứ giai điệu.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:A72', 'xa:127', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Nhiều dấu hóa hơn', 'Đọc trước, khoanh dấu hóa rồi mới hát.', ['ly', 'tt:3', 'tt:4', 'gam:m2', 'xa:A73', 'xa:120', 'xa:125', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Giữ màu khi đổi hướng', 'Lên sáng, xuống trầm trong cùng một câu.', ['tt:5', 'tt:6', 'gam:m3', 'xa:119', 'xa:124', 'xa:A74', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 9', 'Kết thúc trình độ một. Hát chậm cũng được, phải sạch.', ['tt:7', 'tt:8', 'gam:m4', 'xa:126', 'xa:122', 'xa:123', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Móc kép, nhịp 3/8', hi: 'Phách chia làm bốn. Đừng nghĩ là nhanh, hãy nghĩ là nhỏ và đều.',
      aims: ['Phân biệt bốn hình: bốn kép, kép trước, kép sau, móc giật.', 'Đếm nhịp 3/8 theo móc đơn.', 'Hát được dân ca Nam Bộ có nốt móc kép.'],
      traps: [['Kép trước và kép sau bị đảo cho nhau.', 'Kép trước là ngắn ngắn, dài. Kép sau là dài, ngắn ngắn. Gõ xen kẽ hai hình cho quen tai.'], ['Móc giật thành chùm ba.', 'Gõ bốn kép đều trước, rồi chỉ giữ nốt một và nốt bốn.'], ['Đến đoạn móc kép thì chạy.', 'Tập ở tốc độ 50, tăng mỗi lần 6.']],
      off: ['Vỗ bốn móc kép theo nhịp bước chân, đổi hình sau mỗi bốn bước.', 'Lấy một câu dân ca có móc kép, chép lại tiết tấu bằng tay.'],
      ses: [
        ['Phách chia bốn', 'Bốn móc kép đều, không gấp.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'xa:128', 'xa:146', 'xa:A42', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Kép trước, kép sau', 'Nhìn hình nào đọc ngay hình đó.', ['ly', 'tt:3', 'tt:4', 'gam:m3:1', 'xa:132', 'xa:A50', 'xa:A52', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['La thứ và khóa Fa', 'Đọc khóa Fa trôi chảy như khóa Son.', ['tt:5', 'tt:6', 'gam:rai:1', 'gam:q3', 'xa:155', 'xa:150', 'xa:152', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 10', 'Đủ hình móc kép, đúng tốc độ.', ['tt:7', 'tt:8', 'gam:q4:1', 'xa:151', 'xa:153', 'xa:167', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Chùm ba, đảo phách', hi: 'Đây là chặng thầy thích nhất: chỗ nhấn không nằm ở chỗ em tưởng.',
      aims: ['Chia ba một phách thật đều.', 'Nhấn đúng nốt đảo phách mà chân vẫn giữ phách.', 'Nắm Son trưởng và Mi thứ, cả dạng hòa âm.'],
      traps: [['Chùm ba thành "kép trước".', 'Gõ ba cái cách đều nhau trong một tiếng máy đếm, không cái nào vội.'], ['Đảo phách làm lệch cả nhịp.', 'Chân gõ phách không đổi, chỉ có miệng và tay đảo.'], ['Quên Rê thăng trong Mi thứ hòa âm.', 'Hát Mi, Rê thăng, Mi trước khi vào bài.']],
      off: ['Chân gõ phách, tay vỗ móc đơn, đen, móc đơn một phút không ngừng.', 'Đổi liên tục hai móc đơn và chùm ba trên cùng một phách, mỗi thứ bốn lần.'],
      ses: [
        ['Hai hay ba', 'Đổi giữa móc đơn và chùm ba không lệch phách.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:gam:1', 'xa:170', 'xa:197', 'xa:194', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Đảo phách', 'Nhấn nốt giữa, chân vẫn vững.', ['ly', 'tt:3', 'tt:4', 'gam:rai:1', 'xa:A37', 'xa:198', 'xa:168', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Trống cơm và Mi thứ', 'Móc kép dày, âm dẫn Rê thăng.', ['tt:5', 'tt:6', 'gam:m3:1', 'gam:q3', 'xa:188', 'xa:169', 'xa:210', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 11', 'Một bài vui, một dân ca, một bài trữ tình.', ['tt:7', 'tt:8', 'gam:q4:1', 'xa:173', 'xa:203', 'xa:214', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Fa trưởng', hi: 'Si giáng hiền hơn Si nhiều. Chặng này có nhiều dân ca hay, em hát cho có hồn vào.',
      aims: ['Nhớ Si giáng, nhất là khi đi từ Đô xuống.', 'Gõ gọn lặng kép và hai móc kép sau nốt chấm dôi.', 'Hát được Cò lả và Buông áo em ra đúng nhịp lấy đà.'],
      traps: [['Hát Si bình theo thói quen Đô trưởng.', 'Hát La, Si giáng, La: khoảng cách chỉ nửa cung.'], ['Hai móc kép cuối ô bị dồn.', 'Đếm "hai và", đặt hai kép vào chữ "và".'], ['Nốt luyến trong dân ca bị tách rời.', 'Hát liền một hơi các nốt cùng nhóm, tách sau khi đã thuộc.']],
      off: ['Hát gam Fa trưởng, dừng lại ở Si giáng ba giây rồi đi tiếp.', 'Nghe một bản Cò lả, gõ phách theo và tìm chỗ vào của câu đầu.'],
      ses: [
        ['Si giáng', 'Đọc gam Fa trưởng sạch cả hai chiều.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:rai', 'xa:228', 'xa:227', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Nhịp 3/8 trong Fa trưởng', 'Nhẹ và gọn như bước nhảy.', ['ly', 'tt:3', 'tt:4', 'gam:m3', 'xa:229', 'xa:224', 'xa:236', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Hai bè và dân ca Phú Thọ', 'Giữ bè, giữ hơi.', ['tt:5', 'tt:6', 'gam:q3', 'xa:223', 'xa:233', 'xa:232', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 12', 'Kết thúc trình độ hai bằng ba bài khó.', ['tt:7', 'tt:8', 'gam:q4', 'xa:222', 'xa:221', 'xa:230', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Biến âm, nhịp 6/8', hi: 'Có nốt lạ ghé qua giai điệu. Đừng sợ, hỏi xem nó đang muốn đi về đâu.',
      aims: ['Hát nốt biến âm như âm dẫn của nốt sau nó.', 'Cảm nhận nhịp 6/8 theo hai phách lớn.', 'Nắm Rê thứ với Đô thăng và Si giáng.'],
      traps: [['Nốt biến âm hát lưng chừng.', 'Hát nốt đích trước, rồi thêm nốt biến âm sát bên cạnh.'], ['Nhịp 6/8 đếm thành sáu phách nặng như nhau.', 'Chỉ nhấn móc đơn một và bốn.'], ['Lẫn Fa trưởng với Rê thứ.', 'Xem nốt cuối bài và tìm Đô thăng.']],
      off: ['Đánh nhịp 6/8 theo hai phách lớn, miệng đếm từ một đến sáu.', 'Tìm mọi nốt biến âm trong một bài, viết tên nốt nó dẫn tới.'],
      ses: [
        ['Hai phách lớn', 'Nghe 6/8 thành hai nhịp đu đưa.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam:1', 'xa:A44', 'xa:276', 'xa:247', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Nốt lạ trong giọng quen', 'Biến âm có đường đi, không ngẫu nhiên.', ['ly', 'tt:3', 'tt:4', 'gam:rai:1', 'gam:m2:1', 'xa:A46', 'xa:250', 'xa:264', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Rê thứ', 'Đô thăng về Rê, Si giáng về La.', ['tt:5', 'tt:6', 'gam:m3:1', 'xa:278', 'xa:286', 'xa:243', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 13', 'Có Lý cây cám và một trích đoạn Carmen.', ['tt:7', 'tt:8', 'gam:q3:1', 'xa:248', 'xa:266', 'xa:261', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Rê trưởng, Si thứ', hi: 'Hai dấu thăng, đủ loại tiết tấu. Em đã có hết công cụ rồi, giờ là lúc ráp lại.',
      aims: ['Nhớ Fa thăng và Đô thăng cùng lúc.', 'Xử lý nghịch phách và đảo phách qua vạch nhịp.', 'Đọc được bài cổ điển ngắn ở tốc độ gốc.'],
      traps: [['Nhớ Fa thăng mà quên Đô thăng.', 'Hát rải Rê, Fa thăng, La, Đô thăng, Rê trước khi vào.'], ['Nghịch phách vào sớm.', 'Hít nhẹ đúng vào dấu lặng, rồi mới hát.'], ['Si thứ hát thiếu La thăng.', 'Tìm La thăng ở câu kết, hát Si, La thăng, Si.']],
      off: ['Viết hóa biểu từ một đến bốn dấu thăng, ghi tên hai giọng của mỗi hóa biểu.', 'Chân gõ phách, tay chỉ vỗ vào chữ "và" trong một phút.'],
      ses: [
        ['Hai dấu thăng', 'Rê trưởng và Si thứ, một hóa biểu hai màu.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:gam:1', 'xa:298', 'xa:303', 'xa:332', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Vào sau phách', 'Nghịch phách không vội.', ['ly', 'tt:3', 'tt:4', 'gam:rai:1', 'xa:297', 'xa:306', 'xa:334', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Khóa Fa, chùm ba, hai bè', 'Ba kỹ năng trong một buổi.', ['tt:5', 'tt:6', 'gam:q3', 'xa:325', 'xa:305', 'xa:312', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Kiểm tra chặng 14', 'Beethoven, Schubert và một điệu lý.', ['tt:7', 'tt:8', 'gam:q4:1', 'xa:301', 'xa:328', 'xa:337', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] },
    { short: 'Luyện đề', hi: 'Chặng cuối. Từ giờ em làm bài như đi thi: nhìn một lượt, hát một lần, chép trong số lần nghe có hạn.',
      aims: ['Đọc thị tấu bài tám ô nhịp ở giọng hai đến ba dấu hóa.', 'Nghe ra chỗ ly điệu và quay về giọng chính.', 'Quen áp lực thời gian của một bài thi trọn vẹn.'],
      traps: [['Vừa nhìn đề đã hát.', 'Dành 60 giây: giọng, nhịp, âm chủ, ô khó nhất, chỗ lấy hơi.'], ['Sai một nốt thì dừng lại sửa.', 'Đi tiếp. Giữ nhịp quan trọng hơn sửa một nốt.'], ['Ly điệu xong không tìm được đường về.', 'Giữ âm chủ cũ trong đầu như một nốt ngân.']],
      off: ['Mỗi ngày đọc thầm một bài lạ, không hát, chỉ phân tích trong 60 giây.', 'Ghi âm một lần hát duy nhất, nghe lại và tự chấm theo ba cột: cao độ, tiết tấu, liền mạch.'],
      ses: [
        ['Phân tích trong 60 giây', 'Nhìn ra giọng, nhịp và ô khó trước khi hát.', ['ly:doc', 'tt:1', 'tt:2', 'gam:gam', 'gam:gam:4', 'xg:1', 'xg:2', 'xa:340', 'ga:1', 'nn:1', 'cn:1', 'ta:1']],
        ['Ba dấu hóa', 'La trưởng, Mi giáng trưởng và các giọng thứ song song.', ['ly', 'tt:3', 'tt:4', 'gam:gam:2', 'gam:gam:3', 'xg:3', 'xg:4', 'xa:293', 'ga:3', 'cn:2', 'cn:3', 'ta:2']],
        ['Ly điệu', 'Đi sang giọng hàng xóm rồi trở về.', ['tt:5', 'tt:6', 'gam:q3:2', 'gam:rai:7', 'xg:5', 'xg:6', 'xa:311', 'ga:4', 'cn:4', 'dn:1', 'ta:3']],
        ['Tổng duyệt', 'Làm liền mạch như trong phòng thi.', ['tt:7', 'tt:8', 'xg:7', 'xg:8', 'xa:338', 'ga:6', 'ga:7', 'cn:5', 'dn:2', 'ta:4']]
      ] }
  ];
  // Bảy ngày trước ngày thi
  const WEEK = [
    ['Còn 7 ngày', 'Thi thử một đề trọn vẹn để biết mình đang ở đâu.', 'Đừng học bài mới nữa. Hôm nay chỉ tìm chỗ yếu nhất.', ['thi', 'ly:14', 'tt:14.7']],
    ['Còn 6 ngày', 'Ngày của tiết tấu.', 'Gõ chậm cho sạch, rồi mới nâng về đúng tốc độ.', ['tt:11.8', 'tt:13.8', 'tt:14.8', 'tt:15.6', 'ta:14:5']],
    ['Còn 5 ngày', 'Ngày của cao độ.', 'Đọc lại gam của những giọng có trong đề, mỗi giọng hai lượt.', ['gam:9:gam:0', 'gam:11:gam:1', 'gam:13:gam:1', 'gam:14:q3:0', 'xa:278', 'xa:328']],
    ['Còn 4 ngày', 'Ngày của đôi tai.', 'Ghi âm: tiết tấu trước, cao độ sau, luôn kiểm phách từng ô.', ['ga:14.5', 'ga:14.7', 'cn:14.6', 'dn:14.3', 'ta:14:6']],
    ['Còn 3 ngày', 'Thi thử lần hai, đúng giờ em sẽ thi.', 'Ăn, ngủ, khởi động giống hệt ngày thi thật.', ['thi', 'tt:15.7']],
    ['Còn 2 ngày', 'Sửa đúng hai lỗi hay gặp nhất.', 'Mở phần Của em, chọn hai dòng đầu trong Điểm cần ôn và chỉ luyện chúng.', ['xg:15:9', 'cn:15.7', 'ta:15:5']],
    ['Còn 1 ngày', 'Nhẹ nhàng, giữ giọng.', 'Hai bài em hát tốt nhất, một bài tiết tấu, rồi nghỉ sớm.', ['tt:5.7', 'xa:best1', 'xa:best2']]
  ];
  G.LESSONS = L; G.WEEK7 = WEEK;
})(typeof window !== 'undefined' ? window : globalThis);
