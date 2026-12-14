# Báo cáo lỗi EShop

Môi trường Windows và EShop cục bộ theo bản ghim trong README. Ảnh lấy từ tệp gốc của Playwright trên Chromium.

## FR04-01 — Hồ sơ từ chối số điện thoại hợp lệ

Ca **A02** · Mức độ/ưu tiên **Cao / P2**.

**Thao tác.** Mở Hồ sơ bằng tài khoản thử nghiệm. Nhập số bắt đầu bằng 0 và có 10 chữ số, rồi bấm Cập nhật.

**Mong đợi.** Lưu số điện thoại đúng định dạng theo FR-04.

**Quan sát.** Trang báo số không hợp lệ và giữ dữ liệu cũ. A03 cho cùng hiện tượng ở biên 11 chữ số. A12 cho thấy chiều ngược lại của cùng bộ kiểm tra.

[Báo cáo Playwright](../reports/execution/FR04/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR04-01.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/1)

## FR08-01 — Trường tổng tiền thanh toán có thể chỉnh trực tiếp

Ca **B01** · Mức độ/ưu tiên **Cao / P1**.

**Thao tác.** Mở màn hình xác nhận thanh toán với một sản phẩm trong giỏ. Kiểm tra trạng thái trường tổng tiền hiển thị.

**Mong đợi.** Tổng lấy từ giỏ và ở trạng thái chỉ đọc theo FR-08.

**Quan sát.** Playwright xác nhận ô số vẫn có trạng thái editable.

[Báo cáo Playwright](../reports/execution/FR08/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR08-01.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/2)

## FR08-02 — Giỏ hàng giữ sản phẩm sau khi xác nhận thành công

Ca **B07** · Mức độ/ưu tiên **Cao / P2**.

**Thao tác.** Đăng nhập bằng tài khoản thử nghiệm, đặt một sản phẩm và chọn Giỏ hàng sau thông báo thành công.

**Mong đợi.** Giỏ hàng trống theo FR-08.

**Quan sát.** Màn hình giỏ vẫn hiển thị sản phẩm vừa đặt.

[Báo cáo Playwright](../reports/execution/FR08/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR08-02.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/3)

## FR08-03 — Trang xác nhận thiếu tiêu đề cấp một

Ca **B04** · Mức độ/ưu tiên **Thấp / P3**.

**Thao tác.** Mở màn hình xác nhận với giỏ có sản phẩm và kiểm tra cây tiêu đề trang.

**Mong đợi.** Đúng một tiêu đề cấp một mô tả trang theo FR-21.

**Quan sát.** Cây trợ năng có tiêu đề xác nhận cấp hai. Số tiêu đề cấp một là 0.

[Báo cáo Playwright](../reports/execution/FR08/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR08-03.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/4)

## FR17-01 — Mã giảm giá trùng làm phản hồi lưu lỗi máy chủ

Ca **C04** · Mức độ/ưu tiên **Trung bình / P2**.

**Thao tác.** Trên trang quản trị cục bộ, dùng biểu mẫu tạo một mã rồi gửi lại cùng mã.

**Mong đợi.** Mã duy nhất theo FR-17. HW02 kỳ vọng phản hồi lỗi dữ liệu đầu vào và giữ bản ghi cũ.

**Quan sát.** Phản hồi của giao diện có mã 500. Sau tải lại vẫn có đúng một bản ghi ban đầu.

[Báo cáo Playwright](../reports/execution/FR17/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR17-01.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/5)

## FR17-02 — Quản trị chấp nhận mức giảm bằng không hoặc âm

Ca **C05** · Mức độ/ưu tiên **Trung bình / P2**.

**Thao tác.** Trong biểu mẫu quản trị cục bộ, điền một mã mới và đặt mức giảm cố định bằng 0.

**Mong đợi.** Mức giảm phải dương theo FR-17.

**Quan sát.** Hàng có mức giảm 0 vẫn xuất hiện sau tải lại. C06 cũng quan sát kết quả tương ứng với giá trị âm.

[Báo cáo Playwright](../reports/execution/FR17/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR17-02.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/6)

## FR17-03 — Quản trị lưu ngưỡng đơn tối thiểu âm

Ca **C08** · Mức độ/ưu tiên **Trung bình / P2**.

**Thao tác.** Điền một mã mới với mức giảm hợp lệ và đơn tối thiểu âm trong biểu mẫu quản trị cục bộ.

**Mong đợi.** Đơn tối thiểu phải lớn hơn hoặc bằng 0 theo FR-17.

**Quan sát.** Mã và ngưỡng âm được lưu, hiển thị lại trong bảng.

[Báo cáo Playwright](../reports/execution/FR17/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/FR17-03.png)

[GitHub Issue](https://github.com/duongtronghoa/23120127-HW04-Automation/issues/7)

## Ca thất bại cần đối chiếu thêm

A04, A05, A07, A08 bị quy tắc điện thoại chặn trước khi đến điều kiện đang khảo sát. B05 và C07 dùng oracle được ghi riêng từ HW02. Xem ma trận và kiểm duyệt để đối chiếu.

## Vòng khắc phục

Cả bảy lỗi được tái kiểm thử trên ba trình duyệt. [Bảy ảnh riêng và báo cáo mới](remediation/README.md) gồm bằng chứng thuộc tính ô tổng tiền của B01 và cây tiêu đề riêng của B04.
