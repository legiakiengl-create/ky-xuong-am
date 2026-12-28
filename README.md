# Ký Xướng Âm

App luyện thi nhạc viện bằng tiếng Việt, chạy ngay trong trình duyệt. Thầy Jazz Kin dẫn người học qua 15 chặng, 60 buổi: nhạc lý, tiết tấu, xướng âm, thẩm âm, ghi âm, rồi thi thử.

- 394 bài xướng âm, hát vào micro và được chấm từng nốt
- 660 câu nhạc và đoạn nhạc thẩm âm dài 2, 4, 8 ô nhịp, có bản nhạc đối chứng
- 120 bài tiết tấu, gõ bằng tiếng trống jazz và woodblock thu thật
- 150 đề thẩm âm, 150 câu nhạc lý, lịch học theo ngày thi
- Đăng nhập bằng Google, tiến độ tự sao lưu và đồng bộ giữa các máy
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
- Nghe không rõ thì vào **Của em**, phần **Micro**, bấm **Thử micro**.

## Hình trang sách

Thư mục `sach/` chứa 148 trang của hai giáo trình, đã khóa bằng mã mở sách (AES-GCM) vì repo công khai còn sách thì có bản quyền. Người học nhập mã một lần trong app là xem được mọi trang. Mã không nằm trong repo này.

## Các tệp chính

| Tệp | Nội dung |
| --- | --- |
| `js/levels.js`, `js/lessons.js` | 15 chặng và 60 buổi học |
| `js/songs.js`, `js/songs2.js` | Bài xướng âm chép từ hai giáo trình |
| `js/phrases.js` | Câu nhạc, đoạn nhạc thẩm âm soạn riêng cho app |
| `js/rhythm.js`, `js/quiz.js` | Bài tiết tấu và câu hỏi nhạc lý |
| `js/scoring.js` | Dò giọng hát theo bài, chấm điểm hát và gõ |
| `js/audio.js`, `js/drums.js` | Phát âm thanh, các bộ tiếng gõ |
| `js/samples.js`, `js/piano.js` | Tiếng trống, bộ gõ và piano thu thật |
| `js/notation.js` | Khắc bản nhạc |
| `js/view-*.js` | Từng trang của app |
| `js/voice.js`, `js/mic.js` | Nhận giọng hát từ micro, làm to bản nghe lại, thanh mức tiếng và phần Thử micro |
| `js/cloud.js`, `js/merge.js` | Đăng nhập, đồng bộ và gộp tiến độ giữa các máy |
| `js/firebase-config.js`, `firestore.rules` | Cấu hình Firebase và luật bảo vệ dữ liệu |
| `js/book.js`, `js/pages.js`, `sach/` | Hình trang sách và vị trí từng bài trong trang |
| `src/style.css` | Bản gốc của giao diện |

`style.css` được dựng từ `src/style.css`. Sửa màu hay bố cục thì sửa trong `src/style.css`. Sửa bất kỳ tệp nào xong cũng chạy `node tools/css.js`: lệnh này dựng lại `style.css` và đóng dấu phiên bản vào `index.html`, để người học thấy bản mới ngay mà không bị lẫn tệp cũ trong bộ nhớ trình duyệt.

## Nguồn

- Bài xướng âm và hình trang sách lấy từ *Đọc âm nhạc, Quyển 1* (Nguyễn Minh Khôi) và *Giáo trình Xướng âm* (Trần Tiến Dũng). Chủ dự án đã xin phép sử dụng. Bản quyền hai giáo trình thuộc về tác giả.
- Khắc nhạc bằng [VexFlow](https://github.com/0xfe/vexflow) 4.2.5, giấy phép MIT, dùng phông nốt nhạc Bravura (SIL Open Font License 1.1).
- Tiếng trống, bộ gõ và piano lấy từ [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums) và [VCSL](https://github.com/sgossner/VCSL), giấy phép CC0. Chi tiết trong `js/samples-LICENSE.txt`.
- Đăng nhập và lưu dữ liệu bằng [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) 13.5.1, giấy phép Apache 2.0 (`js/firebase-LICENSE.txt`), gói sẵn trong `js/firebase.js`.
- Phông chữ Baloo 2 và Be Vietnam Pro tải từ Google Fonts.
