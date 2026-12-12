// Mỗi lần gọi Playwright sinh một báo cáo HTML và một tệp kết quả gốc.
const { spawnSync } = require('node:child_process');
const fs=require('node:fs'), path=require('node:path');
const groups={FR04:'profile.spec.ts',FR08:'checkout-.*.spec.ts',FR17:'coupons.spec.ts'};
const [fr='all',engine='all',base='reports/execution',id]=process.argv.slice(2);
const engines=['chromium','firefox','webkit'];
if((fr!=='all' && !groups[fr]) || (engine!=='all' && !engines.includes(engine))) throw Error('Chọn FR04/FR08/FR17 và chromium/firefox/webkit hoặc all');
let failed=false;
for(const [name,pattern] of Object.entries(groups)){
 if(fr!=='all' && fr!==name) continue;
 for(const browser of engines){
  if(engine!=='all' && engine!==browser) continue;
  const start=new Date();
  const dir=path.resolve(base,name,browser);
  if(fs.existsSync(dir)) throw Error('Thư mục kết quả đã tồn tại. Chọn đường dẫn mới: '+dir);
  fs.mkdirSync(dir,{recursive:true});
  const args=[require.resolve('@playwright/test/cli'),'test',pattern,'--project',browser];
  if(id)args.push('--grep','^.*\\b'+id+'\\b');
  const result=spawnSync(process.execPath,args,{encoding:'utf8',env:{...process.env,HW04_START:start.toISOString(),HW04_REPORT:dir},maxBuffer:32*1024*1024});
  fs.writeFileSync(path.join(dir,'execution.log'),(result.stdout||'')+(result.stderr||''));
  const end=new Date();
  fs.writeFileSync(path.join(dir,'run.json'),JSON.stringify({feature:name,browser,start:start.toISOString(),end:end.toISOString(),exitCode:result.status},null,2));
  console.log(name,browser,'mã thoát',result.status,dir);
  if(result.error)throw result.error;
  if(result.status!==0)failed=true;
 }
}
process.exitCode=failed?1:0;
