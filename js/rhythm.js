// 120 bài tiết tấu soạn riêng cho 15 chặng, mỗi chặng 8 bài theo cùng một trình tự.
// Ký hiệu: C = một nốt gõ, đơn vị là móc đơn (C2 = đen, C/ = móc kép, (3 = chùm ba), z = dấu lặng, x = phần trống của nhịp lấy đà, - = dấu nối.
// Bài 4 là bốn câu "nghe và gõ lại", cách nhau bằng dấu chấm phẩy. Bài 6 có hai tay: tay phải || tay trái.
(function (G) {
  const { T } = G;
  // [nhịp, tốc độ đen, tên, lời dặn, nốt]
  const D = {
    1: [
      ['2/4', 72, 'Nốt trắng, nốt đen', 'Nốt trắng ngân hai phách. Gõ một cái rồi đếm thầm "một, hai" cho đủ mới gõ tiếp.', 'C4|C2C2|C4|C2C2'],
      ['2/4', 76, 'Đổi chỗ', 'Có hai ô toàn nốt đen đi liền nhau. Nhìn trước một ô để tay không bị khựng.', 'C2C2|C2C2|C4|C2C2|C4|C4'],
      ['2/4', 72, 'Thêm dấu lặng đen', 'Gặp dấu lặng, nhấc tay lên và thở nhẹ. Phách vẫn chạy trong đầu, tay thì im.', 'C2z2|C2C2|C2z2|C4'],
      ['2/4', 76, 'Nghe và gõ lại', 'Mỗi câu hai ô nhịp. Nghe trọn câu rồi mới gõ, đừng gõ đuổi theo.', 'C2C2|C4;C4|C2C2;C2C2|C2z2;C2z2|C2C2'],
      ['2/4', 80, 'Câu bốn ô nhịp', 'Đếm "một hai" suốt cả câu. Ô thứ ba có dấu lặng ở phách hai.', 'C2C2|C4|C2z2|C2C2'],
      ['2/4', 66, 'Hai tay', 'Tay trái giữ phách đều như kim đồng hồ, tay phải gõ tiết tấu. Tập tay trái cho chắc trước.', 'C4|C4|C2C2|C4||C2C2|C2C2|C2C2|C2C2'],
      ['2/4', 80, 'Đoạn tám ô nhịp', 'Chia thành hai câu bốn ô. Hết ô bốn có dấu lặng, đó là chỗ lấy hơi.', 'C2C2|C4|C2C2|C2z2|C2C2|C2C2|C2z2|C4'],
      ['2/4', 88, 'Về đích', 'Hai lần dấu lặng rơi vào phách một, phách mạnh lại im. Đếm to "một" ở đó để khỏi vào sớm.', 'C2C2|C2z2|z2C2|C4|C2z2|z2C2|C2C2|C4']
    ],
    2: [
      ['2/4', 72, 'Hai nốt móc đơn', 'Đếm "một và hai và". Hai móc đơn chia đôi phách, nốt sau rơi đúng chữ "và".', 'C2C2|CCC2|C2C2|CCC2'],
      ['2/4', 76, 'Đổi chỗ trong ô nhịp', 'Móc đơn lúc ở phách hai, lúc ở phách một. Mắt nhìn cả nhóm, đừng đọc từng nốt.', 'C2CC|CCC2|CCCC|C4'],
      ['2/4', 76, 'Lặng móc đơn', 'Lặng đơn chỉ nửa phách. Gõ xong nhấc tay ngay, chờ hết chữ "và".', 'CCCz|C2Cz|CCCz|C2z2'],
      ['2/4', 80, 'Nghe và gõ lại', 'Nghe xem câu có mấy tiếng gõ, nhóm hai tiếng nhanh nằm ở phách nào.', 'CCC2|CCC2;C2CC|C2z2;CCCC|C2Cz;CzCC|C4'],
      ['2/4', 80, 'Câu bốn ô nhịp', 'Ô hai có hai lần "móc đơn, lặng đơn": gõ gọn, đều như đi bộ.', 'CCC2|CzCz|CCCC|C2z2'],
      ['2/4', 66, 'Hai tay', 'Hai tay cùng gõ ở đầu phách, tay phải thêm nốt ở giữa phách. Ô cuối tay phải ngân, tay trái vẫn gõ phách hai.', 'C2CC|C2CC|CCCC|C4||C2C2|C2C2|C2C2|C2C2'],
      ['2/4', 84, 'Đoạn tám ô nhịp', 'Ô năm lặp lại ô một, ô bảy lặp lại ô ba. Nhận ra chỗ lặp thì đọc nhanh hẳn.', 'C2CC|CCC2|CCCC|C2z2|C2CC|CCCz|CCCC|C4'],
      ['2/4', 96, 'Về đích', 'Ô ba nghỉ trọn phách một. Cứ giữ chân đếm phách, tay tự vào đúng.', 'CzCC|CCCz|z2CC|C2z2|CCCz|CzCC|CCCC|C2z2']
    ],
    3: [
      ['2/4', 69, 'Từ dấu nối đến chấm dôi', 'Ô một viết bằng dấu nối, ô hai viết bằng chấm dôi, gõ ra giống hệt nhau. Đếm "một và hai VÀ", gõ ở chữ "VÀ" cuối.', 'C2-CC|C3C|C2-CC|C3C'],
      ['2/4', 72, 'Xen với nốt đen', 'Sau nốt chấm dôi, nốt móc đơn hay bị gõ sớm. Chờ đủ một phách rưỡi.', 'C3C|C2C2|C3C|C4'],
      ['2/4', 76, 'Thêm dấu lặng', 'Ô hai có hai móc đơn chạy nhanh, ô ba lại ngân. Đừng để đà móc đơn kéo nốt chấm dôi ngắn đi.', 'C3C|CCC2|C3C|C2z2'],
      ['2/4', 76, 'Nghe và gõ lại', 'Nghe xem khoảng chờ dài hay ngắn. Dài là chấm dôi, đều là hai nốt đen.', 'C3C|C2C2;C3C|CCC2;C2C2|C3C;C3C|C2Cz'],
      ['2/4', 80, 'Câu bốn ô nhịp', 'Ô ba nhắc lại ô một. Giữ nốt chấm dôi hai lần dài bằng nhau.', 'C3C|CCCC|C3C|C4'],
      ['2/4', 63, 'Hai tay', 'Nốt móc đơn của tay phải rơi vào giữa phách hai, khi tay trái vừa gõ xong.', 'C3C|C3C|CCCC|C4||C2C2|C2C2|C2C2|C2C2'],
      ['2/4', 84, 'Đoạn tám ô nhịp', 'Hai câu bốn ô, câu sau dày hơn. Vào ô năm nhớ giữ nguyên tốc độ.', 'C3C|C2CC|C3C|C2z2|CCCC|C3C|CCC2|C4'],
      ['2/4', 92, 'Về đích', 'Ô bốn và ô năm là hai lần chấm dôi liền nhau, dễ cuốn nhanh. Đếm chữ "hai" thật rõ.', 'C2CC|C3C|CzCC|C3C|C3C|CCCz|C3C|C4']
    ],
    4: [
      ['3/4', 80, 'Ba phách một ô nhịp', 'Mạnh, nhẹ, nhẹ. Nhấn phách một, hai phách sau thả lỏng tay.', 'C2C2C2|C6|C2C2C2|C6'],
      ['3/4', 84, 'Trắng và đen đổi chỗ', 'Ô hai có nốt trắng bắt đầu ở phách hai. Vẫn phải thấy phách một mạnh.', 'C4C2|C2C4|C4C2|C6'],
      ['3/4', 80, 'Dấu lặng và chấm dôi', 'Ô một nghỉ ở phách hai, như bước hụt một nhịp valse. Đếm tiếp, đừng dừng.', 'C2z2C2|C4z2|C3CC2|C4z2'],
      ['3/4', 84, 'Nghe và gõ lại', 'Tìm phách một trước. Biết ô nhịp bắt đầu ở đâu thì nhớ câu dễ gấp đôi.', 'C4C2|C6;C2CCC2|C4C2;C3CC2|C4z2;C2C2CC|C6'],
      ['3/4', 88, 'Câu bốn ô nhịp', 'Ô một dồn nốt về cuối ô nhịp. Giữ phách ba không chạy nhanh.', 'C2CCCC|C4C2|C3CC2|C6'],
      ['3/4', 76, 'Hai tay', 'Tay trái gõ đủ ba phách, gõ phách một nặng hơn để nghe ra nhịp ba.', 'C4C2|C2CCC2|C3CC2|C6||C2C2C2|C2C2C2|C2C2C2|C2C2C2'],
      ['3/4', 92, 'Đoạn tám ô nhịp', 'Câu hai đi theo khuôn câu một nhưng dày nốt hơn ở ô năm và ô bảy.', 'C2CCC2|C4C2|C3CC2|C4z2|C2CCCC|C4C2|C3CCC|C6'],
      ['3/4', 100, 'Về đích: nhịp lấy đà', 'Bài vào từ phách ba. Đếm "một, hai", rồi gõ; ô cuối chỉ còn hai phách để bù lại.', 'x4C2|C2CCC2|C4C2|C3CC2|C4C2|CCCCC2|C3CC2|C4x2']
    ],
    5: [
      ['2/4', 80, 'Gõ gọn với lặng đơn', 'Từng nốt gõ gọn rồi nhấc tay. Khoảng im phải dài bằng khoảng gõ.', 'CzCz|CCC2|CzCC|C4'],
      ['3/4', 84, 'Móc đơn đi vòng quanh ô nhịp', 'Nhóm móc đơn lần lượt ở phách hai, phách một, phách ba. Đọc thầm vị trí trước khi gõ.', 'C2CCC2|CCC2C2|C2C2CC|C6'],
      ['2/4', 80, 'Nghỉ đúng chỗ', 'Cả bốn ô đều có dấu lặng, mỗi ô một kiểu. Tay nghỉ, chân vẫn đếm.', 'C2Cz|CCCz|CzCz|C2z2'],
      ['2/4', 84, 'Nghe và gõ lại', 'Câu một có nốt chấm dôi, ba câu còn lại không có. Nghe kỹ khoảng chờ.', 'C3C|CzCz;CzCC|C2C2;CCCz|C4;C2CC|CCCz'],
      ['4/4', 88, 'Làm quen nhịp 4/4', 'Bốn phách: mạnh, nhẹ, mạnh vừa, nhẹ. Chia đôi ô nhịp để dễ đọc.', 'C2CCC2C2|C4C2z2|C3CC2C2|C8'],
      ['2/4', 69, 'Hai tay: tay trái thưa', 'Tay trái chỉ gõ phách mạnh ở hai ô đầu. Phần giữa ô tự đếm lấy.', 'CCC2|C3C|CCCC|C4||C4|C4|C2C2|C4'],
      ['3/4', 92, 'Đoạn tám ô nhịp', 'Ô năm, ô sáu nhắc lại hai ô đầu. Đến ô bảy thì khác, đừng gõ theo quán tính.', 'C2C2CC|C3CC2|CCCCC2|C4z2|C2C2CC|C3CC2|C2CCCC|C6'],
      ['4/4', 96, 'Về đích', 'Ô hai nghỉ ở phách hai và phách bốn. Nhấn nhẹ phách ba để không lạc.', 'C3CC2CC|C2z2C2z2|CCCCC2C2|C4z2C2|C3CC2CC|CCC2C2z2|CCCCCCC2|C8']
    ],
    6: [
      ['4/4', 84, 'Tròn, trắng, đen', 'Nốt tròn ngân đủ bốn phách. Đếm hết "bốn" mới được sang ô mới.', 'C2C2C2C2|C4C4|C2C2C4|C8'],
      ['4/4', 88, 'Móc đơn ở từng phách', 'Móc đơn chuyển dần từ phách một đến phách ba. Giữ bốn phách đều tăm tắp.', 'CCC2C2C2|C2CCC2C2|C2C2CCC2|C4C4'],
      ['4/4', 88, 'Dấu lặng trong 4/4', 'Ô hai và ô ba nghỉ đúng phách ba, phách mạnh vừa. Đếm to "ba" để khỏi gõ nhầm.', 'C2z2C2z2|C2C2z2C2|CCC2z2CC|C4z4'],
      ['4/4', 88, 'Nghe và gõ lại', 'Câu nhạc dài hơn. Nhớ theo từng nửa ô nhịp: hai phách đầu, hai phách sau.', 'C2C2CCC2|C8;C3CC2C2|C4C4;C2CCC2CC|C4z4;C4C2C2|C6z2'],
      ['4/4', 92, 'Câu bốn ô nhịp', 'Ô ba: chấm dôi rồi năm móc đơn liền. Đếm "ba và bốn và" cho đều.', 'C3CC4|C2CCC2C2|C3CCCCC|C6z2'],
      ['4/4', 72, 'Hai tay', 'Tay trái gõ phách một và ba, tới ô ba thì gõ đủ bốn phách.', 'C4C2C2|CCC2CCC2|C3CC2CC|C8||C4C4|C4C4|C2C2C2C2|C4C4'],
      ['4/4', 96, 'Đoạn tám ô nhịp', 'Câu hai dùng nhiều nốt chấm dôi hơn. Nhìn lướt cả đoạn một lần trước khi vào.', 'C2C2C2CC|C4C4|CCCCC2C2|C6z2|C3CC2C2|C3CC2CC|CCC2CCC2|C8'],
      ['4/4', 104, 'Về đích: lấy đà hai móc đơn', 'Vào bằng hai móc đơn ở phách bốn. Đếm "một hai ba" rồi gõ "bốn và".', 'x6CC|C2C2C3C|CCC2C4|C2z2C2CC|C4z2CC|C2C2C3C|CCCCC2CC|C3CC2C2|C6x2']
    ],
    7: [
      ['2/4', 76, 'Dấu nối qua vạch nhịp', 'Hai nốt có dấu nối chỉ gõ một lần. Sang ô mới phách một im, nhưng vẫn đang ngân.', 'C2C2-|C2C2|C2CC-|CCC2'],
      ['3/4', 84, 'Dấu nối trong nhịp ba', 'Nốt nối từ phách ba sang phách một. Đếm to "một" của ô sau để không vào sớm.', 'C4C2-|C2C2C2|C3CC2|C6'],
      ['4/4', 84, 'Chấm dôi và dấu lặng', 'Ô ba: chấm dôi, ba móc đơn rồi nghỉ. Cắt gọn trước dấu lặng.', 'C3CC2z2|C2z2C3C|C3CCCz2|C4z4'],
      ['2/4', 80, 'Nghe và gõ lại', 'Hai câu cuối có dấu nối qua vạch nhịp: nghe như phách một bị bỏ trống.', 'C2CC|C3C;C3C|C2z2;C2C2-|C2C2;CCCC-|CCC2'],
      ['4/4', 88, 'Câu bốn ô nhịp', 'Chấm dôi lần này nằm ở nửa sau ô một. Tìm phách ba rồi mới ngân.', 'C4C3C|C2CCC4|C3CC2C2|C8'],
      ['3/4', 76, 'Hai tay: nhịp valse', 'Tay trái chỉ gõ phách một, riêng ô ba gõ đủ ba phách.', 'C3CC2|C2CCCC|C3CC2|C6||C2z4|C2z4|C2C2C2|C2z4'],
      ['2/4', 88, 'Đoạn tám ô nhịp', 'Cuối ô bốn có dấu nối sang câu hai, nên không được nghỉ ở giữa đoạn.', 'C2C2|C3C|CCCC|C2C2-|C2CC|C3C|CCC2|C4'],
      ['4/4', 96, 'Về đích', 'Nốt cuối ô bốn ngân sang ô năm. Hai câu dính liền, chuẩn bị hơi thật dài.', 'C3CC2C2|CCCCC4|C2C2C3C|C4z2C2-|C2CCC3C|CCC2C4|C3CCCCC|C8']
    ],
    8: [
      ['2/4', 80, 'Lấy đà một phách', 'Vào ở phách hai. Đếm "một" trong đầu rồi gõ hai móc đơn nhẹ, rơi mạnh vào ô sau.', 'x2CC|C2C2|C2CC|C2C2|C2x2'],
      ['3/4', 84, 'Lấy đà trong nhịp ba', 'Nốt lấy đà nhẹ, nốt phách một mạnh. Hát cũng vậy: nhấn chữ sau vạch nhịp.', 'x4C2|C4C2|C2CCC2|C4C2|C4x2'],
      ['2/4', 80, 'Lấy đà nửa phách', 'Chỉ một móc đơn trước vạch nhịp. Đếm "một và hai", gõ vào chữ "và" cuối.', 'x3C|C2CC|C2zC|C2CC|C3x'],
      ['2/4', 80, 'Nghe và gõ lại', 'Câu một và câu bốn có nốt rơi sau dấu lặng đơn. Nghe khoảng hẫng ở phách hai.', 'C2zC|C2C2;CCCC|C2C2;CCCz|C2C2;C2zC|CCC2'],
      ['4/4', 88, 'Câu bốn ô có lấy đà', 'Phần lấy đà và ô cuối cộng lại đủ bốn phách. Ngân nốt cuối đủ ba phách rồi dừng.', 'x6CC|C2C2C3C|C2C2C2CC|C2C2C3C|C6x2'],
      ['2/4', 69, 'Hai tay', 'Tay trái gõ phách hai, tay phải gõ ngay sau đó nửa phách. Hai tay so le nhau.', 'C2zC|C2zC|CCCC|C4||C2C2|C2C2|C2C2|C2C2'],
      ['3/4', 92, 'Đoạn dài có lấy đà', 'Câu hai cũng lấy đà ở phách ba, giống hệt lúc vào bài. Nốt lấy đà luôn gõ nhẹ.', 'x4CC|C2C2CC|C4CC|C3CC2|C4CC|C2C2CC|C3CC2|CCC2C2|C4x2'],
      ['2/4', 96, 'Về đích', 'Ba lần dấu lặng đơn đứng trước nốt nhẹ. Thả lỏng cổ tay, đừng gõ bù vào chỗ lặng.', 'x3C|C2zC|CCCC|C3C|C2zC|C2zC|CCCC|CCC2|C3x']
    ],
    9: [
      ['3/4', 80, 'Chấm dôi ở phách hai', 'Nốt chấm dôi không còn ở phách một. Nhấn phách một rồi ngân từ phách hai.', 'C2C3C|C2C2C2|C2C3C|C6'],
      ['4/4', 84, 'Chấm dôi hai nửa ô nhịp', 'Ô một chấm dôi ở nửa sau, ô hai ở nửa đầu. Lấy phách ba làm mốc.', 'C4C3C|C3CC4|C2C2C3C|C8'],
      ['3/4', 84, 'Dấu lặng ở phách mạnh', 'Ô hai nghỉ phách một. Tự đếm "một" thật rõ trong đầu.', 'C3CC2|z2C2CC|C2C3C|C4z2'],
      ['3/4', 84, 'Nghe và gõ lại', 'Tìm xem nốt dài nhất nằm ở phách nào, rồi mới nhớ các nốt còn lại.', 'C2C3C|C6;C3CC2|C2C4;C2CCC2|C2C3C;C2C4|C6'],
      ['2/4', 84, 'Dấu nối sau chấm dôi', 'Nốt móc đơn cuối ô nối sang ô sau. Gõ sớm nửa phách rồi giữ yên.', 'C3C-|C2CC|C3C-|C4'],
      ['4/4', 72, 'Hai tay', 'Tay trái gõ đủ bốn phách, tay phải có chấm dôi ở ô một và ô ba. Ô cuối hai tay cùng ngân.', 'C3CC2CC|C2C2C4|C4C3C|C8||C2C2C2C2|C2C2C2C2|C2C2C2C2|C8'],
      ['3/4', 92, 'Đoạn tám ô nhịp', 'Ô năm giống ô một, ô bảy gần giống ô ba. Khác nhau ở phách cuối.', 'C2C3C|C2CCC2|C3CC2|C4z2|C2C3C|CCCCC2|C3CCC|C6'],
      ['4/4', 100, 'Về đích', 'Hai lần chấm dôi trong một ô nhịp. Đọc thầm "ta-i ti" hai lần cho thật đều.', 'C3CC3C|CCC2C4|C2CCC3C|C4z2CC|C3CC3C|C2C2C4-|C2CCC3C|C8']
    ],
    10: [
      ['2/4', 60, 'Bốn nốt móc kép', 'Một phách chia làm bốn. Đọc "ti-ri-ti-ri", hai chữ "ti" rơi đúng chỗ móc đơn.', 'C2C/C/C/C/|C2C2|C/C/C/C/C2|C4'],
      ['2/4', 63, 'Kép sau', 'Một móc đơn rồi hai móc kép: "ti ti-ri". Nốt đầu dài gấp đôi, đừng gõ ba nốt đều nhau.', 'CC/C/C2|CC/C/CC|CC/C/CC/C/|C4'],
      ['2/4', 63, 'Kép trước', 'Hai móc kép rồi một móc đơn: "ti-ri ti". Hai nốt đầu nhanh, nốt thứ ba nghỉ lại.', 'C/C/CC2|C/C/CCC|C/C/CC/C/C|C4'],
      ['2/4', 66, 'Nghe và gõ lại', 'Bốn câu dùng bốn hình khác nhau. Hỏi mình: nhanh ở đầu phách hay cuối phách?', 'C/C/C/C/C2|C4;CC/C/CC|C2C2;C/C/CC/C/C|C2z2;C3/C/C2|CCC2'],
      ['2/4', 63, 'Móc giật', 'Móc đơn chấm dôi, móc kép: "tim-ri". Nốt kép rất ngắn, dính sang nốt sau như bước nhảy.', 'C3/C/C2|C3/C/CC|C3/C/C3/C/|C4'],
      ['2/4', 56, 'Hai tay', 'Tay trái giữ phách, tay phải đổi hình ở từng ô. Tập từng ô rồi mới ghép.', 'CC/C/C2|C/C/C/C/CC|C3/C/CC|C4||C2C2|C2C2|C2C2|C2C2'],
      ['3/8', 66, 'Nhịp 3/8', 'Ba móc đơn một ô, nhấn móc đơn đầu. Nốt kép chia đôi một móc đơn.', 'CCC|C2C|CC/C/C|C3|C/C/CC|C2C|CCC/C/|C3'],
      ['2/4', 72, 'Về đích', 'Đủ cả bốn hình móc kép. Đọc âm tiết một lượt thật chậm trước khi gõ.', 'C3/C/CC/C/|C/C/CC2|CC/C/C/C/C/C/|C2Cz|C3/C/CC/C/|CCC/C/C|C/C/C/C/C3/C/|C4']
    ],
    11: [
      ['2/4', 63, 'Chùm ba', 'Ba nốt chia đều một phách: "tri-o-la". Đừng gõ thành "kép trước" hay "kép sau".', 'C2(3CCC|C2C2|(3CCCC2|C4'],
      ['2/4', 63, 'Hai nốt hay ba nốt', 'Phách chia đôi rồi chia ba ngay sau đó. Tốc độ phách giữ nguyên, chỉ số nốt thay đổi.', 'CC(3CCC|CCC2|(3CCCCC|C4'],
      ['2/4', 66, 'Đảo phách', 'Móc đơn, đen, móc đơn: "ti ta ti". Nhấn vào nốt đen ở giữa, dù nó không rơi vào đầu phách.', 'CC2C|C2C2|CC2C|C4'],
      ['2/4', 69, 'Nghe và gõ lại', 'Hai câu có đảo phách, hai câu có chùm ba. Nghe chỗ nhấn để phân biệt.', 'C2(3CCC|C4;CC2C|C2C2;(3CCC(3CCC|C2z2;CC2C|CCC2'],
      ['3/4', 76, 'Đảo phách trong nhịp ba', 'Ô một đảo phách ở phách hai và ba, ô ba ở phách một và hai.', 'C2CC2C|C2C2C2|CC2CC2|C6'],
      ['2/4', 58, 'Hai tay', 'Tay trái gõ phách hai đúng lúc tay phải đang ngân nốt đen. Hai tay không cùng gõ ở đó.', 'CC2C|CC2C|(3CCCC2|C4||C2C2|C2C2|C2C2|C2C2'],
      ['4/4', 76, 'Đoạn tám ô nhịp', 'Đoạn này trộn chùm ba, đảo phách và móc kép. Đánh dấu những ô có đảo phách trước.', 'C2CCC2(3CCC|CC2CC4|C3/C/C2(3CCCC2|C4z2C2|CC2CCC2C|C/C/CC2C2(3CCC|CC2C(3CCCC2|C8'],
      ['2/4', 76, 'Về đích', 'Mỗi ô một hình khác. Giữ phách bằng chân, tay chỉ việc rơi vào.', 'CC2C|C/C/C/C/C2|(3CCCCC|CC2C|C3/C/(3CCC|CC/C/C2|CC2C|C4']
    ],
    12: [
      ['2/4', 63, 'Đen chấm dôi, hai móc kép', 'Hai nốt kép nằm ở nửa sau phách hai. Đếm "một và hai", rồi "ti-ri" thật nhẹ.', 'C3C/C/|C2C2|C3C/C/|C4'],
      ['2/4', 63, 'Dấu nối rồi hai móc kép', 'Viết khác bài trước nhưng gõ giống hệt. Móc đơn nối vào nốt đen nên không gõ lại.', 'C2-CC/C/|C2C2|C2-CC/C/|C4'],
      ['2/4', 63, 'Lặng móc kép', 'Móc đơn, lặng kép, móc kép: giống móc giật nhưng có khoảng hở ở giữa. Gõ xong nhấc tay ngay.', 'Cz/C/C2|Cz/C/CC|Cz/C/Cz/C/|C4'],
      ['2/4', 66, 'Nghe và gõ lại', 'Câu một và câu ba giống nhau ở ô đầu, khác nhau ở ô hai. Nhớ ô hai trước.', 'C3C/C/|C4;CC/C/C3/C/|C2C2;C2-CC/C/|CCC2;CC2C|C/C/CC2'],
      ['3/4', 72, 'Câu bốn ô nhịp 3/4', 'Ô ba có hai lần móc giật liền nhau. Giữ nốt kép ngắn cả hai lần.', 'C3C/C/C2|CC/C/C2C2|C3/C/C3/C/C2|C6'],
      ['2/4', 56, 'Hai tay', 'Tay trái gõ phách hai trong lúc tay phải đang ngân. Hai nốt kép vào ngay sau đó.', 'C3C/C/|C3C/C/|CC/C/C/C/C|C4||C2C2|C2C2|C2C2|C4'],
      ['3/8', 69, 'Đoạn tám ô nhịp 3/8', 'Đếm theo móc đơn "một hai ba". Ô bảy có bốn nốt kép liền rồi một móc đơn.', 'C2C/C/|CCC|C3/C/C|C2z|C2C/C/|CC/C/C|C/C/C/C/C|C3'],
      ['2/4', 76, 'Về đích: lấy đà móc giật', 'Vào bằng "tim-ri" ở phách hai, giống cách vào của bài Cò lả và Buông áo em ra trong chặng này.', 'x2C3/C/|C3C/C/|CC/C/CC|CC2C|C2C3/C/|C3C/C/|C/C/C/C/CC/C/|CC2C|C2x2']
    ],
    13: [
      ['6/8', 60, 'Nhịp 6/8: hai phách lớn', 'Đếm sáu móc đơn nhưng cảm nhận hai phách lớn: MỘT hai ba BỐN năm sáu.', 'C3C3|CCCCCC|C3C3|C6'],
      ['6/8', 60, 'Đen rồi móc đơn', 'Dài, ngắn, dài, ngắn như bước chân nhún. Nốt đen gấp đôi móc đơn.', 'C2CC2C|CCCC3|C2CCCC|C6'],
      ['2/4', 60, 'Đảo phách móc kép', 'Kép, đơn, kép trong một phách: "ti ta ti" thu nhỏ. Tập chậm bằng nửa tốc độ trước.', 'C/CC/C2|C/CC/CC|C/CC/C/CC/|C4'],
      ['2/4', 63, 'Nghe và gõ lại', 'Câu hai và câu bốn: móc đơn rồi đen chấm dôi, nhấn vào nốt dài.', 'C/CC/C2|C4;CC3|C2C2;CC2C|C/CC/C2;CC3|CCC2'],
      ['4/4', 72, 'Đảo phách với chấm dôi', 'Nốt thứ hai của ô một dài hơn hẳn nốt đầu. Vào nhanh rồi giữ.', 'CC3C4|C2CCCC3|CC2CC2C2|C6z2'],
      ['6/8', 54, 'Hai tay trong 6/8', 'Tay trái gõ hai phách lớn. Tay phải chia ba trong mỗi phách.', 'C2CC2C|CCCCCC|C2CCCC|C6||C3C3|C3C3|C3C3|C3C3'],
      ['6/8', 63, 'Đoạn tám ô nhịp 6/8', 'Ô bốn nghỉ trọn phách lớn thứ hai. Ô bảy mở đầu bằng "tim-ri-ti".', 'C2CC2C|CCCC2C|C2CC3|C3z3|CCCC2C|C2CCCC|C3/C/CC2C|C6'],
      ['2/4', 72, 'Về đích', 'Ba kiểu đảo phách trong một bài. Phách nền phải thật chắc, bật tiếng nhịp nền lên nếu cần.', 'C/CC/CC|CC3|C/CC/C/CC/|C2z2|CC2C|C/CC/CC/C/|CC3|C4']
    ],
    14: [
      ['2/4', 66, 'Nghịch phách', 'Đầu phách là dấu lặng, gõ vào chữ "và". Chân đạp xuống khi tay nhấc lên.', 'zCzC|CCC2|zCzC|C4'],
      ['2/4', 69, 'Lặng đầu ô nhịp', 'Phách một chỉ hẫng nửa phách. Hít nhẹ ở dấu lặng rồi vào.', 'zCCC|C2C2|zCCz|C4'],
      ['2/4', 72, 'Đảo phách qua vạch nhịp', 'Móc đơn cuối ô nối sang ô sau, nên phách một không gõ. Đếm to "một" để khỏi trượt.', 'CCCC-|CCC2|CC2C-|CCC2'],
      ['2/4', 72, 'Nghe và gõ lại', 'Ba câu bắt đầu bằng dấu lặng đơn. Đợi phách một qua rồi mới vào.', 'zCzC|C2C2;zCCC|C4;CC2C-|C2C2;zCC2|CCC2'],
      ['4/4', 80, 'Câu bốn ô nhịp 4/4', 'Ô hai vào sau dấu lặng, ô ba đảo phách. Nhấn nhẹ phách ba làm mốc.', 'C3CC2C2|zCCCC4|CC2CCCCC|C6z2'],
      ['2/4', 60, 'Hai tay so le', 'Tay trái gõ phách, tay phải gõ giữa phách. Nghe như một tay chạy đuổi tay kia.', 'zCzC|zCzC|CCCC|C4||C2C2|C2C2|C2C2|C4'],
      ['3/4', 84, 'Đoạn tám ô nhịp 3/4', 'Có dấu lặng đơn ở ô một, ô bốn và ô sáu. Khoanh ba chỗ đó trước khi gõ.', 'C2zCC2|CC2CC2|(3CCCC2C2|C4zC|CC2CC2|zCCCC2|C2(3CCCC2|C6'],
      ['2/4', 84, 'Về đích', 'Nghịch phách, đảo phách, chùm ba và móc kép cùng lúc. Gõ chậm cho sạch rồi tăng dần.', 'zCzC|C/C/CCC|CC2C-|CCC2|zCC/C/C|(3CCCCC|CC2C|C4']
    ],
    15: [
      ['2/4', 72, 'Ôn các hình móc kép', 'Bốn hình móc kép trong ba ô. Gọi tên từng hình trước khi gõ.', 'C/C/CCC/C/|C3/C/C/CC/|CC/C/C/C/C|C2z2'],
      ['6/8', 60, 'Móc kép trong 6/8', 'Một móc đơn chia đôi thành hai móc kép. Hai phách lớn vẫn đứng yên.', 'C3/C/CC2C|CC/C/CCCC|C2C/C/CCC|C6'],
      ['3/4', 88, 'Lặng và đảo phách', 'Ba ô đầu là ba kiểu khác nhau. Đếm đủ ba phách, đừng để thành nhịp hai.', 'zCCCC2|CC2CC2|C2zCCC|C4z2'],
      ['2/4', 76, 'Nghe và gõ lại, cỡ đề thi', 'Tự đặt luật cho mình: mỗi câu nghe tối đa ba lần.', 'C/CC/CC|CC3;zCC/C/C|C2C2;(3CCCCC/C/|C4;CC2C-|CC/C/C2'],
      ['4/4', 84, 'Câu bốn ô nhịp, cỡ đề thi', 'Nhìn bài 30 giây, đọc âm tiết một lượt rồi gõ một lần.', 'C3C/C/C2(3CCC|CC2CCC2C|zCCCC3/C/C2|C6z2'],
      ['2/4', 63, 'Hai tay với âm hình cố định', 'Tay trái lặp "ta ti-ti", tay phải đổi hình. Tay trái phải tự chạy được mới ghép.', 'CC2C|C/C/C/C/CC|(3CCCC2|C4||C2CC|C2CC|C2C2|C4'],
      ['6/8', 66, 'Đoạn tám ô nhịp 6/8', 'Ô ba là ô khó nhất: "tim-ri-ti ti-ri-ti-ti". Luyện riêng ô đó trước.', 'C2CCCC|C2CC2C|C3/C/CC/C/CC|C3z2C|C2CCCC|CCCC2C|C/C/CCC3|C6'],
      ['4/4', 92, 'Về đích: bài tổng hợp', 'Gần đủ các hình đã học trong một bài. Đạt 8 điểm ở đúng tốc độ rồi hãy sang Thi thử.', 'C3CC/C/CC2|zCCCCC2C|C2(3CCCC3/C/C2|C4z2CC/C/|C3CCC/C/C2|CC2CC/CC/C2|(3CCC(3CCCC2C2|C8']
    ]
  };
  const N = { l: 6, a: 0, o: 4 }, hit = s => { const a = G.parseABC(s, 0); a.ev.forEach(e => { if (!e.r) e.n = { ...N }; }); return a; };
  // bài: {id, lv, k, name, tip, meter, bpm, bars, ev, ev2?, parts? (bốn câu nghe và gõ lại)}
  G.RX = {}; G.rhySet = lv => D[lv].map((_, i) => G.RX[lv + '.' + (i + 1)]);
  const add = E => Object.entries(E).forEach(([lv, L]) => { D[lv] = L; L.forEach(([meter, bpm, name, tip, s], i) => {
    const base = { sig: 0, mode: 'maj', clef: 'sol', meter, bpm, lv: +lv, k: i + 1, id: 'tt:' + lv + '.' + (i + 1), name, tip, rx: true }, mk = x => { const [r, l] = x.split('||'), a = hit(r), b = l ? hit(l) : null; return { ...base, ev: a.ev, ev2: b && b.ev, bars: a.bars.length, sums: a.bars.concat(b ? b.bars : []) }; };
    const P = s.split(';').map(mk); G.RX[lv + '.' + (i + 1)] = P.length > 1 ? { ...P[0], parts: P, bars: 2, sums: P.flatMap(p => p.sums) } : P[0];
  }); });
  add(D); G.addRX = add; // các chặng dấu hóa thêm bài từ dauhoa.js
})(typeof window !== 'undefined' ? window : globalThis);
