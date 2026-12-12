---
name: automatiser-interface
description: Génération et maintenance de tests Playwright pilotés par JSON. Tạo, kiểm duyệt và chạy bộ kiểm thử giao diện đa trình duyệt từ đặc tả và ca thủ công.
---

# Tự động hóa một chức năng web

Dùng khi có đặc tả, ca thủ công và ứng dụng thử nghiệm đang chạy. Đầu vào gồm URL cục bộ, vai trò hợp lệ, định danh ca, dữ liệu, hành động và kết quả mong đợi.

1. Đọc đặc tả. Đánh dấu ca có thể thao tác từ UI và ghi rõ giả định. Khảo sát cây trợ năng của trang. Với nhãn thiếu liên kết, giới hạn locator trong biểu mẫu và kiểm tra tính duy nhất.
2. Chuyển ca sang JSON với id và title. Đặt dữ liệu biến thiên, biên và oracle trong từng bản ghi. Lưu bản gốc và chỉ dùng dữ liệu thử nghiệm. Tạo fixture độc lập, có dọn dữ liệu khi test thất bại.
3. Viết hàm verifier cho nghiệp vụ. Chờ kết quả thao tác rồi kiểm tra trạng thái sau tải lại nếu nghiệp vụ có lưu dữ liệu. Hàm nhận fixture, TestInfo và bản ghi. Kiểm tra đường dẫn import tương đối trong phiếu cấu hình ở examples.
4. Chạy `node agent-skill/scripts/generate.cjs <manifest.json>` ở gốc dự án để sinh spec. Script kiểm tra ID trùng và dừng nếu tệp đích chứa mã khác. Lưu thay đổi trước khi tái sinh.
5. Dùng `npx playwright test --list` để kiểm số ca. Chạy chức năng theo từng project Chromium, Firefox, WebKit, mỗi lần với thư mục HTML/JSON mới. Đối chiếu số ca, ảnh và thời gian với kết quả thực.
6. Khi UI thay đổi, cập nhật adapter sau khi quan sát trang mới, chạy lại cùng dữ liệu, phân biệt sai locator, hỏng fixture và lỗi SUT. Lưu hash mã, ca bị ảnh hưởng và báo cáo.

Đầu ra gồm spec, JSON, adapter đã duyệt, ma trận truy vết và báo cáo theo trình duyệt. Việc chọn oracle nghiệp vụ và đánh giá lỗi vẫn cần người hiểu đặc tả.
