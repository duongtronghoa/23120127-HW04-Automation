# Bàn giao HW04 sau khắc phục

**Bản nháp · Video đang chờ.**

- Đã tích hợp Human Review do Hòa cung cấp trong AI Audit. Hai lượt INT-0006 và INT-0007 là phản hồi kỹ thuật mới của Codex. [AI Audit](ai-audit/AI_Audit_Report.md) · [Đối chiếu oracle](docs/Oracle_Review.md).
- Bộ chính có **39 ca** (14/13/12), **117 lượt ca**, **69 đạt**, **48 thất bại** trên Chromium, Firefox và WebKit. Giữ chín báo cáo bản 060 cùng [chín báo cáo mới](reports/remediation/summary.md). B06 đạt ở cả ba engine và [lượt quay thử có cửa sổ](reports/demo-b06/html/index.html).
- Bảy lỗi đã tái kiểm thử, có ảnh riêng. B01 có trạng thái thuộc tính ô tổng tiền và B04 có danh sách heading từ DOM. [Ảnh và dữ liệu lỗi](bugs/remediation/README.md) · [GitHub Issues](https://github.com/duongtronghoa/23120127-HW04-Automation/issues).
- App Server đã nhận và gọi Skill thật. Nó sinh spec FR-04 mới, khám phá 14 ca mỗi engine và hoàn thành 42 lượt riêng, 21 đạt và 21 thất bại. Lượt chat chạm giới hạn ở bước trả lời cuối. [Bằng chứng](ai-audit/skill-fr04/README.md).
- Tự chấm tạm **60/100**. Các mục video Task 2 và Agent Skill chờ sinh viên. [Bắt đầu quay](demo/START_HERE.md) · [Việc cần làm](STUDENT_ACTIONS.md).
