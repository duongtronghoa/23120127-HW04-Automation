# Kiểm duyệt kịch bản và độ bao phủ

Người thực hiện kiểm duyệt kỹ thuật là Main Agent của Codex. Sinh viên cần thực hiện lượt kiểm duyệt của mình theo đề trang 1 và 4. Bản sinh ban đầu và phản hồi nguyên văn nằm trong thư mục `ai-audit/raw`.

- Hồ sơ A01–A13. Đối chiếu nhãn với cây trợ năng. Bản đầu đọc giá trị trước từ DOM. Bản sau kiểm tra DOM bằng fixture rồi so cả bộ sau reload. Xem commit `a9d792f`. A04, A05, A07, A08 bị chặn ở điện thoại nên chưa kết luận quy tắc độ dài và địa chỉ. A01 chuyển riêng hành vi khóa email. Các ca API EXE-14–16 nằm ngoài bộ UI.
- Thanh toán B01–B13. B01 kiểm khả năng chỉnh trường tổng tiền. B04 kiểm heading cấp một theo FR-21. Cả hai truy về EXE-01. B05 giữ kỳ vọng EXE-03 về địa chỉ để thảo luận. B09 sửa locator của trang login theo nhãn Sign In trong commit `32fcf6b`. B10 chỉ đi theo đường dẫn giỏ hàng trống. Kiểm tra tính lại tiền khi thao tác chuẩn bằng bản ghi tạo từ UI. EXE-08, EXE-09–12 có hành vi không tương đương qua luồng UI bình thường. Không triển khai kịch bản can thiệp giá hay giả mạo yêu cầu.
- Mã giảm giá C01–C12. Đối chiếu loại, mức giảm, ngưỡng, hạn và lượt sử dụng ở các cột đã tải lại. C09–C12 xác minh đúng trường đang được kiểm tra, qua validity theo trường. C04 quan sát phản hồi POST của giao diện ở chế độ chỉ đọc, xác nhận hệ thống giữ bản ghi cũ và trả 500 khi trùng. C07 là giới hạn miền trong HW02. C09 kiểm chặn từ trình duyệt. EXE-04–06, EXE-13–14 của HW02 không triển khai lại trong suite UI. Nội dung đặc tả FR-17 ghi các thao tác thêm, xem và xóa. Từ CRUD trong tiêu đề cần xác nhận riêng nếu giảng viên mong đợi thao tác cập nhật.
- Mỗi ca dùng mã tài khoản hoặc mã giảm giá dùng một lần. Xóa tài khoản, đơn và mã do fixture tạo. HTML lưu ảnh lỗi. Không sửa SUT. Các báo cáo có trạng thái thất bại theo oracle đã khai báo.
- Lần khởi động WebKit đầu tiên ghi thiếu DLL ở A01 khi bộ cài còn đang tải. Chạy lại trọn FR-04 sau khi cài xong. Lượt FR-17 trên WebKit dừng ở teardown sau C04. Fixture chuyển sang trang do runner quản lý rồi chạy lại FR-17 trên ba engine. Các lần thử trước được lưu cục bộ trong `.work`.

## Các mẫu assertion

| Mẫu | Ca | Vị trí |
|---|---|---|
| Trạng thái phần tử | A01, B01 | `tests/profile-case.ts`, `tests/checkout-summary.spec.ts` |
| Giá trị và lưu bền | A02–A13, C01–C03 | `tests/profile-case.ts`, `tests/coupons.spec.ts` |
| Số lượng | B02, B04, C03–C12 | `tests/checkout-summary.spec.ts`, `tests/coupons.spec.ts` |
| Điều hướng và hiển thị | B06–B10 | `tests/checkout-flow.spec.ts` |
| Dữ liệu nghiệp vụ | B06–B08, B12–B13 | `tests/checkout-flow.spec.ts` |
| Validity | A06, C09–C12 | `tests/profile-case.ts`, `tests/coupons.spec.ts` |

## Vòng khắc phục

Human Review được lưu trong AI Audit. Xem [đối chiếu oracle, phạm vi ca và thay đổi](Oracle_Review.md) cùng [truy vết kết quả mới](../reports/remediation/trace.md).
