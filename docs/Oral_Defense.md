# Chuẩn bị vấn đáp 5–7 phút

1. **Vì sao ba nhóm?** HW02 chọn FR-04, FR-08 và FR-17 ở ba pool web. Đối chiếu EXE gốc trong ma trận. Phần mobile không thuộc bài HW04.
2. **Playwright kiểm gì?** Runner mở trang, thực hiện thao tác qua locator và so kết quả theo oracle. Ví dụ B06 thêm sản phẩm, xác nhận thành công và kiểm đúng một đơn.
3. **Dữ liệu ngoài và fixture là gì?** Bộ ca đọc JSON. Fixture tạo tài khoản riêng và dọn sau test. Trong C03 chỉ xóa mã thử vừa tạo. B09 mở phiên khách riêng.
4. **Vì sao dùng locator theo vai trò?** Dựa vào nút và nhãn hiển thị thật. Với trường hồ sơ thiếu liên kết label, tìm trong form và dùng placeholder hoặc vùng nhãn chính xác. B09 minh họa việc đối chiếu nhãn Sign In.
5. **Ba mẫu assertion?** A01 kiểm khóa, B02 đếm dòng, B09 kiểm URL. A02 đọc giá trị sau reload. B06 xác minh tác động nghiệp vụ.
6. **Cách xử lý chờ không ổn định?** Chờ trạng thái cụ thể. Đăng ký dialog trước khi bấm. C09 kiểm đúng validity của trường với giá trị 0. Thư mục báo cáo có thời gian, ảnh và mã thoát.
7. **Sửa AI ở đâu?** Mở bản gốc INT-0002 và commit a9d792f. Giá trị từ fixture xác lập oracle ban đầu và phép so sau reload. Ở C09–C12, commit ceeb7b7 xác nhận đúng trường vi phạm.
8. **Lỗi đã xác nhận?** A02 và A03 quan sát số hợp lệ bị từ chối, B07 cho thấy giỏ còn sản phẩm. Mở ảnh trong báo cáo lỗi. A04 không thể kết luận biên tên vì luồng dừng ở bước điện thoại.
9. **Cách dùng kỹ năng lại?** Manifest chỉ định adapter, fixture, dữ liệu và đầu ra. Bộ sinh tạo spec, người dùng chịu trách nhiệm xác minh oracle và locator với ứng dụng mới.
10. **AI làm phần nào?** Nêu chính xác Main Agent, Subagent, cách thay đổi mã và phần sinh viên đã kiểm duyệt trực tiếp sau khi thực hiện.
