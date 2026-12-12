# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: coupons.spec.ts >> C08 · Từ chối giá trị đơn tối thiểu âm
- Location: tests\coupons.spec.ts:60:7

# Error details

```
Error: Mã bị từ chối không xuất hiện trong danh sách đã nạp lại

expect(locator).toHaveCount(expected) failed

Locator:  getByRole('row').filter({ has: getByRole('cell', { name: 'HW04755FA000', exact: true }) })
Expected: 0
Received: 1
Timeout:  3500ms

Call log:
  - Mã bị từ chối không xuất hiện trong danh sách đã nạp lại with timeout 3500ms
  - waiting for getByRole('row').filter({ has: getByRole('cell', { name: 'HW04755FA000', exact: true }) })
    11 × locator resolved to 1 element
       - unexpected value "1"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - heading "EShop Admin" [level=1] [ref=e5]
    - list [ref=e6]:
      - listitem [ref=e7] [cursor=pointer]: Dashboard
      - listitem [ref=e8] [cursor=pointer]: Danh mục
      - listitem [ref=e9] [cursor=pointer]: Sản phẩm
      - listitem [ref=e10] [cursor=pointer]: Mã Giảm Giá
      - listitem [ref=e11] [cursor=pointer]: Đơn hàng
      - listitem [ref=e12] [cursor=pointer]: Người dùng
      - listitem [ref=e13] [cursor=pointer]: Đăng xuất
  - generic [ref=e15]:
    - heading "Quản lý Mã Giảm Giá" [level=2] [ref=e16]
    - generic [ref=e17]:
      - heading "Tạo mã giảm giá mới" [level=3] [ref=e18]
      - generic [ref=e19]:
        - 'textbox "Mã coupon (VD: SAVE10)" [ref=e20]'
        - combobox [ref=e21]:
          - option "Phần trăm (%)" [selected]
          - option "Số tiền cố định (₫)"
        - spinbutton [ref=e22]
        - spinbutton [ref=e23]: "0"
        - textbox [ref=e24]:
          - /placeholder: Ngày hết hạn
        - spinbutton [ref=e25]: "1"
      - button "Tạo mã" [ref=e26] [cursor=pointer]
    - table [ref=e27]:
      - rowgroup [ref=e28]:
        - row "Mã Loại Giá trị Đơn tối thiểu Hết hạn Giới hạn/người Hành động" [ref=e29]:
          - columnheader "Mã" [ref=e30]
          - columnheader "Loại" [ref=e31]
          - columnheader "Giá trị" [ref=e32]
          - columnheader "Đơn tối thiểu" [ref=e33]
          - columnheader "Hết hạn" [ref=e34]
          - columnheader "Giới hạn/người" [ref=e35]
          - columnheader "Hành động" [ref=e36]
      - rowgroup [ref=e37]:
        - row "SAVE10 Phần trăm 10% 300.000 ₫ 2099-12-31 1 lần Xóa" [ref=e38]:
          - cell "SAVE10" [ref=e39]
          - cell "Phần trăm" [ref=e40]
          - cell "10%" [ref=e41]
          - cell "300.000 ₫" [ref=e42]
          - cell "2099-12-31" [ref=e43]
          - cell "1 lần" [ref=e44]
          - cell "Xóa" [ref=e45]:
            - button "Xóa" [ref=e46] [cursor=pointer]
        - row "BIGBUY Cố định 50.000 ₫ 500.000 ₫ 2099-12-31 1 lần Xóa" [ref=e47]:
          - cell "BIGBUY" [ref=e48]
          - cell "Cố định" [ref=e49]
          - cell "50.000 ₫" [ref=e50]
          - cell "500.000 ₫" [ref=e51]
          - cell "2099-12-31" [ref=e52]
          - cell "1 lần" [ref=e53]
          - cell "Xóa" [ref=e54]:
            - button "Xóa" [ref=e55] [cursor=pointer]
        - row "VIP100 Cố định 100.000 ₫ 300.000 ₫ 2099-12-31 2 lần Xóa" [ref=e56]:
          - cell "VIP100" [ref=e57]
          - cell "Cố định" [ref=e58]
          - cell "100.000 ₫" [ref=e59]
          - cell "300.000 ₫" [ref=e60]
          - cell "2099-12-31" [ref=e61]
          - cell "2 lần" [ref=e62]
          - cell "Xóa" [ref=e63]:
            - button "Xóa" [ref=e64] [cursor=pointer]
        - row "EXPIRED Phần trăm 20% 100.000 ₫ Hết hạn 1 lần Xóa" [ref=e65]:
          - cell "EXPIRED" [ref=e66]
          - cell "Phần trăm" [ref=e67]
          - cell "20%" [ref=e68]
          - cell "100.000 ₫" [ref=e69]
          - cell "Hết hạn" [ref=e70]
          - cell "1 lần" [ref=e71]
          - cell "Xóa" [ref=e72]:
            - button "Xóa" [ref=e73] [cursor=pointer]
        - row "HW046E8EB3FF Cố định 0 ₫ 100.000 ₫ 2099-12-31 1 lần Xóa" [ref=e74]:
          - cell "HW046E8EB3FF" [ref=e75]
          - cell "Cố định" [ref=e76]
          - cell "0 ₫" [ref=e77]
          - cell "100.000 ₫" [ref=e78]
          - cell "2099-12-31" [ref=e79]
          - cell "1 lần" [ref=e80]
          - cell "Xóa" [ref=e81]:
            - button "Xóa" [ref=e82] [cursor=pointer]
        - row "HW040A38AD69 Phần trăm 150% 100.000 ₫ 2099-12-31 1 lần Xóa" [ref=e83]:
          - cell "HW040A38AD69" [ref=e84]
          - cell "Phần trăm" [ref=e85]
          - cell "150%" [ref=e86]
          - cell "100.000 ₫" [ref=e87]
          - cell "2099-12-31" [ref=e88]
          - cell "1 lần" [ref=e89]
          - cell "Xóa" [ref=e90]:
            - button "Xóa" [ref=e91] [cursor=pointer]
        - row "HW04755FA000 Cố định 20.000 ₫ -10.000 ₫ 2099-12-31 1 lần Xóa" [ref=e92]:
          - cell "HW04755FA000" [ref=e93]
          - cell "Cố định" [ref=e94]
          - cell "20.000 ₫" [ref=e95]
          - cell "-10.000 ₫" [ref=e96]
          - cell "2099-12-31" [ref=e97]
          - cell "1 lần" [ref=e98]
          - cell "Xóa" [ref=e99]:
            - button "Xóa" [ref=e100] [cursor=pointer]
```

