# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-flow.spec.ts >> B07 · Giỏ được dọn sau khi đặt thành công
- Location: tests\checkout-flow.spec.ts:13:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Giỏ hàng của bạn đang trống' })
Expected: visible
Timeout: 3500ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 3500ms
  - waiting for getByRole('heading', { name: 'Giỏ hàng của bạn đang trống' })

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
  - heading "Giỏ Hàng" [level=2]
  - table:
    - rowgroup:
      - row "Sản phẩm Giá Số lượng Thành tiền Thao tác":
        - columnheader "Sản phẩm"
        - columnheader "Giá"
        - columnheader "Số lượng"
        - columnheader "Thành tiền"
        - columnheader "Thao tác"
    - rowgroup:
      - row "Tai nghe AirPods Pro 2 6.000.000 ₫ 1 6.000.000 ₫ Xóa":
        - cell "Tai nghe AirPods Pro 2"
        - cell "6.000.000 ₫"
        - cell "1"
        - cell "6.000.000 ₫"
        - cell "Xóa":
          - button "Xóa"
  - text: "Tổng tạm tính: 6.000.000 ₫"
  - link "← Mua tiếp":
    - /url: /
  - button "Tiến hành thanh toán"
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1  | import {test,expect} from './fixtures';
  2  | import {openCart,openCheckout} from './cart';
  3  | import {DatabaseSync} from 'node:sqlite';
  4  | import cases from '../test-data/checkout-flow.json';
  5  | 
  6  | function orders(userId:number) {
  7  |   const db = new DatabaseSync('.work/sut-runtime/database.sqlite',{readOnly:true});
  8  |   try {return db.prepare('SELECT total_amount FROM orders WHERE user_id=?').all(userId);}
  9  |   finally {db.close();}
  10 | }
  11 | 
  12 | for (const ca of cases) {
  13 |   test(ca.id+' · '+ca.title,async ({page,browser,account})=>{
  14 |     const heading = page.getByRole('heading',{name:'Giỏ hàng của bạn đang trống'});
  15 |     if(ca.oracle==='khach'){
  16 |       const guest=await browser.newPage();
  17 |       try {
  18 |         await guest.route('https://placehold.co/**',r=>r.abort());
  19 |         await openCart(guest,ca.items);
  20 |         await guest.getByRole('button',{name:'Tiến hành thanh toán'}).click();
  21 |         await expect(guest).toHaveURL(/\/login$/);
  22 |         await expect(guest.getByRole('button',{name:'Sign In'})).toBeVisible();
  23 |       } finally {await guest.close();}
  24 |       return;
  25 |     }
  26 |     if(ca.oracle==='trong'){
  27 |       await openCart(page,ca.items);
  28 |       await expect(heading).toBeVisible();
  29 |       await expect(page.getByRole('button',{name:'Tiến hành thanh toán'})).toHaveCount(0);
  30 |       return;
  31 |     }
  32 |     if(ca.oracle==='bo-mon'){
  33 |       await openCart(page,ca.items);
  34 |       await page.getByRole('row').filter({hasText:ca.items[0].name}).getByRole('button',{name:'Xóa'}).click();
  35 |       await page.getByRole('button',{name:'Tiến hành thanh toán'}).click();
  36 |       await expect(page.getByRole('listitem')).toHaveCount(1);
  37 |       await expect(page.getByRole('listitem')).toContainText(ca.items[1].name);
  38 |       await expect(page.getByText(/^Tổng thanh toán:/)).toContainText(ca.total.toLocaleString('vi-VN'));
  39 |       return;
  40 |     }
  41 |     await openCheckout(page,ca.items);
  42 |     expect(orders(account.id)).toHaveLength(0);
  43 |     if(ca.oracle==='roi'){
  44 |       await page.getByRole('link',{name:'Giỏ hàng'}).click();
  45 |       await expect(page.getByRole('row').filter({hasText:ca.items[0].name})).toBeVisible();
  46 |       expect(orders(account.id)).toHaveLength(0);
  47 |       return;
  48 |     }
  49 |     await page.getByRole('button',{name:'Xác Nhận Thanh Toán'}).click();
  50 |     await expect(page.getByRole('heading',{name:'Thanh toán thành công!'})).toBeVisible();
  51 |     expect(orders(account.id)).toEqual([{total_amount:ca.total}]);
  52 |     if(ca.oracle==='don-gio'){
  53 |       await page.getByRole('link',{name:'Giỏ hàng'}).click();
> 54 |       await expect(heading).toBeVisible();
     |                             ^ Error: expect(locator).toBeVisible() failed
  55 |     }
  56 |     if(ca.oracle==='lich-su'){
  57 |       await page.getByRole('link',{name:/Chào,/}).click();
  58 |       await expect(page.getByRole('row').filter({hasText:ca.total.toLocaleString('vi-VN')})).toHaveCount(1);
  59 |     }
  60 |   });
  61 | }
  62 | 
```