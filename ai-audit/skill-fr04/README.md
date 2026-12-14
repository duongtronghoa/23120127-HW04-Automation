# Bằng chứng gọi kỹ năng FR-04

Codex CLI 0.174.0. App Server trả về kỹ năng có phạm vi `repo`, trạng thái `enabled: true`. Lệnh `turn/start` gửi prompt thật cùng mục input `type: skill` trỏ tới nguồn duy nhất trong `.agents/skills`. [Kỹ năng được phát hiện](discovered.json) · [Prompt](prompt.txt) · [Các sự kiện đã chọn](invocation-events.jsonl).

Codex lần lượt gọi công cụ cục bộ `hw04_fr04_demo` với ba thao tác giới hạn. Observe khảo sát DOM thật và đọc đặc tả, nguồn ca, JSON cùng adapter. Generate tạo hẳn tệp `profile.spec.ts` trong thư mục demo mới và discovery tìm 14 ca trên mỗi engine. Run thực thi trên Chromium, Firefox và WebKit. Cả ba engine đều có 7 đạt, 7 thất bại. Đầu ra chính thức vẫn nằm ngoài thư mục demo. [Spec mới](../../reports/skill-fr04/profile.spec.ts) · [Manifest của lần gọi](../../reports/skill-fr04/manifest.json) · [DOM](../../reports/skill-fr04/ui-profile.txt) · [Kết quả](../../reports/skill-fr04/reports/summary.md).

Windows đã chặn khởi chạy shell của phiên CLI đầu với lỗi dịch vụ cấp môi trường. Cầu nối App Server thực thi đúng ba thao tác có phạm vi FR-04 cục bộ bằng runner đã kiểm chứng. Agent chọn gọi các thao tác qua API Codex. Sau khi cả ba thao tác trả thành công, lượt chat dừng do giới hạn sử dụng nên không có phản hồi cuối hoàn chỉnh. [Phiên CLI đầu](skill-cli-final.md) · [Trạng thái lượt App Server](turn-end.json).

Các tệp và báo cáo được chép từ thư mục thực thi vào kho để lưu minh chứng. Manifest giữ đường dẫn lịch sử. Dùng prompt quay để tạo một thư mục mới. Điều kiện kiểm chứng lần này bao gồm adapter hiện hành đã rà soát và SUT với dữ liệu nhân tạo.
