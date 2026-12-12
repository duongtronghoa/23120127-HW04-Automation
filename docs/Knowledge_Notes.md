# Ghi chú kiến thức

| Chủ đề | Điều áp dụng vào bài |
|---|---|
| Kiểm thử tự động và oracle | Một ca tự động mô phỏng hành động và đo kết quả theo yêu cầu. Đối chiếu A02 với FR-04 và ghi nguồn riêng cho A04 trong HW02. INT-0001. |
| Browser, context, page | Project chọn engine. Context cô lập phiên. Page thực thi tương tác. Mỗi ca có fixture tài khoản, còn B09 dùng context khách. |
| Locator | Vai trò và tên hiển thị cho nút và liên kết. Placeholder hình thành locator khi nhãn nhập thiếu liên kết. Phạm vi biểu mẫu giảm trùng. INT-0001, INT-0004. |
| Assertion | Web-first assertion thử lại khi UI đang cập nhật. Kiểm tra URL B09, trạng thái chỉ đọc B01, số dòng B02, giá trị hồ sơ sau reload A02 và đối chứng bản ghi C04. |
| Dữ liệu ngoài | Các hàng JSON mang ID, nguồn và oracle. UUID phân biệt tài khoản, mã coupon và tránh xung đột khi chạy lại. INT-0002–0004. |
| Chờ và độ ổn định | Đăng ký dialog trước khi bấm và đóng ngay. Chờ dấu hiệu dữ liệu đã nạp trước khi đếm hàng. Tắt retry để giữ tín hiệu lỗi. |
| Kiểm tra và báo cáo | Lệnh danh sách chỉ kiểm phát hiện ca. HTML, raw.json và ảnh cung cấp kết quả thực thi. Tách lỗi SUT, ca bị che khuất và kỳ vọng chưa chắc chắn. |

Nguồn đã đối chiếu gồm đặc tả EShop, bài nộp HW02, seminar kiểm thử tự động desktop của Nhóm 02 phần chờ và dữ liệu, cùng [Playwright Assertions](https://playwright.dev/docs/test-assertions), [Locators](https://playwright.dev/docs/locators) và [Projects](https://playwright.dev/docs/test-projects). Slide bài giảng riêng của giảng viên về Playwright chưa được tìm thấy.
