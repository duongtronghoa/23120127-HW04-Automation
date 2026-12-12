# Bàn giao HW04

**Bản nháp · Chưa đủ điều kiện nộp.**

Đã triển khai và kiểm duyệt kỹ thuật 38 ca giao diện, truy vết đến 30 EXE gốc của HW02. Chín lượt chạy tạo 114 kết quả gồm 66 đạt, 48 thất bại, 0 bỏ qua và 0 gián đoạn. [Tổng hợp từng trình duyệt](reports/Test_Summary.md) mở được cả chín báo cáo. [Bảy lỗi EShop](bugs/Bug_Report.md) có ảnh và Issue. Xem thêm [truy vết HW02](docs/HW02_Traceability_Matrix.md), [nhật ký AI](ai-audit/AI_Audit_Report.md), [kiểm duyệt kỹ thuật](docs/Automation_Review.md) và [tám commit spec](docs/Git_Commit_Verification.md).

Tự chấm tạm 60/100, dành 20 điểm cho mỗi chức năng. Hai mục video giữ 0 điểm. Trong checklist, 10 mục hoàn tất về kỹ thuật hoặc hồ sơ, 4 mục đang chờ sinh viên, R15 đã đóng gói bản nháp và R16 dùng tài liệu seminar bổ trợ. Kho công khai [23120127-HW04-Automation](https://github.com/duongtronghoa/23120127-HW04-Automation) dùng email GitHub noreply trong lịch sử do phiên Codex tạo.

## Việc cần sinh viên hoàn tất

1. Mở phần kiểm duyệt, đối chiếu ba chức năng, bản AI gốc, sửa đổi và kết quả. Xác nhận lựa chọn trong nhóm. Bổ sung lịch sử AI ngoài phiên nếu thực tế có dùng. Đọc và xác nhận bản phản biện bằng nhận xét cá nhân.
2. Mở [hướng dẫn quay](demo/DEMO_GUIDE.md). Thuyết minh tiếng Việt bằng giọng thật trong video tối thiểu 5 phút. Hiện camera hoặc cả hai lệnh `whoami` và `hostname`. Trình diễn chạy đầu cuối, cả ba trình duyệt, HTML có MSSV và thời gian cùng một sửa đổi do sinh viên đã kiểm tra.
3. Trình diễn thêm phần [Agent Skill](demo/AGENT_SKILL_DEMO.md). Quay việc dùng kỹ năng trên trọn FR-04, từ manifest và JSON đến spec, kết quả và cách tái sử dụng.
4. Đăng YouTube Unlisted, kiểm tra URL truy cập được rồi bổ sung vào báo cáo, README, bảng tự chấm và ZIP. Đối chiếu [checklist](CHECKLIST.md) và [câu hỏi vấn đáp](docs/Oral_Defense.md).

Subagent `/root/ai_automation_assistant` trả lời bốn lượt gồm một lượt kiến thức và phân tích, ba lượt sinh kịch bản và giải thích. Lượt phản biện kết quả bị dừng bởi giới hạn phiên. Main Agent thực hiện kiểm duyệt kỹ thuật, sửa assertion, chạy và tổng hợp. Sinh viên cần xác nhận các nội dung theo quy định của đề gốc.
