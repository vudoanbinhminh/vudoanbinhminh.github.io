# Khung tài liệu tương tác

`1.js` là khung giao diện dùng chung cho mọi tài liệu do trợ lý OneAI tạo. File HTML của tài liệu chỉ chứa dữ liệu và một dòng gọi `1.js`.

- Sửa giao diện: sửa `nguon/goc.js`, `nguon/khung.css`, vào thư mục `nguon` chạy `python3 rap.py`.
- Mọi tài liệu đang gọi `1.js` sẽ đổi theo (Cloudflare lưu tạm tối đa 4 giờ). Không đổi tên khóa dữ liệu cũ. Thay đổi lớn, không tương thích thì tạo `2.js`.
- `index.html`: chỉ chuyển hướng sang trang chính. Tạo và đăng tài liệu bắt buộc đăng nhập, không còn trang dán mã công khai.
- `nguon/mau.json`: dữ liệu mẫu để thử.

## Trang chia sẻ tailieu.vudoanbinhminh.id.vn

- `trang.js`: giao diện đăng nhập, danh sách, sửa và chia sẻ. Nguồn ở `nguon/trang-chia-se/trang.src.js`, đóng gói bằng `npx esbuild trang.src.js --bundle --minify --charset=utf8 --target=es2020 --outfile=trang.js` (cần gói `qrcode-generator`, giấy phép MIT).
- `nguon/trang-chia-se/worker.js`, `bang.sql`: máy chủ Cloudflare Worker và bảng D1. Mã bí mật nằm ở Cloudflare, không có trong kho này.
- Sửa `1.js` hoặc `trang.js` xong thì đổi `cau_hinh.giao_dien` trong D1 để trang chia sẻ nhận bản mới ngay.

## Lấy ảnh từ tài liệu gốc

`lay-anh.js` đọc Word, Excel, PowerPoint, PDF ngay trên máy người dùng, ghép ảnh vào bước theo nội dung (khóa `goc` của từng bước giúp khớp chính xác hơn), rồi đọc chữ trên ảnh để đặt mũi tên. Chỉ nạp khi bấm **Lấy ảnh từ tài liệu gốc**. Thư viện đi kèm ở `thu-vien/`.

Máy chủ chạy mỗi đêm: tài liệu dưới 10 người xem khác nhau trong 6 tháng thì ngừng chia sẻ, chỉ giữ mã.
