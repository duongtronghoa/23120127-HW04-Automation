const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium,firefox,webkit}=require('playwright');
(async()=>{
 const versions={};
 for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch(name==='chromium'?{channel:'chromium'}:{});
  versions[name]=browser.version();
  await browser.close();
 }
 const browser=await chromium.launch({channel:'chromium'});
 const page=await browser.newPage();
 const [base,selected]=process.argv.slice(2);
 const root=path.resolve(base || 'reports/execution');
 const features=selected?[selected]:['FR04','FR08','FR17'];
 if(features.some(f=>!/^FR\d\d$/.test(f))) throw Error('Mã chức năng không hợp lệ.');
 try {
  const checks=[];
  for(const fr of features)for(const name of ['chromium','firefox','webkit']){
   const dir=path.join(root,fr,name);
   const meta=JSON.parse(fs.readFileSync(path.join(dir,'run.json')));
   await page.goto(pathToFileURL(path.join(dir,'html/index.html')).href);
   const banner='Run by: 23120127 | '+meta.start;
   await page.getByText(banner,{exact:true}).waitFor({state:'visible',timeout:10000});
   const raw=JSON.parse(fs.readFileSync(path.join(dir,'raw.json')));
   if(raw.config.metadata['Run by']!=='23120127' || raw.config.metadata['Thời điểm ISO']!==meta.start)
     throw Error('Metadata HTML và JSON không khớp: '+dir);
   const counts={passed:0,failed:0,skipped:0,timedOut:0,interrupted:0};
   const cases=[];
   function collect(suite) {
    for (const spec of suite.specs ?? []) {
     for (const test of spec.tests) {
      if(test.projectName!==name || test.results.length!==1)throw Error('Sai engine hoặc số lượt chạy: '+spec.title);
      const status=test.results[0].status;
      if(!Object.hasOwn(counts,status))throw Error('Trạng thái chưa hỗ trợ: '+status);
      counts[status]++;
      cases.push({id:spec.title.split(' ')[0],status});
     }
    }
    for(const child of suite.suites ?? [])collect(child);
   }
   raw.suites.forEach(collect);
   if(!cases.length||raw.errors.length||new Set(cases.map(c=>c.id)).size!==cases.length)
      throw Error('Lượt chạy thiếu ca, trùng ca hoặc có lỗi runner: '+dir);
   checks.push({feature:fr,browser:name,browserVersion:versions[name],banner,counts,cases});
  }
  if(base){
   fs.writeFileSync(path.join(root,'verification.json'),JSON.stringify(checks,null,2)+'\n');
   const rows=checks.map(r=>`| ${r.feature} | ${r.browser} ${r.browserVersion} | ${r.counts.passed} | ${r.counts.failed} | ${r.counts.skipped+r.counts.timedOut+r.counts.interrupted} | [HTML](${r.feature}/${r.browser}/html/index.html) |`);
   fs.writeFileSync(path.join(root,'summary.md'),['# Kết quả thực thi','','| Chức năng | Trình duyệt | Đạt | Thất bại | Trạng thái khác | Báo cáo |','|---|---|---:|---:|---:|---|',...rows,''].join('\n'));
  }
  console.log('Đã mở và xác minh nội dung hiển thị của '+checks.length+' báo cáo.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
