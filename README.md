# HW04 — Kiểm thử tự động EShop

**Dương Trọng Hòa · MSSV 23120127 · Bản nháp**

Bộ kiểm thử hiện có 39 ca giao diện trên ba chức năng FR-04 quản lý hồ sơ, FR-08 thanh toán và FR-17 quản lý mã giảm giá. Chín lượt chạy Chromium, Firefox và WebKit tạo 117 lượt ca với 69 đạt, 48 thất bại và 7 lỗi được ghi nhận. Xem [chín báo cáo HTML mới](reports/remediation/summary.md), [truy vết từng ca](reports/remediation/trace.md) và [báo cáo lỗi có ảnh và liên kết Issues](bugs/Bug_Report.md).

SUT là EShop tại commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, nhánh `main`. Môi trường dùng Windows, Node.js 25.9.0, React/Vite, Express/SQLite và Playwright 1.60.0.

## Cài đặt và chạy trên PowerShell

```powershell
git clone https://github.com/ttbhanh/eshop-sut.git .sut
git -C .sut checkout --detach 85af3ba875c88283615e22cb108f13e2fccaf0e9
npm ci --prefix .sut/backend
npm ci --prefix .sut/frontend-web
npm ci --prefix .sut/frontend-admin
npm ci
npx playwright install chromium firefox webkit
node scripts/sut.cjs
```

Thực hiện từ gốc dự án. Nếu `.sut` đã được clone, tiếp tục từ bước kiểm tra commit. Máy chủ cần ba cổng 3000, 5173 và 5174. Dữ liệu nằm trong bản sao riêng dưới `.work/sut-runtime`. Frontend khách ở `http://localhost:5173`, Admin ở `http://localhost:5174`.

Trong terminal thứ hai, dùng thư mục kết quả mới cho mỗi lần chạy.

```powershell
node scripts/matrix.cjs FR08 chromium .work/chay-ca B06
node scripts/matrix.cjs FR04 all .work/chay-ho-so
node scripts/matrix.cjs all all .work/chay-tat-ca
npx playwright show-report .work/chay-ca/FR08/chromium/html
```

`tests/` chứa spec và fixture. `test-data/` chứa dữ liệu JSON tách khỏi mã. `reports/execution/` chứa HTML, JSON và log riêng theo chức năng và trình duyệt. Một lượt có ca thất bại trả mã thoát 1. [Agent Skill](.agents/skills/kiem-thu-giao-dien/SKILL.md) đã được gọi bằng Codex App Server và tạo spec FR-04 riêng. Lượt chat dừng ở giới hạn sử dụng sau khi ba engine hoàn tất. [Bằng chứng Skill](ai-audit/skill-fr04/README.md) · [Bắt đầu quay](demo/START_HERE.md).

## Tự đánh giá tạm thời

| Tiêu chí | Tối đa | Tạm chấm | Căn cứ |
|---|---:|---:|---|
| Task 1 — FR-04 | 25 | 20 | Đủ ca và báo cáo, một số oracle bị chặn bởi kiểm tra điện thoại. |
| Task 1 — FR-08 | 25 | 20 | Đủ ca UI, giới hạn kiểm tra địa chỉ và tính lại trong luồng chuẩn. |
| Task 1 — FR-17 | 25 | 20 | Đủ ca và báo cáo cho thêm, xem, xóa. |
| Task 2 — Video | 15 | 0 | Chờ video YouTube Unlisted do sinh viên tự ghi. |
| Agent Skill | 10 | 0 | Đã gọi thật qua App Server, đã sinh và chạy đủ ba engine. Chờ video của sinh viên. |
| **Tổng** | **100** | **60** | Điểm tạm để đặt tên ZIP. |

Kho nộp bài công khai [23120127-HW04-Automation](https://github.com/duongtronghoa/23120127-HW04-Automation). Video YouTube đang chờ sinh viên. Xem [trạng thái bàn giao](FINAL_STATUS.md) trước khi nộp.

Lượt 060 có [tổng hợp lịch sử](reports/Test_Summary.md). Kết quả gốc được giữ ở `reports/execution/`.
