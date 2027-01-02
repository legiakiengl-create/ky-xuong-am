# Ký Xướng Âm

App luyện thi nhạc viện bằng tiếng Việt, chạy ngay trong trình duyệt. Thầy Jazz Kin dẫn người học qua 26 chặng, 104 buổi: nhạc lý, tiết tấu, xướng âm, thẩm âm, ghi âm, rồi thi thử. Đủ các hóa biểu từ không dấu tới 7 dấu thăng và 7 dấu giáng, cả giọng trưởng lẫn giọng thứ.

- 650 bài xướng âm, hát vào micro và được chấm từng nốt: 525 bài chép từ sách, 125 bài đổi hóa biểu để đủ bài cho các giọng nhiều dấu
- 1.136 câu nhạc và đoạn nhạc thẩm âm dài 2, 4, 8 ô nhịp, có bản nhạc đối chứng
- 208 bài tiết tấu, gõ theo máy đếm nhịp: mỗi nốt một cái, nốt dài thì để máy đếm cho đủ phách
- 260 đề thẩm âm, 260 câu nhạc lý, lịch học theo ngày thi
- Tìm bài theo chặng hoặc theo số dấu hóa
- Đăng nhập bằng Google, tiến độ tự sao lưu và đồng bộ giữa các máy
- Mục Giáo trình: đọc trọn năm cuốn sách ngay trong app, bấm vào bài in trên trang để nghe mẫu hoặc tập
- Hình trang sách in đi kèm từng bài

## Chạy trên máy

App chỉ gồm các tệp tĩnh, không cần cài thư viện. Mở thư mục này bằng một máy chủ tĩnh bất kỳ, ví dụ:

```
python3 -m http.server 8000
```

Sau đó vào `http://localhost:8000`. Trình duyệt chỉ cho dùng micro ở `localhost` hoặc trang `https`.

## Đưa lên GitHub Pages

