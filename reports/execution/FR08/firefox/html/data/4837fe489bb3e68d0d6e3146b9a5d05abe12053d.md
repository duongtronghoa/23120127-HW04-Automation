# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-summary.spec.ts >> B04 · Trang xác nhận có đúng một tiêu đề cấp một mô tả việc đặt hàng
- Location: tests\checkout-summary.spec.ts:12:7

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('heading', { level: 1 })
Expected: 1
Received: 0
Timeout:  3500ms

Call log:
  - Expect "toHaveCount" with timeout 3500ms
  - waiting for getByRole('heading', { level: 1 })
    11 × locator resolved to 0 elements
       - unexpected value "0"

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
      - heading "Xác Nhận Đơn Hàng" [level=2] [ref=e13]
      - generic [ref=e14]:
        - heading "Sản phẩm:" [level=3] [ref=e15]
        - list [ref=e16]:
          - listitem [ref=e17]: iPhone 15 Pro Max x 1 — 30.000.000 ₫
      - generic [ref=e18]:
        - generic [ref=e19]: "Tổng tiền thanh toán (VND):"
        - spinbutton [ref=e20]: "30000000"
      - generic [ref=e21]:
        - generic [ref=e22]: Mã Giảm Giá
        - generic [ref=e23]:
          - textbox "Nhập mã giảm giá..." [ref=e24]
          - button "Áp dụng" [disabled] [ref=e25]
      - generic [ref=e27]: "Tổng thanh toán: 30.000.000 ₫"
      - button "Xác Nhận Thanh Toán" [ref=e28] [cursor=pointer]
  - contentinfo [ref=e29]: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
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
> 19 |       await expect(tieuDe).toHaveCount(1);
     |                            ^ Error: expect(locator).toHaveCount(expected) failed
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
  34 |       if (await oNhapTong.count()) await expect(oNhapTong).not.toBeEditable();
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