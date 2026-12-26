# Học Tiếng Anh 9 · Hà Nội

Website tĩnh hỗ trợ học sinh lớp 9 học theo chủ đề *Global Success* và ôn thi vào lớp 10 Hà Nội. Bài học được biên soạn lại, không thay thế toàn văn sách giáo khoa.

- **Bài học:** 12 Unit và 4 Review. Từng Unit có giải thích bằng tiếng Việt, ví dụ, phát âm, đoạn nghe đọc, nhiệm vụ nói và viết, câu hỏi và liên kết ôn tập.
- **Ngữ pháp:** 16 chuyên đề, mỗi chuyên đề có ví dụ, lưu ý lỗi dễ mắc và bài tập vận dụng.
- **Từ vựng:** 266 mục từ theo Unit. Tra từ tiếng Anh hoặc tiếng Việt không dấu, nghe phát âm và luyện chọn nghĩa.
- **Thi vào 10:** 10 đề theo tài liệu Hà Nội (390 câu) và 1 đề tự biên soạn (40 câu). Có gợi ý theo dạng bài, giải thích từng câu và lưu riêng tiến độ từng đề.

## Chạy trên máy

Mở `web/index.html` hoặc chạy từ gốc dự án:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory web
```

Truy cập [localhost:8000](http://localhost:8000/). Có thể mở thẳng `#/unit-1`, `#/review-1`, `#/grammar-7`, `#/words/3`, `#/vocab-3`, `#/exams`, `#/2026-019` hoặc `#/practice`. Âm thanh dùng giọng tiếng Anh tổng hợp của trình duyệt, không phải bản ghi của nhà xuất bản. Nếu máy không có giọng đọc, mở văn bản trong bài.

## Cách chấm

Tiến độ và câu trả lời được lưu bằng `localStorage` theo từng bài trên trình duyệt hiện tại. Không cần tài khoản. Đề tự luyện cũ dùng lại khóa lưu trước đây. Khi còn thiếu câu bắt buộc, nút nộp bài đưa người học tới câu trống mà không hiện đáp án. Có thể làm lại sau khi xem kết quả. Thời gian chỉ là gợi ý.

Các đề được biên tập từ nguồn do Loigiaihay.com tổng hợp, không phải bản sao nguyên trang hay đáp án chính thức. Biển báo chuyển thành chữ hoặc kí hiệu; một số ngữ liệu, lỗi gõ, lựa chọn và cách diễn đạt đã được điều chỉnh. Xem [ghi chú đối chiếu](docs/hanoi.md).

- Điểm luyện tập theo tỉ lệ câu đúng trên số câu tính điểm. 10 câu thảo luận không bắt buộc, không chấm máy.
- Mã 119: 20 câu đầu mỗi câu 0,3 điểm, 10 câu sau mỗi câu 0,4 điểm.
- Đề 2019–2020 có 8 câu viết. Nhập câu trả lời rồi đối chiếu với câu mẫu. Chỉ báo số câu trắc nghiệm đúng, không quy đổi toàn đề sang thang 10.

## Dữ liệu và kiểm tra

- `web/course.js`, `grammar.js`, `words.js`: nội dung học và ôn. `web/exams.js`: bộ đề đã biên tập. `web/paper.js`: đề tự luyện ban đầu. `web/library.js`: danh mục, sinh lựa chọn từ vựng và quy tắc tính điểm. `web/app.js`: giao diện, điều hướng và lưu tiến độ.
- `node scripts/check-site.mjs`: kiểm tra dữ liệu, liên kết ôn tập, vị trí chỗ trống, điểm và khôi phục kết quả. Không cần npm hay PDF.
- [Mục lục nguồn trên máy](sources/README.md): liên kết tới các bản trích xuất chỉ dùng được trên máy có tài liệu. `python3 scripts/import-hanoi.py` cần 10 PDF gốc và PyMuPDF, chỉ tạo lại thư mục tra cứu `sources/hanoi/`, không ghi đè bản biên tập trong `web/`.

## GitHub Pages

[Trang dự án](https://nana-learn.github.io/learn-english/) · **Settings → Pages → Build and deployment → GitHub Actions**. Mỗi lần đẩy lên `main`, [workflow](.github/workflows/pages.yml) tạo bản triển khai riêng từ `web/`, gắn cùng mã phiên bản `?v=…` cho mọi tệp JS và CSS trong `index.html`, rồi kiểm tra bản này trước khi đăng. Mã thay đổi theo commit và lần chạy để trình duyệt không dùng nhầm tệp cũ. Không cần sửa phiên bản thủ công hoặc xóa tiến độ. Không đưa tệp PDF, ZIP, ảnh quét hoặc Markdown trích xuất vào `web/`.
