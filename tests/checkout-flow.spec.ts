import {test,expect} from './fixtures';
import {openCart,openCheckout} from './cart';
import {amountPattern,expectItems,expectTotal} from './checkout-assertions';
import {DatabaseSync} from 'node:sqlite';
import cases from '../test-data/checkout-flow.json';

type Order = {id:number,total_amount:number,status:string};
function orders(userId:number):Order[] {
  const db = new DatabaseSync('.work/sut-runtime/database.sqlite',{readOnly:true});
  try {return db.prepare('SELECT id,total_amount,status FROM orders WHERE user_id=?').all(userId) as Order[];}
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
        const [alert] = await Promise.all([
          guest.waitForEvent('dialog',{timeout:3500}).then(async dialog=>{
            const alert={type:dialog.type(),message:dialog.message()};
            await dialog.dismiss();
            return alert;
          }),
          guest.getByRole('button',{name:'Tiến hành thanh toán'}).click(),
        ]);
        expect(alert).toEqual({type:'alert',message:ca.dialogMessage});
        await expect(guest).toHaveURL(/\/login$/);
        await expect(guest.getByRole('button',{name:'Sign In'})).toBeVisible();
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
      await expectItems(page,ca.items.slice(1));
      await expectTotal(page,ca.total);
      return;
    }
    await openCheckout(page,ca.items);
    await expectItems(page,ca.items);
    await expectTotal(page,ca.total);
    expect(orders(account.id)).toHaveLength(0);
    if(ca.oracle==='roi'){
      await page.getByRole('link',{name:'Giỏ hàng'}).click();
      const row=page.getByRole('row').filter({has:page.getByRole('cell',{name:ca.items[0].name,exact:true})});
      await expect(row.getByRole('cell').nth(2)).toHaveText(String(ca.items[0].quantity));
      expect(orders(account.id)).toHaveLength(0);
      return;
    }
    await page.getByRole('button',{name:'Xác Nhận Thanh Toán'}).click();
    await expect(page.getByRole('heading',{name:'Thanh toán thành công!'})).toBeVisible();
    const saved=orders(account.id);
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({total_amount:ca.total,status:ca.orderStatus});
    if(ca.oracle==='don-gio'){
      await page.getByRole('link',{name:'Giỏ hàng'}).click();
      await expect.soft(heading).toBeVisible();
      await expect.soft(page.getByRole('cell',{name:ca.items[0].name,exact:true})).toHaveCount(0);
      await expect(page.getByRole('button',{name:'Tiến hành thanh toán'})).toHaveCount(0);
    }
    if(ca.oracle==='lich-su'){
      await page.getByRole('link',{name:/Chào,/}).click();
      const id=page.getByRole('cell',{name:'#'+saved[0].id,exact:true});
      const row=page.getByRole('row').filter({has:id});
      await expect(row).toHaveCount(1);
      await expect(row.getByRole('cell',{name:new RegExp('^'+amountPattern(ca.total)+'$')})).toBeVisible();
      await expect(row.getByRole('cell',{name:ca.displayStatus,exact:true})).toBeVisible();
    }
  });
}
