# Khung tài liệu tương tác

`1.js` là khung giao diện dùng chung cho mọi tài liệu do trợ lý OneAI tạo. File HTML của tài liệu chỉ chứa dữ liệu và một dòng gọi `1.js`.

- Sửa giao diện: sửa `nguon/goc.js`, `nguon/khung.css`, vào thư mục `nguon` chạy `python3 rap.py`.
- Mọi tài liệu đang gọi `1.js` sẽ đổi theo (Cloudflare lưu tạm tối đa 4 giờ). Không đổi tên khóa dữ liệu cũ. Thay đổi lớn, không tương thích thì tạo `2.js`.
- `index.html`: trang mở file hoặc dán mã khi trợ lý không tạo được file.
- `nguon/mau.json`: dữ liệu mẫu để thử.
