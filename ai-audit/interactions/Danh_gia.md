# Đánh giá tương tác
Hai tác nhân là Codex Main và `/root/ai_automation_assistant`. Agent phụ dùng mô hình kế thừa từ phiên gốc, tên cụ thể của model lúc gửi từng yêu cầu không xuất hiện trong kết quả công cụ. Dấu thời gian UTC lưu trước lúc gọi, tương ứng múi giờ Việt Nam UTC+07:00.

| Lượt | Giai đoạn | Đánh giá của Main | Tệp và căn cứ |
|---|---|---|---|
| INT-0001 | Phân tích hồ sơ và học assertion | Chấp nhận phân biệt quy tắc FR-04 và giả định HW02. Dùng lần tải lại để kiểm tra dữ liệu lưu bền. | A01–A13, `docs/ui-profile.txt`, đặc tả FR-04 |
| INT-0002 | Sinh ca hồ sơ | Cần chỉnh phép đọc bộ giá trị gốc. Dùng fixture đã biết để kiểm tra trang trước khi nhập, rồi đối chiếu toàn bộ hồ sơ sau tải lại. | `tests/profile-case.ts`, `git show a9d792f` |
| INT-0003 | Sinh ca tóm tắt thanh toán | Chấp nhận B01/B04 có chung nguồn HW02 và kiểm tra hai yêu cầu khác nhau. B05 giữ oracle HW02 và có giới hạn căn cứ. | `tests/checkout-summary.spec.ts`, `docs/ui-checkout.txt` |
| INT-0004 | Sinh ca mã giảm giá | Cần bổ sung xác minh trường thực sự chặn submit. Dùng validity của đúng trường và kiểm tra lại danh sách đã tải. | `tests/coupons.spec.ts`, C09–C12, dữ liệu C09–C12 |
| INT-0005 | Phản biện kết quả | Công cụ báo hết lượt trong phiên. Main đối chiếu độc lập mã, log và oracle. | `reports/execution`, `docs/Automation_Review.md` |

| INT-0006 | Rà soát FR-08 sau Human Review | Bổ sung assertion số dòng, tổng, cảnh báo, ID, trạng thái và xóa giỏ trong cùng phiên. | B06–B13, tests/checkout-flow.spec.ts, Giai đoạn khắc phục |
| INT-0007 | Rà soát oracle và minh chứng | Giữ oracle, chú thích ca bị chặn theo phản hồi thật, khai báo cờ validity trong JSON và gắn bằng chứng DOM cho B01/B04. | docs/Oracle_Review.md, bugs/remediation, test-data |
