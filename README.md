# Học Tiếng Anh 9 · Hà Nội

Ôn tiếng Anh lớp 9 theo *Global Success* và luyện thi vào lớp 10 Hà Nội. Bản đầu tiên có một đề tự biên soạn gồm **40 câu, 11 dạng bài** dựa trên cấu trúc hai mã đề 011 (2025) và 019 (2026). Đây không phải đề chính thức hay khóa học đủ 12 Unit.

## Làm bài

Địa chỉ GitHub Pages: [nana-learn.github.io/learn-english/](https://nana-learn.github.io/learn-english/)

Mở `web/index.html` trong trình duyệt, hoặc chạy từ thư mục gốc:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory web
```

Truy cập [localhost:8000](http://localhost:8000/). Học sinh có thể chuyển phần, lưu bài trên trình duyệt và nộp khi đã chọn đủ 40 đáp án. Sau khi chấm, mỗi phần hiện số câu đúng, giải thích bằng tiếng Việt và Unit cần ôn. 60 phút là thời gian gợi ý; trang không tự nộp bài.

## Soạn bài và kiểm tra

- [Bản đồ ôn thi Hà Nội](docs/hanoi.md): đối chiếu từng dạng câu giữa hai mã đề, gợi ý cách chữa và các lỗi nguồn cần kiểm tra.
- [Mục lục tài liệu trên máy](sources/README.md): 12 Unit, 4 bài ôn tập, bảng từ vựng, 16 chuyên đề ngữ pháp và 10 đề Hà Nội. Liên kết tới bản trích xuất chỉ dùng được trên máy có tài liệu.
- `web/paper.js`: nội dung đề luyện. Mỗi câu có đề bài, bốn lựa chọn, chữ cái đáp án và lời giải. Dùng `[ed]` để gạch chân một phần từ trong lựa chọn.
- `node scripts/check-site.mjs`: kiểm tra trang và cấu trúc đề, không cần cài gói npm.
- `python3 scripts/import-hanoi.py`: tạo lại Markdown và ảnh biển báo trong `sources/hanoi/` khi có đủ 10 PDF gốc và PyMuPDF. Không chạy khi chỉ muốn xem trang web.

## GitHub Pages

Trong **Settings → Pages → Build and deployment**, chọn nguồn **GitHub Actions**. Mỗi lần đẩy lên `main`, [workflow Pages](.github/workflows/pages.yml) kiểm tra đề rồi triển khai `web/`. Có thể chạy lại từ **Actions → Deploy GitHub Pages → Run workflow**.

**Chỉ phục vụ hoặc triển khai `web/`.** Không đưa PDF, ZIP, ảnh đề hay bản chép sách vào website. Website tĩnh không cần máy chủ ứng dụng, tài khoản hoặc kết nối với dịch vụ ngoài.
