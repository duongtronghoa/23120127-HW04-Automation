import type { Page, Locator } from '@playwright/test';
import { test, expect } from './fixtures';
import cases from '../test-data/coupons.json';

type Ca = typeof cases[number];

function dongMa(page: Page, ma: string) {
  return page.getByRole('row').filter({ has: page.getByRole('cell', { name: ma, exact: true }) });
}

async function nhap(page: Page, ma: string, ca: Ca, giaTri = ca.value) {
  const mau = page.locator('form').filter({ has: page.getByRole('button', { name: 'Tạo mã' }) });
  await mau.getByPlaceholder('Mã coupon', { exact: false }).fill(ma);
  await mau.getByRole('combobox').selectOption(ca.type);
  await mau.getByPlaceholder(/Giá trị %|Số tiền/).fill(giaTri);
  await mau.getByPlaceholder(/Đơn tối thiểu/).fill(ca.min);
  await mau.getByPlaceholder('Ngày hết hạn').fill(ca.date);
  await mau.getByPlaceholder(/Số lần dùng tối đa/).fill(ca.uses);
  return mau;
}

async function gui(page: Page, mau: Locator) {
  const nut = mau.getByRole('button', { name: 'Tạo mã' });
  const khongHopLe = mau.locator('input:invalid');
  if (await khongHopLe.count()) {
    await nut.click();
    await expect(khongHopLe).toHaveCount(1);
    return { html: true, status: 0 };
  }
  const [phanHoi] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'POST' && new URL(r.url()).pathname === '/api/admin/coupons'),
    nut.click(),
  ]);
  return { html: false, status: phanHoi.status() };
}

async function docLai(page: Page) {
  // Chờ một hàng dữ liệu của danh mục seed để tránh đọc bảng rỗng lúc React đang nạp.
  await page.reload();
  await page.getByText('Mã Giảm Giá', { exact: true }).click();
  await expect(page.getByRole('table').getByRole('button', { name: 'Xóa' }).first()).toBeVisible();
}

function tien(giaTri: string) {
  const tachNhom = Number(giaTri).toLocaleString('en-US').split(',').join('[.,\\s]');
  return new RegExp('^' + tachNhom + '\\s*₫$');
}

async function doiChieu(dong: Locator, ca: Ca) {
  await expect(dong).toHaveCount(1);
  const o = dong.getByRole('cell');
  await expect(o.nth(1)).toHaveText(ca.type === 'percent' ? 'Phần trăm' : 'Cố định');
  await expect(o.nth(2)).toHaveText(ca.type === 'percent' ? ca.value + '%' : tien(ca.value));
  await expect(o.nth(3)).toHaveText(tien(ca.min));
  await expect(o.nth(4)).toHaveText(ca.date);
  await expect(o.nth(5)).toHaveText(ca.uses + ' lần');
}

for (const ca of cases) {
  test(`${ca.id} · ${ca.title}`, async ({ adminPage: page, couponCode }, thongTin) => {
    try {
      const dong = dongMa(page, couponCode);
      const mau = await nhap(page, ca.oracle === 'trong-ma' ? '' : couponCode, ca);
      const ketQua = await gui(page, mau);
      if (ca.oracle === 'tu-choi' || ca.oracle === 'trong-ma') {
        if (ketQua.html && ca.invalidField) {
          const field = mau.getByPlaceholder(ca.invalidField, {exact:false});
          const reason = await field.evaluate((el: HTMLInputElement) => ({
            thieu: el.validity.valueMissing, duoiBien: el.validity.rangeUnderflow,
          }));
          expect(ca.uses === '0' ? reason.duoiBien : reason.thieu,
            'Trường đang thử phải là trường chặn gửi').toBe(true);
        }
        if (ca.oracle === 'trong-ma') {
          expect(ketQua.html, 'Trình duyệt yêu cầu nhập mã trước khi gửi').toBe(true);
          const oMa = mau.getByPlaceholder('Mã coupon', { exact: false });
          expect(await oMa.evaluate((o: HTMLInputElement) => o.validity.valueMissing)).toBe(true);
        }
        await docLai(page);
        await expect(dong, 'Mã bị từ chối không xuất hiện trong danh sách đã nạp lại').toHaveCount(0);
        expect(ketQua.html || (ketQua.status >= 400 && ketQua.status < 500)).toBe(true);
        return;
      }
      expect(ketQua.status).toBeGreaterThanOrEqual(200);
      expect(ketQua.status).toBeLessThan(300);
      await expect(dong).toBeVisible();
      if (ca.oracle === 'xoa') {
        await dong.getByRole('button', { name: 'Xóa' }).click();
        await expect(dong).toHaveCount(0);
        await docLai(page);
        await expect(dong).toHaveCount(0);
        return;
      }
      if (ca.oracle === 'trung') {
        await nhap(page, couponCode, ca, ca.secondValue);
        const trung = await gui(page, mau);
        await docLai(page);
        await doiChieu(dong, ca);
        expect(ca.errorStatuses, 'HW02 yêu cầu phản hồi lỗi nhập trùng mã').toContain(trung.status);
        return;
      }
      await docLai(page);
      await doiChieu(dong, ca);
    } catch (loi) {
      await thongTin.attach('Ảnh trang quản trị khi lỗi', { body: await page.screenshot(), contentType: 'image/png' });
      throw loi;
    }
  });
}
