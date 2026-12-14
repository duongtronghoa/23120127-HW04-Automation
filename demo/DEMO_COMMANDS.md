# Lệnh quay trên Windows PowerShell

Chạy từ thư mục gốc HW04. Thực hiện các bước cài đặt trong [README](../README.md) nếu máy chưa có phụ thuộc.

## Môi trường và SUT

```powershell
node scripts/kiem-tra-moi-truong.cjs
node scripts/sut.cjs
```

Giữ terminal đang chạy SUT. Nếu báo cả ba dịch vụ đã chạy, dùng phiên đang có. Trong terminal thứ hai, chạy `node scripts/kiem-tra-moi-truong.cjs --require-sut` trước khi bấm ghi hình.

## Chạy B06

```powershell
whoami
hostname
$demo = ".work/demo-$(Get-Date -Format yyyyMMdd-HHmmss)"
node scripts/matrix.cjs FR08 chromium "$demo/b06" B06 --headed --slow 220
```

`--slow 220` là tùy chọn quay, tính bằng ms. Bỏ tùy chọn này để thao tác ở tốc độ thường. Bộ chính thức chạy headless ở tốc độ mặc định. B06 chạy một lần trên Chromium. Dùng lệnh tiếp theo để trình bày đủ ba engine.

## Chạy toàn bộ FR-08

```powershell
node scripts/matrix.cjs FR08 all "$demo/fr08"
node scripts/kiem-chung.cjs "$demo/fr08" FR08
```

Chọn biến `$demo` mới nếu chạy lại. Lệnh runner bảo toàn thư mục đã tồn tại. Mã thoát 1 có thể đến từ một assertion thất bại. Phần kiểm chứng mở HTML và tổng hợp theo JSON. Nếu preflight hỏng, log ghi không khởi động được trình duyệt hoặc HTML/JSON thiếu thì kiểm tra môi trường. Khi log chỉ ra ca, assertion, dữ liệu và report hợp lệ, đối chiếu [báo cáo lỗi](../bugs/Bug_Report.md) để phân biệt lỗi SUT, giới hạn oracle và lỗi kịch bản.

## Mở báo cáo

```powershell
Invoke-Item (Resolve-Path "$demo/b06/FR08/chromium/html/index.html")
Invoke-Item (Resolve-Path "$demo/fr08/FR08/chromium/html/index.html")
Invoke-Item (Resolve-Path "$demo/fr08/FR08/firefox/html/index.html")
Invoke-Item (Resolve-Path "$demo/fr08/FR08/webkit/html/index.html")
```

Nếu trình duyệt hạn chế tài nguyên khi mở tệp trực tiếp, dùng `npx.cmd playwright show-report "$demo/fr08/FR08/chromium/html"`. Dừng máy chủ báo cáo bằng Ctrl+C trước khi mở engine tiếp theo bằng lệnh này.
