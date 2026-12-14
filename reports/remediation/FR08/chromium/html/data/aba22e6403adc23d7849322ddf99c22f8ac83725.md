# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-summary.spec.ts >> B04 · Trang xác nhận có đúng một tiêu đề cấp một mô tả việc đặt hàng
- Location: tests\checkout-summary.spec.ts:7:7

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('h1')
Expected: 1
Received: 0
Timeout:  3500ms

Call log:
  - Expect "toHaveCount" with timeout 3500ms
  - waiting for locator('h1')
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
  3  | import { expectItems, expectTotal } from './checkout-assertions';
  4  | import cases from '../test-data/checkout-summary.json';
  5  | 
  6  | for (const ca of cases) {
  7  |   test(`${ca.id} · ${ca.title}`, async ({ page, account }, info) => {
  8  |     await openCheckout(page, ca.items);
  9  |     const noiDung = page.getByRole('main');
  10 |     await expect(noiDung.getByRole('button', { name: 'Xác Nhận Thanh Toán' })).toBeVisible();
  11 | 
  12 |     if (ca.oracle === 'tieu-de') {
  13 |       const headings = await noiDung.getByRole('heading').evaluateAll(nodes =>
  14 |         nodes.map(el => ({tag:el.tagName.toLowerCase(),text:el.textContent?.trim()})));
  15 |       await info.attach('Cấu trúc tiêu đề trang', {body:JSON.stringify(headings,null,2),contentType:'application/json'});
  16 |       const tieuDe = page.locator('h1');
> 17 |       await expect(tieuDe).toHaveCount(1);
     |                            ^ Error: expect(locator).toHaveCount(expected) failed
  18 |       await expect(tieuDe).toBeVisible();
  19 |       await expect(tieuDe).toContainText(/đặt hàng|đơn hàng|thanh toán/i);
  20 |       return;
  21 |     }
  22 |     if (ca.oracle === 'dia-chi') {
  23 |       const truong = noiDung.getByRole('textbox', { name: /địa chỉ/i })
  24 |         .or(noiDung.getByPlaceholder(/địa chỉ/i));
  25 |       const macDinh = noiDung.getByText(account.shipping_address, { exact: false });
  26 |       await expect(truong.or(macDinh).first(), ca.rationale).toBeVisible();
  27 |       return;
  28 |     }
  29 |     await expectTotal(page,ca.total!);
  30 |     if (ca.oracle === 'tong-chi-doc') {
  31 |       const tongTien = noiDung.getByText('Tổng tiền thanh toán (VND):',{exact:true}).locator('..');
  32 |       const oNhapTong = tongTien.getByRole('spinbutton');
  33 |       const attributes = await oNhapTong.evaluateAll(nodes => nodes.map(node => {
  34 |         const input = node as HTMLInputElement;
  35 |         return {type:input.type,readOnly:input.readOnly,disabled:input.disabled,value:input.value};
  36 |       }));
  37 |       await info.attach('Thuộc tính riêng ô tổng tiền', {body:JSON.stringify(attributes,null,2),contentType:'application/json'});
  38 |       if (await oNhapTong.count()) await expect(oNhapTong).not.toBeEditable();
  39 |       return;
  40 |     }
  41 |     await expectItems(page,ca.items);
  42 |   });
  43 | }
  44 | 
```