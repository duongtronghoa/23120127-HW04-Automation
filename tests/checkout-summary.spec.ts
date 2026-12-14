import { test, expect } from './fixtures';
import { openCheckout } from './cart';
import { expectItems, expectTotal } from './checkout-assertions';
import cases from '../test-data/checkout-summary.json';

for (const ca of cases) {
  test(`${ca.id} · ${ca.title}`, async ({ page, account }, info) => {
    await openCheckout(page, ca.items);
    const noiDung = page.getByRole('main');
    await expect(noiDung.getByRole('button', { name: 'Xác Nhận Thanh Toán' })).toBeVisible();

    if (ca.oracle === 'tieu-de') {
      const headings = await noiDung.getByRole('heading').evaluateAll(nodes =>
        nodes.map(el => ({tag:el.tagName.toLowerCase(),text:el.textContent?.trim()})));
      await info.attach('Cấu trúc tiêu đề trang', {body:JSON.stringify(headings,null,2),contentType:'application/json'});
      const tieuDe = page.locator('h1');
      await expect(tieuDe).toHaveCount(1);
      await expect(tieuDe).toBeVisible();
      await expect(tieuDe).toContainText(/đặt hàng|đơn hàng|thanh toán/i);
      return;
    }
    if (ca.oracle === 'dia-chi') {
      const truong = noiDung.getByRole('textbox', { name: /địa chỉ/i })
        .or(noiDung.getByPlaceholder(/địa chỉ/i));
      const macDinh = noiDung.getByText(account.shipping_address, { exact: false });
      await expect(truong.or(macDinh).first(), ca.rationale).toBeVisible();
      return;
    }
    await expectTotal(page,ca.total!);
    if (ca.oracle === 'tong-chi-doc') {
      const tongTien = noiDung.getByText('Tổng tiền thanh toán (VND):',{exact:true}).locator('..');
      const oNhapTong = tongTien.getByRole('spinbutton');
      const attributes = await oNhapTong.evaluateAll(nodes => nodes.map(node => {
        const input = node as HTMLInputElement;
        return {type:input.type,readOnly:input.readOnly,disabled:input.disabled,value:input.value};
      }));
      await info.attach('Thuộc tính riêng ô tổng tiền', {body:JSON.stringify(attributes,null,2),contentType:'application/json'});
      if (await oNhapTong.count()) await expect(oNhapTong).not.toBeEditable();
      return;
    }
    await expectItems(page,ca.items);
  });
}
