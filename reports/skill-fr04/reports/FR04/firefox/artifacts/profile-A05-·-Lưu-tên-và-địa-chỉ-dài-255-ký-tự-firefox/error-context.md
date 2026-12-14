# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile.spec.ts >> A05 · Lưu tên và địa chỉ dài 255 ký tự
- Location: .work\kiem-chung-skill-bridge\profile.spec.ts:7:7

# Error details

```
Error: Điều kiện tiên quyết bị chặn

expect(received).not.toMatch(expected)

Expected pattern: not /điện thoại/iu
Received string:      "Số điện thoại không hợp lệ. Vui lòng nhập đúng 9-10 chữ số."
```

```
Error: Biên 255 lấy từ HW02. Chỉ đánh giá được độ dài nếu biểu mẫu vượt qua bước kiểm tra điện thoại.

expect(received).toMatch(expected)

Expected pattern: /thành công/iu
Received string:  "Số điện thoại không hợp lệ. Vui lòng nhập đúng 9-10 chữ số."
```

```
Error: Hồ sơ sau khi tải lại từ máy chủ

Hồ sơ sau khi tải lại từ máy chủ

expect(received).toEqual(expected) // deep equality

- Expected  - 3
+ Received  + 3

  Object {
-   "diaChi": "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
-   "sdt": "0912345678",
-   "ten": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
+   "diaChi": "15 Lê Lợi",
+   "sdt": "0987654321",
+   "ten": "Khách kiểm thử",
  }

Call Log:
- Timeout 3500ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - link "EShop" [ref=e5] [cursor=pointer]:
      - /url: /
    - navigation [ref=e6]:
      - link "Giỏ hàng" [ref=e7] [cursor=pointer]:
        - /url: /cart
      - generic [ref=e8]:
        - link "Chào, Khách kiểm thử" [ref=e9] [cursor=pointer]:
          - /url: /profile
        - button "Thoát" [ref=e10] [cursor=pointer]
  - main [ref=e11]:
    - generic [ref=e12]:
      - generic [ref=e13]:
        - heading "Hồ sơ của bạn" [level=2] [ref=e14]
        - generic [ref=e15]:
          - generic [ref=e16]:
            - generic [ref=e17]: Email (Không đổi)
            - textbox [disabled] [ref=e18]: hw04-f45aeaa2-9d9d-4a12-afaa-944b23a6c0f7@example.invalid
          - generic [ref=e19]:
            - generic [ref=e20]: Họ Tên
            - textbox [ref=e21]: Khách kiểm thử
          - generic [ref=e22]:
            - generic [ref=e23]: Số điện thoại
            - 'textbox "VD: 0912345678" [ref=e24]': "0987654321"
          - generic [ref=e25]:
            - generic [ref=e26]: Địa chỉ giao hàng
            - textbox "Nhập địa chỉ của bạn" [ref=e27]: 15 Lê Lợi
          - button "Cập nhật" [ref=e28] [cursor=pointer]
      - generic [ref=e29]:
        - heading "Lịch sử đơn hàng" [level=2] [ref=e30]
        - paragraph [ref=e31]: Bạn chưa có đơn hàng nào.
  - contentinfo [ref=e32]: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1  | import { expect, type Page, type TestInfo } from '@playwright/test';
  2  | import type cases from '../test-data/profile.json';
  3  | type Account = {email:string, name:string, phone:string, shipping_address:string};
  4  | export async function verifier({page,account}:{page:Page,account:Account}, thongTin:TestInfo, ca:typeof cases[number]) {
  5  |     await page.goto('/profile');
  6  |     const luu = page.getByRole('button', { name: 'Cập nhật', exact: true });
  7  |     const mau = page.locator('form').filter({ has: luu });
  8  |     const email = mau.locator('div').filter({ has: page.getByText('Email (Không đổi)', { exact: true }) }).getByRole('textbox');
  9  |     const ten = mau.locator('div').filter({ has: page.getByText('Họ Tên', { exact: true }) }).getByRole('textbox');
  10 |     const dienThoai = mau.getByPlaceholder('VD: 0912345678');
  11 |     const diaChi = mau.getByPlaceholder('Nhập địa chỉ của bạn');
  12 |     await expect(email).toHaveValue(account.email);
  13 |     if (ca.oracle === 'khoa-email') {
  14 |       await expect(email).toBeDisabled();
  15 |       return;
  16 |     }
  17 |     if (ca.oracle === 'khoa-vai-tro') {
  18 |       await expect(ten).toBeEditable();
  19 |       await expect(dienThoai).toBeEditable();
  20 |       await expect(diaChi).toBeEditable();
  21 |       await expect(mau.locator('input:not([type=hidden]):not(:disabled):not([readonly]), textarea:not(:disabled):not([readonly]), select:not(:disabled), [contenteditable=true]')).toHaveCount(ca.editableCount!);
  22 |       return;
  23 |     }
  24 |     const truoc = { ten: account.name, sdt: account.phone, diaChi: account.shipping_address };
  25 |     await expect(ten).toHaveValue(truoc.ten);
  26 |     await expect(dienThoai).toHaveValue(truoc.sdt);
  27 |     await expect(diaChi).toHaveValue(truoc.diaChi);
  28 |     await ten.fill(ca.name!);
  29 |     await dienThoai.fill(ca.phone!);
  30 |     await diaChi.fill(ca.address!);
  31 | 
  32 |     if (ca.oracle === 'thieu-ten') {
  33 |       await luu.click();
  34 |       await expect(ten).toBeFocused();
  35 |       expect(await ten.evaluate((o: HTMLInputElement) => o.validity.valueMissing)).toBe(true);
  36 |     } else {
  37 |       // Đóng hộp thoại ngay trong listener để thao tác bấm có thể kết thúc.
  38 |       const phanHoi = new Promise<string>((resolve) => {
  39 |         page.once('dialog', async hop => {
  40 |           const noiDung = hop.message();
  41 |           await hop.accept();
  42 |           resolve(noiDung);
  43 |         });
  44 |       });
  45 |       await luu.click();
  46 |       const ketQua = await phanHoi;
  47 |       await thongTin.attach('Thông tin phản hồi', { body: ketQua, contentType: 'text/plain;charset=utf-8' });
  48 |       if (ca.maskedByPhone && /^0\d{9,10}$/.test(ca.phone!) && /điện thoại/iu.test(ketQua)) {
  49 |         thongTin.annotations.push({
  50 |           type:'Oracle bị che khuất',
  51 |           description:'Số hợp lệ theo FR-04 bị từ chối trước khi đánh giá tên hoặc địa chỉ.',
  52 |         });
  53 |         expect.soft(ketQua, 'Điều kiện tiên quyết bị chặn').not.toMatch(/điện thoại/iu);
  54 |       }
  55 |       expect.soft(ketQua, ca.rationale).toMatch(new RegExp(ca.feedback!, 'iu'));
  56 |     }
  57 |     await page.reload();
  58 |     await expect(email).toHaveValue(account.email);
  59 |     const hopLe = ca.oracle === 'luu';
  60 |     await expect.poll(async () => ({
  61 |       ten: await ten.inputValue(),
  62 |       sdt: await dienThoai.inputValue(),
  63 |       diaChi: await diaChi.inputValue(),
> 64 |     }), {message:'Hồ sơ sau khi tải lại từ máy chủ'}).toEqual(
     |                                                       ^ Error: Hồ sơ sau khi tải lại từ máy chủ
  65 |       hopLe ? {ten:ca.name, sdt:ca.phone, diaChi:ca.address} : truoc
  66 |     );
  67 | }
  68 | 
```