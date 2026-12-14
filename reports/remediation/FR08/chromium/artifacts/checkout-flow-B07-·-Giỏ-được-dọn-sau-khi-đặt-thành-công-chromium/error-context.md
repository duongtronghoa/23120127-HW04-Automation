# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout-flow.spec.ts >> B07 · Giỏ được dọn sau khi đặt thành công
- Location: tests\checkout-flow.spec.ts:15:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Giỏ hàng của bạn đang trống' })
Expected: visible
Timeout: 3500ms
Error: element(s) not found

Call log:
  - Expect "soft toBeVisible" with timeout 3500ms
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

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('cell', { name: 'Tai nghe AirPods Pro 2', exact: true })
Expected: 0
Received: 1
Timeout:  3500ms

Call log:
  - Expect "soft toHaveCount" with timeout 3500ms
  - waiting for getByRole('cell', { name: 'Tai nghe AirPods Pro 2', exact: true })
    11 × locator resolved to 1 element
       - unexpected value "1"

```

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('button', { name: 'Tiến hành thanh toán' })
Expected: 0
Received: 1
Timeout:  3500ms

Call log:
  - Expect "toHaveCount" with timeout 3500ms
  - waiting for getByRole('button', { name: 'Tiến hành thanh toán' })
    11 × locator resolved to 1 element
       - unexpected value "1"

```

# Test source

```ts
  1  | import {test,expect} from './fixtures';
  2  | import {openCart,openCheckout} from './cart';
  3  | import {amountPattern,expectItems,expectTotal} from './checkout-assertions';
  4  | import {DatabaseSync} from 'node:sqlite';
  5  | import cases from '../test-data/checkout-flow.json';
  6  | 
  7  | type Order = {id:number,total_amount:number,status:string};
  8  | function orders(userId:number):Order[] {
  9  |   const db = new DatabaseSync('.work/sut-runtime/database.sqlite',{readOnly:true});
  10 |   try {return db.prepare('SELECT id,total_amount,status FROM orders WHERE user_id=?').all(userId) as Order[];}
  11 |   finally {db.close();}
  12 | }
  13 | 
  14 | for (const ca of cases) {
  15 |   test(ca.id+' · '+ca.title,async ({page,browser,account})=>{
  16 |     const heading = page.getByRole('heading',{name:'Giỏ hàng của bạn đang trống'});
  17 |     if(ca.oracle==='khach'){
  18 |       const guest=await browser.newPage();
  19 |       try {
  20 |         await guest.route('https://placehold.co/**',r=>r.abort());
  21 |         await openCart(guest,ca.items);
  22 |         const [alert] = await Promise.all([
  23 |           guest.waitForEvent('dialog',{timeout:3500}).then(async dialog=>{
  24 |             const alert={type:dialog.type(),message:dialog.message()};
  25 |             await dialog.dismiss();
  26 |             return alert;
  27 |           }),
  28 |           guest.getByRole('button',{name:'Tiến hành thanh toán'}).click(),
  29 |         ]);
  30 |         expect(alert).toEqual({type:'alert',message:ca.dialogMessage});
  31 |         await expect(guest).toHaveURL(/\/login$/);
  32 |         await expect(guest.getByRole('button',{name:'Sign In'})).toBeVisible();
  33 |       } finally {await guest.close();}
  34 |       return;
  35 |     }
  36 |     if(ca.oracle==='trong'){
  37 |       await openCart(page,ca.items);
  38 |       await expect(heading).toBeVisible();
  39 |       await expect(page.getByRole('button',{name:'Tiến hành thanh toán'})).toHaveCount(0);
  40 |       return;
  41 |     }
  42 |     if(ca.oracle==='bo-mon'){
  43 |       await openCart(page,ca.items);
  44 |       await page.getByRole('row').filter({hasText:ca.items[0].name}).getByRole('button',{name:'Xóa'}).click();
  45 |       await page.getByRole('button',{name:'Tiến hành thanh toán'}).click();
  46 |       await expectItems(page,ca.items.slice(1));
  47 |       await expectTotal(page,ca.total);
  48 |       return;
  49 |     }
  50 |     await openCheckout(page,ca.items);
  51 |     await expectItems(page,ca.items);
  52 |     await expectTotal(page,ca.total);
  53 |     expect(orders(account.id)).toHaveLength(0);
  54 |     if(ca.oracle==='roi'){
  55 |       await page.getByRole('link',{name:'Giỏ hàng'}).click();
  56 |       const row=page.getByRole('row').filter({has:page.getByRole('cell',{name:ca.items[0].name,exact:true})});
  57 |       await expect(row.getByRole('cell').nth(2)).toHaveText(String(ca.items[0].quantity));
  58 |       expect(orders(account.id)).toHaveLength(0);
  59 |       return;
  60 |     }
  61 |     await page.getByRole('button',{name:'Xác Nhận Thanh Toán'}).click();
  62 |     await expect(page.getByRole('heading',{name:'Thanh toán thành công!'})).toBeVisible();
  63 |     const saved=orders(account.id);
  64 |     expect(saved).toHaveLength(1);
  65 |     expect(saved[0]).toMatchObject({total_amount:ca.total,status:ca.orderStatus});
  66 |     if(ca.oracle==='don-gio'){
  67 |       await page.getByRole('link',{name:'Giỏ hàng'}).click();
  68 |       await expect.soft(heading).toBeVisible();
  69 |       await expect.soft(page.getByRole('cell',{name:ca.items[0].name,exact:true})).toHaveCount(0);
> 70 |       await expect(page.getByRole('button',{name:'Tiến hành thanh toán'})).toHaveCount(0);
     |                                                                            ^ Error: expect(locator).toHaveCount(expected) failed
  71 |     }
  72 |     if(ca.oracle==='lich-su'){
  73 |       await page.getByRole('link',{name:/Chào,/}).click();
  74 |       const id=page.getByRole('cell',{name:'#'+saved[0].id,exact:true});
  75 |       const row=page.getByRole('row').filter({has:id});
  76 |       await expect(row).toHaveCount(1);
  77 |       await expect(row.getByRole('cell',{name:new RegExp('^'+amountPattern(ca.total)+'$')})).toBeVisible();
  78 |       await expect(row.getByRole('cell',{name:ca.displayStatus,exact:true})).toBeVisible();
  79 |     }
  80 |   });
  81 | }
  82 | 
```