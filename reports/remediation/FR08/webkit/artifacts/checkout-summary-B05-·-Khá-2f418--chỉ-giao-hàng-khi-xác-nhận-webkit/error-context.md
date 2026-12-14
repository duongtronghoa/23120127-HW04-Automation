# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-summary.spec.ts >> B05 · Khách xem địa chỉ mặc định hoặc nhập địa chỉ giao hàng khi xác nhận
- Location: tests\checkout-summary.spec.ts:7:7

# Error details

```
Error: Kỳ vọng giao diện của HW02; FR-04 mô tả địa chỉ mặc định, FR-08 chưa xác định rõ cách hiển thị địa chỉ ở Checkout.

expect(locator).toBeVisible() failed

Locator: getByRole('main').getByRole('textbox', { name: /địa chỉ/i }).or(getByRole('main').getByPlaceholder(/địa chỉ/i)).or(getByRole('main').getByText('15 Lê Lợi')).first()
Expected: visible
Timeout: 3500ms
Error: element(s) not found

Call log:
  - Kỳ vọng giao diện của HW02; FR-04 mô tả địa chỉ mặc định, FR-08 chưa xác định rõ cách hiển thị địa chỉ ở Checkout. with timeout 3500ms
  - waiting for getByRole('main').getByRole('textbox', { name: /địa chỉ/i }).or(getByRole('main').getByPlaceholder(/địa chỉ/i)).or(getByRole('main').getByText('15 Lê Lợi')).first()

```

```yaml
- banner:
  - link "EShop":
    - /url: /
  - navigation:
    - link "Giỏ hàng":
      - /url: /cart
    - link "Chào, Khách kiểm thử":
      - /url: /profile
    - button "Thoát"
- main:
  - heading "Xác Nhận Đơn Hàng" [level=2]
  - heading "Sản phẩm:" [level=3]
  - list:
    - listitem: Tai nghe AirPods Pro 2 x 1 — 6.000.000 ₫
  - text: "Tổng tiền thanh toán (VND):"
  - spinbutton: "6000000"
  - text: Mã Giảm Giá
  - textbox "Nhập mã giảm giá..."
  - button "Áp dụng" [disabled]
  - text: "Tổng thanh toán: 6.000.000 ₫"
  - button "Xác Nhận Thanh Toán"
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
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
  17 |       await expect(tieuDe).toHaveCount(1);
  18 |       await expect(tieuDe).toBeVisible();
  19 |       await expect(tieuDe).toContainText(/đặt hàng|đơn hàng|thanh toán/i);
  20 |       return;
  21 |     }
  22 |     if (ca.oracle === 'dia-chi') {
  23 |       const truong = noiDung.getByRole('textbox', { name: /địa chỉ/i })
  24 |         .or(noiDung.getByPlaceholder(/địa chỉ/i));
  25 |       const macDinh = noiDung.getByText(account.shipping_address, { exact: false });
> 26 |       await expect(truong.or(macDinh).first(), ca.rationale).toBeVisible();
     |                                                              ^ Error: Kỳ vọng giao diện của HW02; FR-04 mô tả địa chỉ mặc định, FR-08 chưa xác định rõ cách hiển thị địa chỉ ở Checkout.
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