# HW04 — Báo cáo kiểm thử tự động EShop

**Dương Trọng Hòa · MSSV 23120127 · 23CLC01**

**Trạng thái bản nháp.** Video và xác nhận kiểm duyệt của sinh viên đang chờ.

## Phạm vi và căn cứ

Bài làm chuyển các ca của HW02 từ ba Pool A, B và C, gồm hồ sơ FR-04, thanh toán FR-08 và mã giảm giá FR-17. Nguồn đối chiếu là `23120127_HW02_AI_DomainTesting_090.zip` với ba báo cáo thiết kế miền giá trị Markdown. Số EXE được truy vết trong phạm vi từng FR. Các biến thể chỉ có trong API được ghi trong phần kiểm duyệt. Các ca bổ sung lấy từ BVA và đặc tả. Xác nhận lựa chọn trong nhóm đang chờ sinh viên.

## Kiến trúc và môi trường

Kịch bản TypeScript dùng Playwright 1.60.0 trên Windows và Node.js 25.9.0. EShop sử dụng React/Vite, Express và SQLite. Kho SUT chính thức được ghim tại `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Máy chủ chạy tại localhost trên các cổng 3000, 5173 và 5174. Backend dùng SQLite thử nghiệm riêng, khởi tạo lại khi bật. Mỗi ca tạo tài khoản thử nghiệm và dọn bản ghi của nó. Chức năng được kiểm qua trình duyệt. Bản ghi SQLite chỉ dùng cho fixture và đối chiếu phụ của đơn hàng. Không có giao dịch với nhà cung cấp thanh toán.

Mỗi dòng JSON mang ID, dữ liệu và kỳ vọng. Locator ưu tiên vai trò, tên nút và giới hạn trong biểu mẫu tương ứng. Kịch bản chờ thuộc tính hoặc trạng thái nghiệp vụ thay đổi. Các mẫu kiểm tra gồm giá trị, khả năng chỉnh trường, vị trí URL, số dòng, hiển thị và lưu bền.

## Chuyển đổi, kiểm duyệt và độ bao phủ

- **FR-04.** 13 ca, bao gồm email chỉ đọc, biên điện thoại, tên và địa chỉ. Phép tải lại đối chiếu dữ liệu đã được server lưu. Các ca biên tên và địa chỉ chưa kết luận được khi bước xác thực điện thoại chặn luồng.
- **FR-08.** 13 ca, bao gồm tổng, danh sách, số lượng, điều hướng khách, giỏ trống, tạo đơn, lịch sử và dọn giỏ. Ca B05 giữ kỳ vọng HW02 về địa chỉ giao hàng. Luồng chuẩn xác minh một bản ghi đơn với đúng số tiền.
- **FR-17.** 12 ca, bao gồm thêm, xem, xóa, trùng mã, ràng buộc mức giảm, đơn tối thiểu và lượt. C07 dùng giả định 100% của HW02. FR-17 nêu ba hành động thêm, xem và xóa trong phần nội dung.
- **Kiểm duyệt.** INT-0002 đọc trạng thái gốc từ DOM. Main Agent thay bằng mốc fixture và đối chiếu cả bộ dữ liệu. INT-0004 chọn trường sai đầu tiên để xác định chặn gửi. Main Agent thêm validity đúng theo từng trường và xác nhận danh sách đã tải. B09 sửa định vị theo nhãn thật của nút đăng nhập.
- **Nguồn gốc.** Main Agent và một Subagent Codex thật tiến hành phân tích, sinh mã, kiểm tra và chỉnh sửa. Nhật ký có bốn lượt có đáp án và một lượt chạm giới hạn. Kiểm duyệt kỹ thuật do Codex thực hiện. Kiểm duyệt của sinh viên đang chờ.

## Bằng chứng và tài liệu

| Chức năng | Ca | EXE gốc riêng | Bổ sung | Chromium đạt/thất bại | Firefox đạt/thất bại | WebKit đạt/thất bại |
|---|---:|---:|---:|---:|---:|---:|
| FR-04 | 13 | 13 | 0 | 6/7 | 6/7 | 6/7 |
| FR-08 | 13 | 8 | 4 | 9/4 | 9/4 | 9/4 |
| FR-17 | 12 | 9 | 3 | 7/5 | 7/5 | 7/5 |

B01 và B04 cùng chuyển từ EXE-01, kiểm tra hai yêu cầu khác nhau. Có 30 ca nguồn HW02 riêng được truy vết và 7 ca bổ sung. Đã chạy 114 lượt ca trên chín tổ hợp. Kết quả ghi 66 đạt, 48 thất bại, 0 bỏ qua và 0 gián đoạn trong bộ báo cáo cuối. Bảy lỗi được ghi nhận. Một lần lỗi môi trường trong lúc cài WebKit và một lần kẹt teardown của FR-17 đã được điều tra và chạy lại.

- [Tổng hợp thực thi và chín HTML](Test_Summary.md) cùng metadata `Run by: 23120127` và giờ ISO.
- [Ma trận truy vết](../docs/HW02_Traceability_Matrix.md), [kiểm duyệt](../docs/Automation_Review.md) và [ghi chú kiến thức](../docs/Knowledge_Notes.md).
- [Báo cáo lỗi kèm ảnh](../bugs/Bug_Report.md). Lỗi của SUT có thể làm nhiều ca thất bại.
- [AI Audit](../ai-audit/AI_Audit_Report.md) và [AI Critique](../ai-audit/AI_Critique.md).
- [Agent Skill](../agent-skill/SKILL.md) đã sinh và chạy nhóm FR-04. [Lệnh quay](../demo/AGENT_SKILL_DEMO.md) dùng cùng manifest.
- [Kho GitHub công khai](https://github.com/duongtronghoa/23120127-HW04-Automation) và [log Git](../git_commit_log.txt).
- Video YouTube Unlisted đang chờ sinh viên.

## Nguồn

[Đề HW04, 8 trang](https://drive.google.com/file/d/1h0sYjuk7kPHAsInVxOi2UF3B-eSEbr5j/view) · [Đặc tả EShop](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md) · [AI Audit mẫu](https://drive.google.com/file/d/1cCTeZHDd2eP_laBd4fr1oQEa7B-kfl-b/view) · [Playwright](https://playwright.dev/docs/test-assertions).
