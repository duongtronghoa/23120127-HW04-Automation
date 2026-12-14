---
name: kiem-thu-giao-dien
description: Tự động hóa một chức năng web bằng Playwright từ đặc tả và ca kiểm thử thủ công. Dùng khi cần khảo sát UI, chuyển ca thành JSON, tạo kịch bản hoặc bảo trì locator và chạy đa trình duyệt.
---

# Kiểm thử chức năng web

Đầu vào gồm mã chức năng, nguồn đặc tả, danh sách ca thủ công, URL cục bộ, vai trò thử nghiệm và thư mục đầu ra. Hỏi nếu thiếu điều kiện nghiệp vụ thiết yếu. Giữ nguyên ca thủ công, kết quả cũ và lịch sử nguồn.

1. Đọc phần yêu cầu liên quan và lập ánh xạ ca. Phân biệt oracle đặc tả và giả định từ nguồn ca. Mở trang đang chạy bằng Playwright hoặc công cụ trình duyệt được phép. Xác minh vai trò, biểu mẫu, nút, thông báo và trạng thái sau thao tác. Lưu cây trợ năng hoặc kết quả quan sát không chứa dữ liệu nhạy cảm.
2. Từ quan sát thiết kế hoặc bảo trì adapter. Agent viết logic thao tác, fixture, locator và assertion khi dự án thiếu chúng. Dùng dữ liệu nhân tạo, cô lập trạng thái và dọn dữ liệu do ca tạo. Ưu tiên vai trò, nhãn, phạm vi biểu mẫu, chờ hành vi cụ thể và oracle sau tải lại nếu có lưu bền.
3. Tạo hoặc rà soát JSON ngoài và manifest. Xem `agent-skill/examples/ho-so.json` để biết cấu trúc. Mỗi ca có id, title, source và oracle. Khai báo `requiredByOracle` khi các trường thay đổi theo loại ca. Adapter TypeScript xuất `verifier`, fixture xuất `test`. Generator đăng ký từng ca và bảo vệ tệp đích. Nó không quyết định nghiệp vụ hoặc tự suy ra locator.
4. Tạo manifest demo trong thư mục riêng. Đặt spec demo ngoài `tests/` để discovery chính thức giữ nguyên. Chạy `node agent-skill/scripts/generate.cjs <manifest>`. Lệnh phải báo đã sinh tệp mới khi cần minh chứng. Sau đó dùng `node scripts/matrix.cjs <FR> all <thu-muc-report-moi> --spec <spec-moi> --list` rồi bỏ `--list` để chạy Chromium, Firefox và WebKit. Tên FR của runner EShop viết liền, ví dụ FR04. Skill dùng được cho dự án khác có entry point Playwright tương đương.
5. Xác minh HTML hiện `Run by: 23120127` và thời gian ISO. Tổng hợp kết quả từ JSON bằng `node scripts/kiem-chung.cjs <thu-muc-report-moi> <FR>`. Giữ riêng kết quả lỗi SUT, lỗi fixture và oracle bị che khuất. Ghi lệnh, output và đường dẫn.
6. Khi UI đổi, chụp lại cấu trúc trang, sửa locator hoặc adapter, chạy lại ca ảnh hưởng và kiểm tra ảnh hưởng tới bộ nhiều trình duyệt. Khi yêu cầu đổi, cập nhật nguồn oracle trước khi cập nhật kỳ vọng.

Trong demo FR-04, giữ nguyên bộ ca chính, xác minh dữ liệu theo đặc tả, tạo một spec mới và dùng thư mục mới cho mỗi lần chạy. Nếu phát hiện vấn đề oracle, ghi rõ thay đổi đã thực hiện hoặc giới hạn còn lại. Lưu bằng chứng gọi Skill do runtime cung cấp cùng prompt thật.
