# Prompt dùng khi quay Skill

Chọn `$kiem-thu-giao-dien` trong Codex trước khi gửi. Chọn hậu tố mới nếu thư mục bên dưới đã được dùng.

> Tự động hóa FR-04 với kỹ năng đã chọn. Đọc FR-04 trong .sut/README.md và các ca thủ công trong .work/FR04_Domain_Testing_Report.md hoặc ma trận docs/HW02_Traceability_Matrix.md. SUT ở http://localhost:5173 với vai trò khách hàng có tài khoản thử. Khảo sát trang hồ sơ thật, kiểm tra JSON và adapter. Sinh profile.spec.ts mới trong .work/video-skill-fr04-lan01, ngoài tests. Chạy discovery và Chromium, Firefox, WebKit. Lưu HTML, JSON và tổng hợp trong thư mục này. Báo vị trí tệp mới, oracle bị che khuất và cách bảo trì locator.

Lệnh terminal tương ứng nếu cần xem lại khi giải thích. Thay đường dẫn bằng thư mục do lần gọi thật tạo.

```powershell
node scripts/matrix.cjs FR04 all .work/video-skill-fr04-lan01/reports --spec .work/video-skill-fr04-lan01/profile.spec.ts --list
node scripts/kiem-chung.cjs .work/video-skill-fr04-lan01/reports FR04
Invoke-Item (Resolve-Path ".work/video-skill-fr04-lan01/reports/FR04/chromium/html/index.html")
```
