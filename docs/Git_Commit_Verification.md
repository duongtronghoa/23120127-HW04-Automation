# Xác minh commit kiểm thử

Chỉ đếm commit có thay đổi trong tests/*.spec.ts. Các commit bên dưới giữ nội dung và thời điểm thực của phiên, dùng email noreply của GitHub cho tác giả công khai.

| Mã commit | Ngày ISO | Tệp spec | Thay đổi và điều kiện tính |
|---|---|---|---|
| `e53173df` | 2026-12-14T09:20:43+07:00 | tests/checkout-flow.spec.ts, tests/checkout-summary.spec.ts, tests/coupons.spec.ts | Có. Khắc phục oracle HW04 và cài kỹ năng Playwright cấp dự án |
| `ceeb7b78` | 2026-12-12T20:42:34+07:00 | tests/coupons.spec.ts | Có. Xác minh đúng trường vi phạm ràng buộc trước khi kết luận mã bị chặn |
| `4f129591` | 2026-12-12T20:41:44+07:00 | tests/profile.spec.ts | Có. Sinh bộ ca hồ sơ từ kỹ năng dùng lại và adapter nghiệp vụ |
| `2e75a563` | 2026-12-12T20:40:38+07:00 | tests/coupons.spec.ts | Có. Tự động hóa quản lý mã giảm giá và các miền dữ liệu của biểu mẫu |
| `32fcf6b0` | 2026-12-12T20:40:19+07:00 | tests/checkout-flow.spec.ts | Có. Sửa định vị nút đăng nhập khách theo nhãn thực tế của EShop |
| `a9d792f4` | 2026-12-12T20:40:16+07:00 | tests/profile.spec.ts | Có. Đối chiếu hồ sơ ban đầu với fixture trước khi kiểm tra lưu bền |
| `a0135c5f` | 2026-12-12T20:39:47+07:00 | tests/checkout-flow.spec.ts | Có. Kiểm tra đặt hàng, lịch sử và các điểm thoát của luồng mua |
| `e7440f4d` | 2026-12-12T20:39:12+07:00 | tests/checkout-summary.spec.ts | Có. Kiểm tra dòng hàng, tổng tiền và cấu trúc màn hình xác nhận |
| `1f8556ef` | 2026-12-12T20:37:58+07:00 | tests/profile.spec.ts | Có. Chuyển các ca miền giá trị hồ sơ từ HW02 thành kiểm thử giao diện |
