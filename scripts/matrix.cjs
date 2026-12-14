// Mỗi lần gọi Playwright sinh một báo cáo HTML và một tệp kết quả gốc.
const { spawnSync } = require('node:child_process');
const fs=require('node:fs'), path=require('node:path');
const groups={FR04:'profile.spec.ts',FR08:'checkout-.*.spec.ts',FR17:'coupons.spec.ts'};
const [fr='all',engine='all',base='reports/execution',...rest]=process.argv.slice(2);
const {parseArgs} = require('node:util');
const {values,positionals}=parseArgs({args:rest,allowPositionals:true,options:{
 headed:{type:'boolean'},slow:{type:'string'},spec:{type:'string'},list:{type:'boolean'},
}});
const [id]=positionals;
const engines=['chromium','firefox','webkit'];
if((fr!=='all' && !Object.hasOwn(groups,fr)) || (engine!=='all' && !engines.includes(engine))) throw Error('Chọn FR04/FR08/FR17 và chromium/firefox/webkit hoặc all');
if(positionals.length>1 || (id && !/^[A-Z]\d+$/.test(id))) throw Error('Mã ca không hợp lệ.');
if(values.slow && (!values.headed || !/^\d{1,3}$/.test(values.slow))) throw Error('--slow nhận 0–999 ms và cần --headed.');
const spec = values.spec && fs.realpathSync(values.spec);
if(spec && (fr==='all'||path.isAbsolute(path.relative('.',spec))||path.relative('.',spec).startsWith('..')||!spec.endsWith('.spec.ts'))) {
 throw Error('--spec cần tệp .spec.ts trong dự án và một FR.');
}
let failed=false;
for(const [name,pattern] of Object.entries(groups)){
 if(fr!=='all' && fr!==name) continue;
 for(const browser of engines){
  if(engine!=='all' && engine!==browser) continue;
  const start=new Date();
  const dir=path.resolve(base,name,browser);
  if(!values.list) {
   if(fs.existsSync(dir)) throw Error('Thư mục kết quả đã tồn tại. Chọn đường dẫn mới: '+dir);
   fs.mkdirSync(dir,{recursive:true});
  }
  const specPattern=spec ? path.basename(spec).replaceAll('.','\\.')+'$' : pattern;
  const args=[require.resolve('@playwright/test/cli'),'test',specPattern,'--project',browser];
  if(id)args.push('--grep','^.*\\b'+id+'\\b');
  if(values.headed)args.push('--headed');
  if(values.list)args.push('--list','--reporter=list');
  const result=spawnSync(process.execPath,args,{encoding:'utf8',env:{...process.env,HW04_START:start.toISOString(),HW04_REPORT:dir,
   HW04_DEMO_SLOW:values.slow || '0',HW04_TEST_DIR:spec ? path.dirname(spec) : ''},maxBuffer:32*1024*1024});
  if(result.error)throw result.error;
  if(values.list){
   process.stdout.write(result.stdout || '');
   process.stderr.write(result.stderr || '');
   if(result.status!==0)failed=true;
   continue;
  }
  fs.writeFileSync(path.join(dir,'execution.log'),(result.stdout||'')+(result.stderr||''));
  const end=new Date();
  fs.writeFileSync(path.join(dir,'run.json'),JSON.stringify({feature:name,browser,start:start.toISOString(),end:end.toISOString(),exitCode:result.status},null,2));
  console.log(name,browser,'mã thoát',result.status,dir);
  if(result.status!==0)failed=true;
 }
}
process.exitCode=failed?1:0;
