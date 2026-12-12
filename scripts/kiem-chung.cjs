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
 const root=path.resolve('reports/execution');
 try {
  const checks=[];
  for(const fr of ['FR04','FR08','FR17'])for(const name of ['chromium','firefox','webkit']){
   const dir=path.join(root,fr,name);
   const meta=JSON.parse(fs.readFileSync(path.join(dir,'run.json')));
   await page.goto(pathToFileURL(path.join(dir,'html/index.html')).href);
   const banner='Run by: 23120127 | '+meta.start;
   await page.getByText(banner,{exact:true}).waitFor({state:'visible',timeout:10000});
   checks.push({feature:fr,browser:name,browserVersion:versions[name],banner});
  }
  fs.writeFileSync('reports/HTML_Verification.json',JSON.stringify(checks,null,2)+'\n');
  console.log('Đã mở và xác minh nội dung hiển thị của '+checks.length+' báo cáo.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
