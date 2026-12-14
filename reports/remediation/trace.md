# Truy vết ca trong lượt khắc phục

| Ca | Nguồn | Kịch bản | Chromium | Firefox | WebKit |
|---|---|---|---|---|---|
| A01 | EXE-01 | Email của tài khoản đang đăng nhập bị khóa | Đạt | Đạt | Đạt |
| A02 | EXE-02 | Lưu số điện thoại 10 chữ số bắt đầu bằng 0 | Thất bại | Thất bại | Thất bại |
| A03 | EXE-03 | Lưu số điện thoại 11 chữ số bắt đầu bằng 0 | Thất bại | Thất bại | Thất bại |
| A04 | EXE-04 | Lưu tên và địa chỉ dài một ký tự | Thất bại | Thất bại | Thất bại |
| A05 | EXE-05 | Lưu tên và địa chỉ dài 255 ký tự | Thất bại | Thất bại | Thất bại |
| A06 | EXE-06 | Chặn lưu khi để trống họ tên | Đạt | Đạt | Đạt |
| A07 | EXE-07 | Báo thiếu địa chỉ khi bỏ trống | Thất bại | Thất bại | Thất bại |
| A08 | EXE-08 | Chặn lưu tên và địa chỉ dài 256 ký tự | Thất bại | Thất bại | Thất bại |
| A09 | EXE-09 | Chặn lưu khi bỏ trống điện thoại | Đạt | Đạt | Đạt |
| A10 | EXE-10 | Từ chối số điện thoại 9 chữ số | Đạt | Đạt | Đạt |
| A11 | EXE-11 | Từ chối số điện thoại 12 chữ số | Đạt | Đạt | Đạt |
| A12 | EXE-12 | Từ chối số điện thoại bắt đầu bằng 1 | Thất bại | Thất bại | Thất bại |
| A13 | EXE-13 | Từ chối số điện thoại lẫn chữ cái | Đạt | Đạt | Đạt |
| A14 | Bổ sung từ FR-04 | Biểu mẫu hồ sơ không cung cấp thao tác đổi vai trò | Đạt | Đạt | Đạt |
| B06 | EXE-04 | Tạo đúng một đơn từ hai mặt hàng | Đạt | Đạt | Đạt |
| B07 | EXE-05 | Giỏ được dọn sau khi đặt thành công | Thất bại | Thất bại | Thất bại |
| B08 | EXE-06 | Đặt đơn chỉ có một sản phẩm | Đạt | Đạt | Đạt |
| B09 | EXE-13 (chuyển mục tiêu xác thực sang UI) | Khách quay lại đăng nhập khi tiến hành thanh toán | Đạt | Đạt | Đạt |
| B10 | EXE-07 (qua giỏ) | Giỏ trống không cho bắt đầu đặt hàng | Đạt | Đạt | Đạt |
| B11 | Bổ sung | Tổng đặt hàng cập nhật sau khi bỏ một sản phẩm | Đạt | Đạt | Đạt |
| B12 | Bổ sung | Đơn hiển thị trong lịch sử với số tiền đã xác nhận | Đạt | Đạt | Đạt |
| B13 | Bổ sung | Không tạo đơn hàng khi rời màn hình xác nhận | Đạt | Đạt | Đạt |
| B01 | EXE-01 | Tổng tiền từ giỏ hiển thị bằng đồng và chỉ đọc | Thất bại | Thất bại | Thất bại |
| B02 | EXE-02 | Liệt kê đúng hai sản phẩm cùng số lượng và thành tiền | Đạt | Đạt | Đạt |
| B03 | Bổ sung | Tính tổng khi một dòng hàng có số lượng hai | Đạt | Đạt | Đạt |
| B04 | EXE-01 | Trang xác nhận có đúng một tiêu đề cấp một mô tả việc đặt hàng | Thất bại | Thất bại | Thất bại |
| B05 | EXE-03 | Khách xem địa chỉ mặc định hoặc nhập địa chỉ giao hàng khi xác nhận | Thất bại | Thất bại | Thất bại |
| C01 | EXE-01 | Tạo mã phần trăm và đọc lại đủ thông tin | Đạt | Đạt | Đạt |
| C02 | EXE-02 | Tạo mã cố định cho đơn tối thiểu bằng không | Đạt | Đạt | Đạt |
| C03 | EXE-03 | Xóa mã vừa tạo và kiểm tra sau tải lại | Đạt | Đạt | Đạt |
| C04 | EXE-07 | Từ chối mã trùng và giữ nguyên bản ghi ban đầu | Thất bại | Thất bại | Thất bại |
| C05 | EXE-08 | Từ chối giá trị giảm bằng không | Thất bại | Thất bại | Thất bại |
| C06 | EXE-09 | Từ chối giá trị giảm âm | Thất bại | Thất bại | Thất bại |
| C07 | EXE-10 | Từ chối mức giảm 150 phần trăm theo thiết kế HW02 | Thất bại | Thất bại | Thất bại |
| C08 | EXE-11 | Từ chối giá trị đơn tối thiểu âm | Thất bại | Thất bại | Thất bại |
| C09 | EXE-12 | Từ chối giới hạn không lượt mỗi người | Đạt | Đạt | Đạt |
| C10 | Bổ sung | Chặn tạo khi thiếu mã | Đạt | Đạt | Đạt |
| C11 | Bổ sung | Chặn tạo khi thiếu giá trị giảm | Đạt | Đạt | Đạt |
| C12 | Bổ sung | Chặn tạo khi thiếu ngày hết hạn | Đạt | Đạt | Đạt |
