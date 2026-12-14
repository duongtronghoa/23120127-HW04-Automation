# Kiểm thử giao diện với Codex

Nguồn duy nhất là [SKILL.md cấp dự án](../.agents/skills/kiem-thu-giao-dien/SKILL.md). Codex CLI 0.174.0 phát hiện tệp này ở phạm vi repo. Mở HW04 trong Codex, chọn `$kiem-thu-giao-dien` và cung cấp mã FR, đặc tả, ca thủ công, URL, vai trò và thư mục mới. [Tài liệu Codex](https://learn.chatgpt.com/docs/build-skills).

Agent khảo sát UI, rà soát ca, tạo hoặc sửa dữ liệu, adapter, fixture và assertions. Generator trong `scripts/generate.cjs` chỉ xác thực dữ liệu, tạo import và đăng ký các ca. [Manifest hồ sơ](examples/ho-so.json) có thể dùng làm mẫu. Để demo, sao manifest sang thư mục riêng và đặt đầu ra ngoài `tests/`. Giữ bản gốc khi sửa spec và để runner chạy với `--spec` riêng.

Đã kiểm chứng trên FR-04 bằng App Server, mới sinh spec và chạy ba trình duyệt. [Sự kiện gọi Skill](../ai-audit/skill-fr04/README.md) · [Hướng dẫn quay](../demo/AGENT_SKILL_DEMO.md).