# Test source

```ts
  1   | import type { Page, Locator } from '@playwright/test';
  2   | import { test, expect } from './fixtures';
  3   | import cases from '../test-data/coupons.json';
  4   | 
  5   | type Ca = typeof cases[number];
  6   | 
  7   | function dongMa(page: Page, ma: string) {
  8   |   return page.getByRole('row').filter({ has: page.getByRole('cell', { name: ma, exact: true }) });
  9   | }
  10  | 
  11  | async function nhap(page: Page, ma: string, ca: Ca, giaTri = ca.value) {
  12  |   const mau = page.locator('form').filter({ has: page.getByRole('button', { name: 'Tạo mã' }) });
  13  |   await mau.getByPlaceholder('Mã coupon', { exact: false }).fill(ma);
  14  |   await mau.getByRole('combobox').selectOption(ca.type);
  15  |   await mau.getByPlaceholder(/Giá trị %|Số tiền/).fill(giaTri);
  16  |   await mau.getByPlaceholder(/Đơn tối thiểu/).fill(ca.min);
  17  |   await mau.getByPlaceholder('Ngày hết hạn').fill(ca.date);
  18  |   await mau.getByPlaceholder(/Số lần dùng tối đa/).fill(ca.uses);
  19  |   return mau;
  20  | }
  21  | 
  22  | async function gui(page: Page, mau: Locator) {
  23  |   const nut = mau.getByRole('button', { name: 'Tạo mã' });
  24  |   const khongHopLe = mau.locator('input:invalid');
  25  |   if (await khongHopLe.count()) {
  26  |     await nut.click();
  27  |     await expect(khongHopLe).toHaveCount(1);
  28  |     return { html: true, status: 0 };
  29  |   }
  30  |   const [phanHoi] = await Promise.all([
  31  |     page.waitForResponse(r => r.request().method() === 'POST' && new URL(r.url()).pathname === '/api/admin/coupons'),
  32  |     nut.click(),
  33  |   ]);
  34  |   return { html: false, status: phanHoi.status() };
  35  | }
  36  | 
  37  | async function docLai(page: Page) {
  38  |   // Chờ một hàng dữ liệu của danh mục seed để tránh đọc bảng rỗng lúc React đang nạp.
  39  |   await page.reload();
  40  |   await page.getByText('Mã Giảm Giá', { exact: true }).click();
  41  |   await expect(page.getByRole('table').getByRole('button', { name: 'Xóa' }).first()).toBeVisible();
  42  | }
  43  | 
  44  | function tien(giaTri: string) {
  45  |   const tachNhom = Number(giaTri).toLocaleString('en-US').split(',').join('[.,\\s]');
  46  |   return new RegExp('^' + tachNhom + '\\s*₫$');
  47  | }
  48  | 
  49  | async function doiChieu(dong: Locator, ca: Ca) {
  50  |   await expect(dong).toHaveCount(1);
  51  |   const o = dong.getByRole('cell');
  52  |   await expect(o.nth(1)).toHaveText(ca.type === 'percent' ? 'Phần trăm' : 'Cố định');
  53  |   await expect(o.nth(2)).toHaveText(ca.type === 'percent' ? ca.value + '%' : tien(ca.value));
  54  |   await expect(o.nth(3)).toHaveText(tien(ca.min));
  55  |   await expect(o.nth(4)).toHaveText(ca.date);
  56  |   await expect(o.nth(5)).toHaveText(ca.uses + ' lần');
  57  | }
  58  | 
  59  | for (const ca of cases) {
  60  |   test(`${ca.id} · ${ca.title}`, async ({ adminPage: page, couponCode }, thongTin) => {
  61  |     try {
  62  |       const dong = dongMa(page, couponCode);
  63  |       const mau = await nhap(page, ca.oracle === 'trong-ma' ? '' : couponCode, ca);
  64  |       const ketQua = await gui(page, mau);
  65  |       if (ca.oracle === 'tu-choi' || ca.oracle === 'trong-ma') {
  66  |         if (ketQua.html && ca.invalidField) {
  67  |           const field = mau.getByPlaceholder(ca.invalidField, {exact:false});
  68  |           const reason = await field.evaluate((el: HTMLInputElement) => ({
  69  |             thieu: el.validity.valueMissing, duoiBien: el.validity.rangeUnderflow,
  70  |           }));
  71  |           expect(ca.uses === '0' ? reason.duoiBien : reason.thieu,
  72  |             'Trường đang thử phải là trường chặn gửi').toBe(true);
  73  |         }
  74  |         if (ca.oracle === 'trong-ma') {
  75  |           expect(ketQua.html, 'Trình duyệt yêu cầu nhập mã trước khi gửi').toBe(true);
  76  |           const oMa = mau.getByPlaceholder('Mã coupon', { exact: false });
  77  |           expect(await oMa.evaluate((o: HTMLInputElement) => o.validity.valueMissing)).toBe(true);
  78  |         }
  79  |         await docLai(page);
> 80  |         await expect(dong, 'Mã bị từ chối không xuất hiện trong danh sách đã nạp lại').toHaveCount(0);
      |                                                                                        ^ Error: Mã bị từ chối không xuất hiện trong danh sách đã nạp lại
  81  |         expect(ketQua.html || (ketQua.status >= 400 && ketQua.status < 500)).toBe(true);
  82  |         return;
  83  |       }
  84  |       expect(ketQua.status).toBeGreaterThanOrEqual(200);
  85  |       expect(ketQua.status).toBeLessThan(300);
  86  |       await expect(dong).toBeVisible();
  87  |       if (ca.oracle === 'xoa') {
  88  |         await dong.getByRole('button', { name: 'Xóa' }).click();
  89  |         await expect(dong).toHaveCount(0);
  90  |         await docLai(page);
  91  |         await expect(dong).toHaveCount(0);
  92  |         return;
  93  |       }
  94  |       if (ca.oracle === 'trung') {
  95  |         await nhap(page, couponCode, ca, ca.secondValue);
  96  |         const trung = await gui(page, mau);
  97  |         await docLai(page);
  98  |         await doiChieu(dong, ca);
  99  |         expect(ca.errorStatuses, 'HW02 yêu cầu phản hồi lỗi nhập trùng mã').toContain(trung.status);
  100 |         return;
  101 |       }
  102 |       await docLai(page);
  103 |       await doiChieu(dong, ca);
  104 |     } catch (loi) {
  105 |       await thongTin.attach('Ảnh trang quản trị khi lỗi', { body: await page.screenshot(), contentType: 'image/png' });
  106 |       throw loi;
  107 |     }
  108 |   });
  109 | }
  110 | 
```