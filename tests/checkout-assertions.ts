import {expect, type Page} from '@playwright/test';
import type {Item} from './cart';

export function amountPattern(amount:number) {
  const groups=amount.toLocaleString('en-US').split(',').join('[.,\\s]');
  return groups+'\\s*₫';
}

export async function expectTotal(page:Page, amount:number) {
  await expect(page.getByRole('main').getByText(/^Tổng thanh toán:/i))
    .toHaveText(new RegExp('^Tổng thanh toán:\\s*'+amountPattern(amount)+'$','i'));
}

export async function expectItems(page:Page, items:Item[]) {
  const rows=page.getByRole('main').getByRole('list').getByRole('listitem');
  await expect(rows).toHaveCount(items.length);
  for(const item of items){
    const row=rows.filter({hasText:item.name});
    await expect(row).toHaveCount(1);
    await expect(row).toContainText(new RegExp('x\\s*'+item.quantity+'\\b'));
    await expect(row).toContainText(new RegExp(amountPattern(item.price*item.quantity)+'$'));
  }
}
