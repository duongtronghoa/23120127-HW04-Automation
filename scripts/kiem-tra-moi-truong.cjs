const fs = require('node:fs');
const {spawnSync} = require('node:child_process');

(async ()=>{
  if(Number(process.versions.node.split('.')[0])<22) throw Error('Cần Node.js có node:sqlite, phiên bản đã thử là 25.9.0.');
  require('node:sqlite');
  for(const file of ['.sut/backend/node_modules/sqlite3/package.json',
                     '.sut/frontend-web/node_modules/vite/package.json',
                     '.sut/frontend-admin/node_modules/vite/package.json']){
    if(!fs.existsSync(file)) throw Error('Thiếu phụ thuộc EShop: '+file+'. Xem README.');
  }
  const git=spawnSync('git',['-C','.sut','rev-parse','HEAD'],{encoding:'utf8'});
  if(git.stdout?.trim()!=='85af3ba875c88283615e22cb108f13e2fccaf0e9')
    throw Error('Checkout EShop chưa đúng commit ghim trong README.');
  let engines;
  try { engines = require('playwright'); }
  catch { throw Error('Chạy npm ci trong thư mục HW04.'); }
  console.log('Node.js '+process.versions.node+', Playwright '+require('playwright/package.json').version);
  for(const engine of ['chromium','firefox','webkit']){
    const browser=await engines[engine].launch(engine==='chromium'?{channel:'chromium'}:{});
    console.log(engine+' '+browser.version()+' — khởi động được');
    await browser.close();
  }
  const urls=['http://localhost:3000/api/products','http://localhost:5173/','http://localhost:5174/'];
  const ready=[];
  for (const url of urls) {
    let connected=false;
    try { connected=(await fetch(url,{signal:AbortSignal.timeout(2500)})).ok; }
    catch {}
    ready.push(connected);
    console.log(url+' — '+(connected?'đang phục vụ':'chưa truy cập được'));
  }
  if(ready.every(Boolean)&&fs.existsSync('.work/sut-runtime/database.sqlite')){
    console.log('Môi trường và cả ba dịch vụ đã sẵn sàng.');
  }else if(!ready.some(Boolean)){
    if(process.argv.includes('--require-sut')) throw Error('Chưa có SUT chạy.');
    console.log('Công cụ đã sẵn sàng. Mở terminal riêng và chạy node scripts/sut.cjs.');
  }else{
    throw Error('SUT chưa sẵn sàng đồng bộ hoặc thiếu SQLite thử nghiệm. Kiểm tra terminal SUT.');
  }
})().catch(error=>{console.error(error.message);process.exitCode=1;});
