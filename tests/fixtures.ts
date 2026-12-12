import {test as base, expect, type Page} from '@playwright/test';
import {DatabaseSync} from 'node:sqlite';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import seed from '../test-data/fixture.json';

const dbPath = path.resolve('.work/sut-runtime/database.sqlite');
type Account = typeof seed & {email:string, id:number, password:string};
type Fixtures = {account:Account, adminPage:Page, couponCode:string};
export const test = base.extend<Fixtures>({
  account: async ({}, use) => {
    if (!fs.existsSync(dbPath)) throw Error('Chạy node scripts/sut.cjs trước khi kiểm thử');
    const db = new DatabaseSync(dbPath);
    db.exec('PRAGMA busy_timeout=5000');
    const id = randomUUID();
    const account = {...seed,email:seed.prefix+'-'+id+'@'+seed.domain,password:randomUUID(),id:0};
    const result = db.prepare('INSERT INTO users(name,email,password,phone,shipping_address) VALUES(?,?,?,?,?)')
      .run(account.name,account.email,account.password,account.phone,account.shipping_address);
    account.id=Number(result.lastInsertRowid);
    try { await use(account); } finally {
      db.prepare('DELETE FROM orders WHERE user_id=?').run(account.id);
      db.prepare('DELETE FROM users WHERE id=? AND email=?').run(account.id,account.email);
      db.close();
    }
  },
  page: async ({page,account},use) => {
    const session=await page.request.post('http://localhost:3000/api/login',{data:{email:account.email,password:account.password}});
    expect(session.ok(),'Tạo phiên người mua').toBeTruthy();
    const token=(await session.json()).token;
    await page.addInitScript(token=>{if(location.origin==='http://localhost:5173')localStorage.setItem('token',token);},token);
    await page.route('https://placehold.co/**', route=>route.abort());
    await use(page);
  },
  adminPage: async ({browser,account},use) => {
    const db = new DatabaseSync(dbPath);
    db.prepare("UPDATE users SET role='admin' WHERE id=?").run(account.id);
    db.close();
    const page=await browser.newPage({locale:'vi-VN'});
    try {
      await page.goto('http://localhost:5174');
      await page.getByPlaceholder('Email').fill(account.email);
      await page.getByPlaceholder('Password').fill(account.password);
      await page.getByRole('button',{name:'Login'}).click();
      await page.getByText('Mã Giảm Giá',{exact:true}).click();
      await expect(page.getByRole('heading',{name:'Quản lý Mã Giảm Giá'})).toBeVisible();
      await use(page);
    } finally { await page.close(); }
  },
  couponCode: async ({},use) => {
    const code = 'HW04'+randomUUID().slice(0,8).toUpperCase();
    try {await use(code);} finally {
      const db=new DatabaseSync(dbPath);
      db.prepare('DELETE FROM coupons WHERE code=?').run(code);
      db.close();
    }
  }
});
export {expect};
