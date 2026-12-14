| Ca | Kiểm tra cần giữ hoặc bổ sung |
|---|---|
| B06 | Trước khi bấm xác nhận, đối chiếu hai dòng hàng và tổng 36.000.000 ₫. Sau đó kiểm tra thông báo thành công và đúng một đơn của tài khoản thử với tổng tương ứng, trạng thái `pending`. Truy vấn hiện tại chỉ lấy `total_amount`. |
| B07 | Sau khi xác nhận đơn đã được tạo, trở về giỏ trong cùng phiên và kiểm tra tiêu đề giỏ trống, sản phẩm cũ đã biến mất và nút thanh toán không còn. Tải lại trang có thể làm mất giỏ trong bộ nhớ, che khuất lỗi. |
| B08 | Xác nhận đúng một dòng AirPods, số lượng 1, trước khi gửi. Sau khi gửi cần đúng một đơn trị giá 6.000.000 ₫. Hiện số dòng chỉ được suy ra từ dữ liệu đầu vào. |
| B09 | Đăng ký bộ xử lý `dialog` trên trang khách **trước khi bấm**, ghi loại và nội dung rồi đóng ngay. Xác nhận loại `alert`, thông báo yêu cầu đăng nhập để thanh toán, URL `/login` và nút `Sign In`. Hiện Playwright tự đóng alert nên ca vẫn đạt nếu thiếu cảnh báo. |
| B10 | Kiểm tra giỏ trống và thiếu nút thanh toán đã phù hợp với đường đi qua giỏ. Đây là bản chuyển mục tiêu giao diện của EXE-07, chỉ chứng minh nút đặt hàng bị chặn ở bước này. |
| B11 | Sau khi xóa iPhone, kiểm tra đúng một dòng AirPods, số lượng 1 và tổng chính xác 6.000.000 ₫. Phép so hiện tại tìm chuỗi con, có thể khớp cả `16.000.000`. Dùng biểu thức khớp toàn bộ nhãn và số tiền, cho phép dấu phân nhóm `.` hoặc `,` và khoảng trắng. |
| B12 | Lấy mã đơn của tài khoản thử sau thao tác UI, định vị hàng lịch sử bằng ô `#<mã đơn>`, rồi đối chiếu ô tiền đầy đủ 30.000.000 ₫ và trạng thái “Chờ xác nhận”. Lọc cả hàng chỉ bằng chuỗi số tiền vừa phụ thuộc locale, vừa khó phân biệt hai đơn cùng giá. |
| B13 | Sau khi rời màn hình xác nhận bằng liên kết giỏ, kiểm tra đúng món và số lượng, sau đó kiểm tra tài khoản vẫn có 0 đơn. Ca này bao phủ hành động rời trang trước khi gửi. |

Với B03, mã nguồn phiên bản đã ghim cho thấy lượt bấm đầu trên trang chi tiết chỉ đổi bộ đếm. Việc bấm lại thuộc bước chuẩn bị giỏ. Cần xác nhận chính xác một dòng chứa số lượng 2 sau khi thêm để tránh ghi nhận hai lần thêm ngoài ý muốn. Nếu bổ sung các assertion trên, giữ báo cáo cũ và chạy lại để có bằng chứng cho phiên bản mới.