1. Tải mọi tệp trong thư mục này lên repo, sao cho `index.html` nằm ở ngoài cùng.
2. Vào **Settings**, chọn **Pages**. Ở mục **Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/(root)`, rồi bấm **Save**.
3. Đợi vài phút, app chạy ở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Đăng nhập và đồng bộ

Mọi kết quả lưu trong trình duyệt trước, nên mất mạng vẫn học được. Ai đăng nhập bằng Google thì tiến độ được gộp với bản trên Firestore mỗi khi có thay đổi; hai máy cùng học thì kết quả của cả hai đều được giữ. Không đăng nhập vẫn dùng đủ mọi bài.

Muốn dùng dự án Firebase khác:

1. Tạo dự án ở [Firebase Console](https://console.firebase.google.com), thêm một app web, rồi chép cấu hình vào `js/firebase-config.js`. Các giá trị này là thông tin định danh, không phải mật khẩu.
2. Vào **Authentication**, bật cách đăng nhập **Google**. Ở **Settings**, mục **Authorized domains**, thêm tên miền của trang, ví dụ `<tên-tài-khoản>.github.io`.
3. Tạo **Firestore Database**, mở thẻ **Rules**, dán nội dung tệp `firestore.rules` rồi bấm **Publish**. Luật này chỉ cho mỗi người đọc và ghi dữ liệu của chính mình.

Thiếu bước nào, app sẽ chỉ đúng trang cần sửa ngay dưới nút đăng nhập trong mục **Của em**.

Mỗi người là một tài liệu `hocvien/{uid}`, gồm tên đặt trong app, điểm, cài đặt và bài tự soạn. Giọng hát không gửi đi đâu. Bỏ trống `apiKey` thì phần đăng nhập tự ẩn.

## Micro và chấm giọng

- App lấy tiếng thô từ micro (tắt khử vọng và lọc ồn vì chúng bóp méo tiếng hát), tự lọc ù rồi dò cao độ 100 lần mỗi giây. Mọi ngưỡng so với chính giọng đang hát, nên hát nhỏ vẫn nhận được.
- Lúc chấm, app dò xem mỗi nốt thật ra được hát từ lúc nào tới lúc nào. Micro trễ hay hát chậm dần không làm sai điểm cao độ; phần nhịp chấm riêng.
- Bản nghe lại được đưa lên cùng một mức to, dù lúc thu to hay nhỏ. Tiếng hát chỉ nằm trên máy người học.
- Lúc hát, nút Dừng, mức tiếng và tên nốt nằm trên một thanh cao cố định ở mép màn hình, nên chữ đổi liên tục mà bản nhạc đứng yên. Trang chỉ cuộn khi sắp hết dòng đang thấy.
- Nghe không rõ thì vào **Của em**, phần **Micro**, bấm **Thử micro**.

## Mục Giáo trình và hình trang sách

Mục **Giáo trình** có đủ năm cuốn, 361 trang. Tên sách, danh sách trang và mục lục nằm trong `js/giaotrinh.js`; bài nào ở trang nào nằm trong `js/pages.js`. Hình để trong thư mục `sach/`:

| Tệp | Sách |
| --- | --- |
| `b001` – `b131` | *Đọc âm nhạc, Quyển 1*, 128 trang |
| `a01` – `a44` | *Giáo trình Xướng âm*, 44 trang |
| `d003` – `d195` | *Solfège des Solfèges*, ba tập, 189 trang, kèm tệp PDF từng tập |

Cả năm cuốn mở ra là xem được ngay. *Solfège des Solfèges* in năm 1891, đã hết bản quyền. Hai cuốn tiếng Việt còn bản quyền, chủ dự án đã xin phép sử dụng; ai muốn dùng lại hình thì xin phép tác giả.

## Bài đổi hóa biểu

Sách rất ít bài có 5, 6, 7 dấu hóa. App lấy bài của giọng cùng chỗ trên khuông rồi đổi hóa biểu: ví dụ bài Son trưởng (1 dấu thăng) thành Son giáng trưởng (6 dấu giáng). Nốt nằm nguyên chỗ, mọi âm lên hoặc xuống nửa cung, dấu hóa bất thường được viết lại cho đúng. Mỗi bài như vậy đều ghi rõ là đổi từ bài nào.

## Bài chép từ Danhauser

Các bài trong `js/songs3.js` do máy đọc từ bản quét rồi soát lại. Nốt hoa mỹ nhỏ, sắc thái và ô nghỉ dành cho đàn đệm được bỏ; đoạn có hai lần kết thì giữ lần sau. Thấy ô nào khác sách thì sửa thẳng chuỗi nốt của bài đó, ký hiệu ghi ở đầu `js/songs.js`.

## Gõ tiết tấu với máy đếm nhịp

- Máy đếm kêu một tiếng "tích" cho mỗi phách, tiếng đầu ô cao và vang hơn. Nhịp có số 8 ở dưới đếm theo móc đơn, 2/2 đếm theo nốt trắng, còn lại đếm theo nốt đen.
- Mỗi nốt gõ đúng một cái. Nốt tròn gõ một cái, máy đếm bốn tiếng. Gõ thừa một cái bị trừ bằng bỏ sót một nốt.
- Dưới khuông có số phách: số đậm và dấu chấm là chỗ gõ, số nhạt là phách chỉ có máy đếm. Gõ trúng thì nốt sáng lên ngay, gõ thừa thì hiện vòng rỗng màu đỏ.
- Mục **Máy đếm nhịp, âm lượng, tốc độ** ở cuối bài chỉnh độ to của máy đếm và tiếng trống, tốc độ, và cho tắt máy đếm trong bài để tự giữ phách.

## Máy đếm nhịp và âm lượng

Tiết tấu, Xướng âm, Thẩm âm, Ghi âm đều có mục **Máy đếm nhịp, âm lượng**: chỉnh riêng tiếng máy đếm với tiếng đàn hoặc tiếng trống, chọn máy đếm chạy suốt bài hay chỉ đếm vào. Mức âm lượng dùng chung cho cả app, chỉnh ở đâu cũng được, kể cả trong Của em. Âm lượng lưu riêng trên từng máy, không đồng bộ.

## Chỉnh tốc độ nghe

Thẩm âm và Ghi âm có ba mức Chậm, Vừa, Đúng tốc độ và một thanh kéo ngay dưới nút nghe, từ nửa tốc độ tới nhanh hơn một phần tư. Mức đang chọn được nhớ riêng cho từng phần và giữ nguyên khi sang bài khác. Nghe chậm vẫn được tính điểm. Thi thử luôn phát đúng tốc độ của đề.

## Các tệp chính

| Tệp | Nội dung |
| --- | --- |
| `js/levels.js`, `js/lessons.js` | 15 chặng đầu và 60 buổi học |
| `js/dauhoa.js` | 11 chặng từ 2 dấu giáng tới 7 dấu hóa, thứ tự các chặng, danh sách bài đổi hóa biểu |
| `js/songs.js`, `js/songs2.js` | Bài xướng âm chép từ hai giáo trình tiếng Việt |
| `js/songs3.js` | 131 bài chép từ *Solfège des Solfèges*, ba tập |
| `js/phrases.js` | Câu nhạc, đoạn nhạc thẩm âm soạn riêng cho app |
| `js/rhythm.js`, `js/quiz.js` | Bài tiết tấu và câu hỏi nhạc lý |
| `js/scoring.js` | Dò giọng hát theo bài, chấm điểm hát và gõ |
| `js/audio.js`, `js/drums.js` | Phát âm thanh, máy đếm nhịp, các bộ tiếng gõ |
| `js/view-rhythm.js` | Phần gõ tiết tấu |
| `js/samples.js`, `js/piano.js` | Tiếng trống, bộ gõ và piano thu thật |
| `js/notation.js` | Khắc bản nhạc |
| `js/view-*.js` | Từng trang của app; `js/view-dau.js` là phần Theo số dấu hóa |
| `js/voice.js`, `js/mic.js` | Nhận giọng hát từ micro, làm to bản nghe lại, thanh mức tiếng và phần Thử micro |
| `js/cloud.js`, `js/merge.js` | Đăng nhập, đồng bộ và gộp tiến độ giữa các máy |
| `js/firebase-config.js`, `firestore.rules` | Cấu hình Firebase và luật bảo vệ dữ liệu |
| `js/giaotrinh.js`, `js/view-sach.js` | Mục Giáo trình: kệ sách, mục lục, trang đọc |
| `js/book.js`, `js/pages.js`, `sach/` | Hình trang sách và vị trí từng bài trong trang |
| `src/style.css` | Bản gốc của giao diện |

`style.css` được dựng từ `src/style.css`. Sửa màu hay bố cục thì sửa trong `src/style.css`. Sửa bất kỳ tệp nào xong cũng chạy `node tools/css.js`: lệnh này dựng lại `style.css` và đóng dấu phiên bản vào `index.html`, để người học thấy bản mới ngay mà không bị lẫn tệp cũ trong bộ nhớ trình duyệt.

## Nguồn

- Bài xướng âm và hình trang sách lấy từ *Đọc âm nhạc, Quyển 1* (Nguyễn Minh Khôi) và *Giáo trình Xướng âm* (Trần Tiến Dũng). Chủ dự án đã xin phép sử dụng. Bản quyền hai giáo trình thuộc về tác giả.
- 131 bài và 189 trang sách lấy từ *Solfège des Solfèges*, Tập 1, 2, 3 (A. Danhauser, L. Lemoine, A. Lavignac; bản in 1891, đã hết bản quyền).
- Khắc nhạc bằng [VexFlow](https://github.com/0xfe/vexflow) 4.2.5, giấy phép MIT, dùng phông nốt nhạc Bravura (SIL Open Font License 1.1).
- Tiếng trống, bộ gõ và piano lấy từ [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums) và [VCSL](https://github.com/sgossner/VCSL), giấy phép CC0. Chi tiết trong `js/samples-LICENSE.txt`.
- Đăng nhập và lưu dữ liệu bằng [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) 13.5.1, giấy phép Apache 2.0 (`js/firebase-LICENSE.txt`), gói sẵn trong `js/firebase.js`.
- Phông chữ Baloo 2 và Be Vietnam Pro tải từ Google Fonts.
