Giữ kết quả gốc của A04, A05, A07 và A08. Chỉ gắn chú thích “chưa đánh giá được quy tắc tên/địa chỉ” khi số thử hợp lệ theo FR-04 **và** phản hồi thực tế nêu lỗi điện thoại. Lưu nguyên thông báo và kết quả sau tải lại. Khi ứng dụng đã qua bước kiểm tra điện thoại, cùng các ca này có thể phát hiện lỗi khác nên không gắn nhãn cố định theo ID.

| Ca | Căn cứ và giới hạn kết luận |
|---|---|
| A06 | Quy tắc tên bắt buộc lấy từ HW02/EXE-06. `valueMissing` và hồ sơ giữ nguyên chứng minh việc chặn lưu. Vị trí thông báo theo FR-22 cần phép kiểm tra riêng. |
| A08 | Ngưỡng 255 ký tự của tên và địa chỉ lấy từ HW02/EXE-08. Cả hai trường đều có 256 ký tự trong cùng ca. Phản hồi lỗi điện thoại chưa cho biết hệ thống xử lý biên của từng trường ra sao. |
| A09 | FR-04 quy định định dạng số hợp lệ. HW02/EXE-09 bổ sung kỳ vọng điện thoại bắt buộc. Thông báo định dạng và hồ sơ giữ nguyên chứng minh giá trị rỗng bị từ chối. |
| B05 | HW02/EXE-03 yêu cầu nhập địa chỉ hoặc kế thừa mặc định. FR-04 cho phép lưu địa chỉ mặc định. FR-08 chưa quy định phải hiển thị địa chỉ tại checkout. Quan sát DOM chỉ kết luận được phần hiển thị. |
| C04 | FR-17 yêu cầu mã duy nhất. Sau lần tạo trùng, kiểm tra còn đúng một dòng với toàn bộ giá trị ban đầu. HTTP 400/409 là kỳ vọng riêng của HW02/EXE-07. HTTP 500 và việc giữ nguyên bản ghi là hai quan sát độc lập. |
| C07 | Trần 100% lấy từ HW02/EXE-10. FR-17 chỉ nêu giá trị giảm dương. Có thể ghi nhận rằng mã 150% tồn tại sau tải lại, đồng thời ghi rõ nguồn kỳ vọng dùng để chấm ca. |

**Ca vai trò.** Nên đặt tên “Biểu mẫu hồ sơ không cung cấp thao tác đổi vai trò”. Xác nhận biểu mẫu đúng tài khoản đã tải, kiểm kê các điều khiển có thể chỉnh sửa và đối chiếu với các trường hồ sơ cho phép. Riêng việc tìm một nhãn “Vai trò” có thể bỏ sót điều khiển chưa gắn nhãn. Phạm vi kết luận dừng ở giao diện người dùng.

**C09–C12.** Trong JSON, gắn C09 với trường lượt dùng và `rangeUnderflow`. Gắn C10, C11, C12 lần lượt với trường mã, giá trị giảm, ngày hết hạn và `valueMissing`. Sau thao tác gửi, đọc cờ từ chính trường tương ứng và kiểm tra danh sách đã nạp lại. Điều này xác định rõ lý do trình duyệt chặn.

**B01 và B04.** Ở B01, đối chiếu toàn bộ số tiền hiển thị với tổng từ giỏ, rồi tìm điều khiển trong đúng vùng có nhãn tổng tiền và đọc trạng thái chỉnh sửa. Tổng có thể được thể hiện dưới dạng văn bản tĩnh. Ở B04, đếm thẻ `h1` thật trong toàn trang theo FR-21, sau đó kiểm tra tiêu đề duy nhất hiển thị và mô tả việc xác nhận đơn. `getByRole('heading', {level: 1})` còn có thể khớp phần tử ARIA khác thẻ `h1`. Hai phép quan sát có chung nguồn HW02/EXE-01.
