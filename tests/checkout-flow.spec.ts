import {test,expect} from './fixtures';
import {openCart,openCheckout} from './cart';
import {DatabaseSync} from 'node:sqlite';
import cases from '../test-data/checkout-flow.json';

function orders(userId:number) {
  const db = new DatabaseSync('.work/sut-runtime/database.sqlite',{readOnly:true});
  try {return db.prepare('SELECT total_amount FROM orders WHERE user_id=?').all(userId);}
  finally {db.close();}
}

for (const ca of cases) {
  test(ca.id+' · '+ca.title,async ({page,browser,account})=>{
    const heading = page.getByRole('heading',{name:'Giỏ hàng của bạn đang trống'});
    if(ca.oracle==='khach'){
      const guest=await browser.newPage();
      try {
        await guest.route('https://placehold.co/**',r=>r.abort());
        await openCart(guest,ca.items);
        await guest.getByRole('button',{name:'Tiến hành thanh toán'}).click();
        await expect(guest).toHaveURL(/\/login$/);
        await expect(guest.getByRole('button',{name:'Đăng nhập'})).toBeVisible();
      } finally {await guest.close();}
      return;
    }
    if(ca.oracle==='trong'){
      await openCart(page,ca.items);
      await expect(heading).toBeVisible();
      await expect(page.getByRole('button',{name:'Tiến hành thanh toán'})).toHaveCount(0);
      return;
    }
    if(ca.oracle==='bo-mon'){
      await openCart(page,ca.items);
      await page.getByRole('row').filter({hasText:ca.items[0].name}).getByRole('button',{name:'Xóa'}).click();
      await page.getByRole('button',{name:'Tiến hành thanh toán'}).click();
      await expect(page.getByRole('listitem')).toHaveCount(1);
      await expect(page.getByRole('listitem')).toContainText(ca.items[1].name);
      await expect(page.getByText(/^Tổng thanh toán:/)).toContainText(ca.total.toLocaleString('vi-VN'));
      return;
    }
    await openCheckout(page,ca.items);
    expect(orders(account.id)).toHaveLength(0);
    if(ca.oracle==='roi'){
      await page.getByRole('link',{name:'Giỏ hàng'}).click();
      await expect(page.getByRole('row').filter({hasText:ca.items[0].name})).toBeVisible();
      expect(orders(account.id)).toHaveLength(0);
      return;
    }
    await page.getByRole('button',{name:'Xác Nhận Thanh Toán'}).click();
    await expect(page.getByRole('heading',{name:'Thanh toán thành công!'})).toBeVisible();
    expect(orders(account.id)).toEqual([{total_amount:ca.total}]);
    if(ca.oracle==='don-gio'){
      await page.getByRole('link',{name:'Giỏ hàng'}).click();
      await expect(heading).toBeVisible();
    }
    if(ca.oracle==='lich-su'){
      await page.getByRole('link',{name:/Chào,/}).click();
      await expect(page.getByRole('row').filter({hasText:ca.total.toLocaleString('vi-VN')})).toHaveCount(1);
    }
  });
}
