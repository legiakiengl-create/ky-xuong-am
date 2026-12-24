# Ký Xướng Âm

App luyện thi nhạc viện bằng tiếng Việt, chạy ngay trong trình duyệt. Thầy Jazz Kin dẫn người học qua 15 chặng, 60 buổi: nhạc lý, tiết tấu, xướng âm, thẩm âm, ghi âm, rồi thi thử.

- 394 bài xướng âm, hát vào micro và được chấm từng nốt
- 660 câu nhạc và đoạn nhạc thẩm âm dài 2, 4, 8 ô nhịp, có bản nhạc đối chứng
- 120 bài tiết tấu, gõ bằng tiếng trống jazz và woodblock thu thật
- 150 đề thẩm âm, 150 câu nhạc lý, lịch học theo ngày thi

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

Tiến độ học lưu trong trình duyệt của từng người. Muốn chuyển sang máy khác, vào mục **Của em**, bấm **Sao lưu**, rồi dán vào ô **Sao lưu** ở máy mới và bấm **Khôi phục**.

## Các tệp chính

| Tệp | Nội dung |
| --- | --- |
| `js/levels.js`, `js/lessons.js` | 15 chặng và 60 buổi học |
| `js/songs.js`, `js/songs2.js` | Bài xướng âm chép từ hai giáo trình |
| `js/phrases.js` | Câu nhạc, đoạn nhạc thẩm âm soạn riêng cho app |
| `js/rhythm.js`, `js/quiz.js` | Bài tiết tấu và câu hỏi nhạc lý |
| `js/scoring.js` | Nhận cao độ giọng hát, chấm điểm hát và gõ |
| `js/audio.js`, `js/drums.js` | Phát âm thanh, các bộ tiếng gõ |
| `js/samples.js`, `js/piano.js` | Tiếng trống, bộ gõ và piano thu thật |
| `js/notation.js` | Khắc bản nhạc |
| `js/view-*.js` | Từng trang của app |
| `src/style.css` | Bản gốc của giao diện |

`style.css` được dựng từ `src/style.css`. Sửa màu hay bố cục thì sửa trong `src/style.css`, rồi chạy `node tools/css.js`.

## Nguồn

- Bài xướng âm chép từ *Đọc âm nhạc, Quyển 1* (Nguyễn Minh Khôi) và *Giáo trình Xướng âm* (Trần Tiến Dũng). Chủ dự án đã xin phép sử dụng. Bản quyền hai giáo trình thuộc về tác giả.
- Khắc nhạc bằng [VexFlow](https://github.com/0xfe/vexflow) 4.2.5, giấy phép MIT, dùng phông nốt nhạc Bravura (SIL Open Font License 1.1).
- Tiếng trống, bộ gõ và piano lấy từ [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums) và [VCSL](https://github.com/sgossner/VCSL), giấy phép CC0. Chi tiết trong `js/samples-LICENSE.txt`.
- Phông chữ Baloo 2 và Be Vietnam Pro tải từ Google Fonts.
