import { expect, type Page, type TestInfo } from '@playwright/test';
import type cases from '../test-data/profile.json';
type Account = {email:string, name:string, phone:string, shipping_address:string};
export async function verifier({page,account}:{page:Page,account:Account}, thongTin:TestInfo, ca:typeof cases[number]) {
    await page.goto('/profile');
    const luu = page.getByRole('button', { name: 'Cập nhật', exact: true });
    const mau = page.locator('form').filter({ has: luu });
    const email = mau.locator('div').filter({ has: page.getByText('Email (Không đổi)', { exact: true }) }).getByRole('textbox');
    const ten = mau.locator('div').filter({ has: page.getByText('Họ Tên', { exact: true }) }).getByRole('textbox');
    const dienThoai = mau.getByPlaceholder('VD: 0912345678');
    const diaChi = mau.getByPlaceholder('Nhập địa chỉ của bạn');
    await expect(email).toHaveValue(account.email);
    if (ca.oracle === 'khoa-email') {
      await expect(email).toBeDisabled();
      return;
    }
    if (ca.oracle === 'khoa-vai-tro') {
      await expect(ten).toBeEditable();
      await expect(dienThoai).toBeEditable();
      await expect(diaChi).toBeEditable();
      await expect(mau.locator('input:not([type=hidden]):not(:disabled):not([readonly]), textarea:not(:disabled):not([readonly]), select:not(:disabled), [contenteditable=true]')).toHaveCount(ca.editableCount!);
      return;
    }
    const truoc = { ten: account.name, sdt: account.phone, diaChi: account.shipping_address };
    await expect(ten).toHaveValue(truoc.ten);
    await expect(dienThoai).toHaveValue(truoc.sdt);
    await expect(diaChi).toHaveValue(truoc.diaChi);
    await ten.fill(ca.name!);
    await dienThoai.fill(ca.phone!);
    await diaChi.fill(ca.address!);

    if (ca.oracle === 'thieu-ten') {
      await luu.click();
      await expect(ten).toBeFocused();
      expect(await ten.evaluate((o: HTMLInputElement) => o.validity.valueMissing)).toBe(true);
    } else {
      // Đóng hộp thoại ngay trong listener để thao tác bấm có thể kết thúc.
      const phanHoi = new Promise<string>((resolve) => {
        page.once('dialog', async hop => {
          const noiDung = hop.message();
          await hop.accept();
          resolve(noiDung);
        });
      });
      await luu.click();
      const ketQua = await phanHoi;
      await thongTin.attach('Thông tin phản hồi', { body: ketQua, contentType: 'text/plain;charset=utf-8' });
      if (ca.maskedByPhone && /^0\d{9,10}$/.test(ca.phone!) && /điện thoại/iu.test(ketQua)) {
        thongTin.annotations.push({
          type:'Oracle bị che khuất',
          description:'Số hợp lệ theo FR-04 bị từ chối trước khi đánh giá tên hoặc địa chỉ.',
        });
        expect.soft(ketQua, 'Điều kiện tiên quyết bị chặn').not.toMatch(/điện thoại/iu);
      }
      expect.soft(ketQua, ca.rationale).toMatch(new RegExp(ca.feedback!, 'iu'));
    }
    await page.reload();
    await expect(email).toHaveValue(account.email);
    const hopLe = ca.oracle === 'luu';
    await expect.poll(async () => ({
      ten: await ten.inputValue(),
      sdt: await dienThoai.inputValue(),
      diaChi: await diaChi.inputValue(),
    }), {message:'Hồ sơ sau khi tải lại từ máy chủ'}).toEqual(
      hopLe ? {ten:ca.name, sdt:ca.phone, diaChi:ca.address} : truoc
    );
}
