import {expect, type Page} from '@playwright/test';
export type Item = {name:string, price:number, quantity:number};
export async function openCart(page:Page, items:Item[]) {
  await page.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'});
  for (const item of items) {
    const title=page.getByRole('heading',{name:item.name,exact:true});
    const card=title.locator('..');
    if(item.quantity === 1) {
      await card.getByRole('button',{name:'Thêm vào giỏ',exact:true}).click();
    } else {
      await card.getByRole('link',{name:'Xem chi tiết'}).click();
      await page.getByRole('spinbutton').fill(String(item.quantity));
      const add=page.getByRole('button',{name:'Thêm vào giỏ hàng',exact:true});
      const added=page.getByRole('button',{name:'Đã thêm',exact:true});
      await add.click();
      // Bản EShop đã ghim bỏ qua lượt bấm đầu. Chỉ thử lại một lần nếu nút chưa đổi.
      if (await add.isVisible()) await add.click();
      await expect(added).toBeVisible();
      await page.getByRole('link',{name:'EShop',exact:true}).click();
    }
  }
  await page.getByRole('link',{name:'Giỏ hàng',exact:true}).click();
}
export async function openCheckout(page:Page,items:Item[]) {
  await openCart(page,items);
  await page.getByRole('button',{name:'Tiến hành thanh toán'}).click();
  await expect(page.getByRole('heading',{name:'Xác Nhận Đơn Hàng'})).toBeVisible();
}
