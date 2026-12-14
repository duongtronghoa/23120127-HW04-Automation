# Giải thích sửa mã AI

## Ví dụ chính FR-04

Mở [bản gốc](../ai-audit/raw/INT-0002/profile.spec.ts#L18) dòng 18–22 và [fixture](../test-data/fixture.json). Mở [bản hiện hành](../tests/profile-case.ts#L24) dòng 24–27 và dòng 58–66.

Bản AI gốc lấy mốc như sau.

```ts
const truoc = {
  ten: await ten.inputValue(),
  sdt: await dienThoai.inputValue(),
  diaChi: await diaChi.inputValue(),
};
```

Bản sửa dùng dữ liệu đã gán cho tài khoản thử, rồi so khớp hồ sơ trước khi nhập.

```ts
const truoc = { ten: account.name, sdt: account.phone, diaChi: account.shipping_address };
await expect(ten).toHaveValue(truoc.ten);
await expect(dienThoai).toHaveValue(truoc.sdt);
await expect(diaChi).toHaveValue(truoc.diaChi);
```

Sau tải lại, `expect.poll` đọc lại cả bộ dữ liệu để xác minh trạng thái lưu bền.

**Ví dụ giả định về ca đạt sai.** Nếu địa chỉ fixture là “15 Lê Lợi” mà lỗi tải trang làm ô địa chỉ chứa “Địa chỉ cũ”, bản AI sẽ lấy “Địa chỉ cũ” làm mốc. Sau cập nhật bị từ chối, cùng giá trị sai có thể làm phần assertion lưu bền đạt. Bản sửa phát hiện ngay giá trị nạp sai trước thao tác. Đây là tình huống minh họa, tách khỏi danh sách lỗi EShop đã ghi nhận.

```powershell
git show a9d792f4 -- tests/profile.spec.ts
```

**Lời thoại khoảng một phút.** “Ở bản mã AI ban đầu, ba trường hồ sơ được đọc trực tiếp trên trang và lưu thành biến trước. Trong ca nhập sai, kịch bản so dữ liệu sau tải lại với chính biến đó. Giả sử trang đã hiển thị sai địa chỉ từ đầu và tiếp tục hiển thị cùng một giá trị sau tải lại, phép so vẫn có thể đạt. Tôi mở fixture để xem dữ liệu đã chuẩn bị cho tài khoản. Bản sửa lấy mốc từ fixture, đối chiếu cả ba trường trước khi nhập và dùng expect.poll sau khi tải lại. Hai lần đối chiếu cho thấy trang đã nạp đúng dữ liệu và thao tác có lưu thay đổi đúng kỳ vọng hay không. Đây là cách kiểm duyệt oracle, vì việc bấm nút hoặc thấy thông báo chưa chứng minh trạng thái đã lưu.”

## Dự phòng C09 FR-17

Mở [bản sinh gốc](../ai-audit/raw/INT-0004/coupons.spec.ts#L24) dòng 24–28. Bản này dùng `khongHopLe.first().toBeFocused()`. Điều đó chỉ chứng minh trường sai đầu tiên đang có focus.

Mở [bản hiện hành](../tests/coupons.spec.ts#L65) và [dữ liệu C09](../test-data/coupons.json#L96). Dữ liệu xác định trường lượt sử dụng và `expectedValidity: "rangeUnderflow"`. Kịch bản kiểm đúng cờ của trường đó. C10–C12 dùng `valueMissing`.

```powershell
git show ceeb7b78 -- tests/coupons.spec.ts test-data/coupons.json
```

Commit trên đưa vào kiểm theo trường. Vòng khắc phục dùng JSON để chọn cờ và bỏ nhánh kiểm lặp ở C10.
