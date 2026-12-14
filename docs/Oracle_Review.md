# Đối chiếu oracle sau Human Review

Nhận xét sinh viên là các mục Human Review sau INT-0001 đến INT-0005 trong AI Audit. Nhận xét kỹ thuật mới của Codex dựa trên đặc tả, phản hồi INT-0006–0007 và lượt chạy mới. Kết quả phiên đầu nằm trong `reports/execution`.

| Ca | Căn cứ và kết luận |
|---|---|
| A01 | Chuyển phần khóa email của HW02/EXE-01. Tiêu đề và GUI chung thuộc phần khác của EXE-01, không được tính đạt từ A01. |
| A04, A05 | HW02/EXE-04 và 05 dùng biên 1 và 255 ký tự. FR-04 cho cập nhật tên và địa chỉ, chưa quy định ngưỡng này. Điện thoại hợp lệ bị từ chối trước khi kiểm tra biên. |
| A06 | Tên bắt buộc lấy từ HW02/EXE-06. Cờ valueMissing và tải lại xác minh chặn lưu, chưa kiểm tra vị trí thông báo FR-22. |
| A07 | Địa chỉ bắt buộc từ HW02/EXE-07. Phản hồi điện thoại chặn việc đánh giá. |
| A08 | Ngưỡng 255 của tên và địa chỉ lấy từ HW02/EXE-08. Cả hai đều 256 ký tự trong ca này. Phản hồi điện thoại chặn việc đánh giá. |
| A09 | FR-04 quy định định dạng điện thoại hợp lệ. HW02/EXE-09 bổ sung giả định trường bắt buộc. Trình duyệt quan sát từ chối giá trị rỗng và hồ sơ giữ nguyên. |
| A10 | Số 9 chữ số, tiền tố 0 bị từ chối. Cùng đầu vào vi phạm regex của bản SUT ở tiền tố. Kết quả này riêng lẻ chưa chứng minh máy chủ kiểm biên độ dài. |
| A14 | Kiểm kê đúng ba điều khiển có thể sửa trên biểu mẫu đã tải, theo phạm vi FR-04. Đây là kiểm tra bề mặt UI. |
| B03 | Luồng chuẩn bị giỏ trên trang chi tiết có thử lại tối đa một lần nếu nút chưa đổi sang “Đã thêm”. Giữ giới hạn vì bản SUT bỏ qua lượt đầu. Số dòng, số lượng và giá sau đó được đối chiếu ở Checkout. |
| B05 | Thiếu địa chỉ trên màn hình là kết quả theo HW02/EXE-03. FR-08 chưa yêu cầu hiển thị trường địa chỉ ở Checkout. |
| B06–B13 | Giữ hành động chính qua UI. B06/B08 xác minh số dòng, giá, tổng, đơn mới và trạng thái. B09 lấy alert thật. B11 so khớp toàn bộ giá. B12 dùng ID đơn do SUT gán để đối chiếu lịch sử. B13 kiểm đúng món, số lượng và số đơn bằng 0. |
| C04 | FR-17 yêu cầu mã duy nhất. SUT giữ bản ghi gốc. HTTP 500 khác 400/409 theo HW02/EXE-07 và là lỗi phản hồi của luồng nghiệp vụ. |
| C07 | Giới hạn 100% lấy từ HW02/EXE-10. Mức 150% vẫn dương theo FR-17 nên tách khỏi danh sách lỗi theo đặc tả. |
| C09–C12 | C09 kiểm rangeUnderflow ở lượt dùng. C10–C12 kiểm valueMissing tại trường tương ứng. Data quyết định điều kiện và C10 chỉ kiểm một lần. |

Đối chiếu tổng tiền backend qua đơn được tạo từ UI xác nhận giá trị persisted trong luồng chuẩn. Rà soát tĩnh backend tại phiên bản ghim cho thấy câu lệnh lưu dùng trực tiếp giá trị gửi từ frontend. Kiểm tra UI bình thường chưa xác minh bộ tính lại khi hai nguồn giá mâu thuẫn.
