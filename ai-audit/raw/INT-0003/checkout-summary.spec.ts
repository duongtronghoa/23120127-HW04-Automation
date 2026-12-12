import { test, expect } from './fixtures';
import { openCheckout } from './cart';
import cases from '../test-data/checkout-summary.json';

// Chấp nhận cách phân nhóm hàng nghìn theo ngôn ngữ trình duyệt.
function tien(giaTri: number) {
  const nhom = giaTri.toLocaleString('en-US').split(',');
  return nhom.join('[.,\\s]') + '\\s*₫';
}

for (const ca of cases) {
  test(`${ca.id} · ${ca.title}`, async ({ page, account }) => {
    await openCheckout(page, ca.items);
    const noiDung = page.getByRole('main');
    await expect(noiDung.getByRole('button', { name: 'Xác Nhận Thanh Toán' })).toBeVisible();

    if (ca.oracle === 'tieu-de') {
      const tieuDe = page.getByRole('heading', { level: 1 });
      await expect(tieuDe).toHaveCount(1);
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
    const tong = noiDung.getByText(/^Tổng thanh toán:/i);
    await expect(tong).toContainText(new RegExp(tien(ca.total!) + '$'));
    if (ca.oracle === 'tong-chi-doc') {
      const oNhapTong = noiDung.getByRole('spinbutton');
      if (await oNhapTong.count()) await expect(oNhapTong).not.toBeEditable();
      return;
    }
    const danhSach = noiDung.getByRole('list').getByRole('listitem');
    await expect(danhSach).toHaveCount(ca.items.length);
    for (const hang of ca.items) {
      const dong = danhSach.filter({ hasText: hang.name });
      await expect(dong).toHaveCount(1);
      await expect(dong).toContainText(new RegExp('x\\s*' + hang.quantity + '\\b'));
      await expect(dong).toContainText(new RegExp(tien(hang.quantity * hang.price) + '$'));
    }
  });
}
