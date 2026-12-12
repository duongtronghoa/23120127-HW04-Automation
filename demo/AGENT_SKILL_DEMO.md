# Trình diễn Agent Skill
Mở `agent-skill/SKILL.md`, manifest `agent-skill/examples/ho-so.json`, JSON và hàm verifier. Trong phiên làm bài Codex đọc quy trình và chạy generator đã biên soạn, sinh spec đăng ký đủ 13 ca FR-04. Hiện tại lệnh chạy lại cùng dữ liệu an toàn vì tệp sinh giống nội dung đã lưu.

```powershell
node agent-skill/scripts/generate.cjs agent-skill/examples/ho-so.json
node scripts/matrix.cjs FR04 all .work/demo-skill
```

Mở báo cáo ba engine. Lấy A01 minh họa trạng thái chỉ đọc và A02 minh họa hồ sơ hợp lệ bị từ chối. Khi đổi chức năng, tạo manifest, dữ liệu và hàm kiểm tra mới. Cơ chế kích hoạt Codex bằng tên kỹ năng đã cài chưa được trình diễn.
