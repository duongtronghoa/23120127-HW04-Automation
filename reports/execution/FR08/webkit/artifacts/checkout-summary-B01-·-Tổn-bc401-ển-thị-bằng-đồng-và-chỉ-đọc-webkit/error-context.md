# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-summary.spec.ts >> B01 · Tổng tiền từ giỏ hiển thị bằng đồng và chỉ đọc
- Location: tests\checkout-summary.spec.ts:12:7

# Error details

```
Error: expect(locator).not.toBeEditable() failed

Locator:  getByRole('main').getByRole('spinbutton')
Expected: not editable
Received: editable
Timeout:  3500ms

Call log:
  - Expect "not toBeEditable" with timeout 3500ms
  - waiting for getByRole('main').getByRole('spinbutton')
    11 × locator resolved to <input type="number" value="30000000" class="border p-2 rounded text-red-600 font-bold"/>
       - unexpected value "editable"

```

```yaml
- spinbutton: "30000000"
```

# Test source

```ts
  1  | import { test, expect } from './fixtures';
  2  | import { openCheckout } from './cart';
  3  | import cases from '../test-data/checkout-summary.json';
  4  | 
  5  | // Chấp nhận cách phân nhóm hàng nghìn theo ngôn ngữ trình duyệt.
  6  | function tien(giaTri: number) {
  7  |   const nhom = giaTri.toLocaleString('en-US').split(',');
  8  |   return nhom.join('[.,\\s]') + '\\s*₫';
  9  | }
  10 | 
  11 | for (const ca of cases) {
  12 |   test(`${ca.id} · ${ca.title}`, async ({ page, account }) => {
  13 |     await openCheckout(page, ca.items);
  14 |     const noiDung = page.getByRole('main');
  15 |     await expect(noiDung.getByRole('button', { name: 'Xác Nhận Thanh Toán' })).toBeVisible();
  16 | 
  17 |     if (ca.oracle === 'tieu-de') {
  18 |       const tieuDe = page.getByRole('heading', { level: 1 });
  19 |       await expect(tieuDe).toHaveCount(1);
  20 |       await expect(tieuDe).toContainText(/đặt hàng|đơn hàng|thanh toán/i);
  21 |       return;
  22 |     }
  23 |     if (ca.oracle === 'dia-chi') {
  24 |       const truong = noiDung.getByRole('textbox', { name: /địa chỉ/i })
  25 |         .or(noiDung.getByPlaceholder(/địa chỉ/i));
  26 |       const macDinh = noiDung.getByText(account.shipping_address, { exact: false });
  27 |       await expect(truong.or(macDinh).first(), ca.rationale).toBeVisible();
  28 |       return;
  29 |     }
  30 |     const tong = noiDung.getByText(/^Tổng thanh toán:/i);
  31 |     await expect(tong).toContainText(new RegExp(tien(ca.total!) + '$'));
  32 |     if (ca.oracle === 'tong-chi-doc') {
  33 |       const oNhapTong = noiDung.getByRole('spinbutton');
> 34 |       if (await oNhapTong.count()) await expect(oNhapTong).not.toBeEditable();
     |                                                                ^ Error: expect(locator).not.toBeEditable() failed
  35 |       return;
  36 |     }
  37 |     const danhSach = noiDung.getByRole('list').getByRole('listitem');
  38 |     await expect(danhSach).toHaveCount(ca.items.length);
  39 |     for (const hang of ca.items) {
  40 |       const dong = danhSach.filter({ hasText: hang.name });
  41 |       await expect(dong).toHaveCount(1);
  42 |       await expect(dong).toContainText(new RegExp('x\\s*' + hang.quantity + '\\b'));
  43 |       await expect(dong).toContainText(new RegExp(tien(hang.quantity * hang.price) + '$'));
  44 |     }
  45 |   });
  46 | }
  47 | 
```