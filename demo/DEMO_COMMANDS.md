# Lệnh trình diễn trên PowerShell

Mở hai terminal ở gốc dự án. Terminal thứ nhất chạy `node scripts/sut.cjs`. Terminal thứ hai chạy các lệnh sau.

```powershell
whoami
hostname
node scripts/matrix.cjs FR08 chromium .work/demo-mot-ca B06
node scripts/matrix.cjs FR08 all .work/demo-ba-trinh-duyet
npx playwright show-report .work/demo-ba-trinh-duyet/FR08/chromium/html
```

B06 có thể dùng với `--headed` trong lệnh trực tiếp `npx playwright test checkout-flow.spec.ts --project=chromium --grep B06 --headed`. Chọn tên thư mục mới khi quay lại. Mã thoát 1 ở cả nhóm có thể đến từ các ca phát hiện lỗi SUT.
