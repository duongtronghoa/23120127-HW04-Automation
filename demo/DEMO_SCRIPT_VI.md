# Lời thoại gợi ý

## 0:00–1:00
Em là Dương Trọng Hòa, mã sinh viên 23120127. Trong HW04 em làm việc với ba chức năng đã phân tích ở HW02 là hồ sơ, thanh toán và mã giảm giá. Đây là terminal đang chạy hai lệnh xác nhận phiên làm việc. Ba nhóm đều chạy trên EShop cục bộ.

## 1:00–2:15
Đây là cấu trúc dự án. Các hàng JSON có mã ca, dữ liệu và nguồn. Test runner tạo một ca cho từng hàng. Fixture tạo tài khoản riêng, dọn đơn và dữ liệu sau mỗi ca. Đặc tả cung cấp kết quả mong đợi. Ví dụ ở B06, danh sách hai sản phẩm dẫn tới một đơn và số tiền phải bằng tổng giỏ.

## 2:15–4:15
Em chạy B06 từ terminal. Trình duyệt mở trang sản phẩm, thêm vào giỏ và bấm xác nhận. Kịch bản đợi thông báo thành công rồi kiểm tra một bản ghi có đúng số tiền. Em chạy tiếp nhóm FR-08 trên Chromium, Firefox và WebKit. Khi một ca đỏ, có thể mở ảnh và assertion để xem khác biệt.

## 4:15–5:30
Đây là Playwright HTML Reporter. Dòng đầu có mã sinh viên và dấu thời gian ISO. Em mở B06 để xem từng bước, sau đó mở B07. Kịch bản đã đặt hàng thành công nhưng vẫn thấy sản phẩm khi bấm mở giỏ hàng.

## 5:30–6:45
Ở bản AI gốc INT-0002, phép so sánh dùng giá trị đọc từ trang trước khi cập nhật. Em đối chiếu commit a9d792f, trong đó fixture xác định giá trị ban đầu rồi kịch bản kiểm tra cả bộ dữ liệu sau tải lại. Điều này giúp phát hiện trang nạp sai ngay từ đầu và tránh lấy lỗi làm mốc.

## 6:45–8:00
Em mở thư mục Agent Skill và trình bày cách phiếu cấu hình nối JSON với bộ kiểm tra nghiệp vụ. Sau lệnh sinh mã em chạy cả chức năng FR-04. Em giải thích một ca đạt và một ca chưa đạt, rồi tổng kết kỹ năng dùng với chức năng khác cần thay adapter và dữ liệu.
