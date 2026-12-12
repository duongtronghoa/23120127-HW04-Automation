const fs = require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chromium'});
 try{
  const page=await browser.newPage();
  for(const md of process.argv.slice(2)){
   const dest=md.replace(/\.md$/,'.pdf');
   const html=path.resolve('.work',path.basename(md,'.md')+'.html');
   const result=spawnSync('pandoc',['-f','gfm','-t','html5','--wrap=none',md],{encoding:'utf-8',maxBuffer:8*1024*1024});
   if(result.status!==0)throw Error(result.error||result.stderr);
   const css='body{font:11pt/1.45 "Segoe UI",Arial,sans-serif;color:#172236;margin:0} h1{font-size:22pt;color:#183966} h2{font-size:15pt;color:#183966} h1,h2,h3{break-after:avoid} p{orphans:3;widows:3} a{color:#214fa2;overflow-wrap:anywhere} table{border-collapse:collapse;width:100%;font-size:9.2pt} th,td{border:1px solid #c6d1e1;padding:6px;text-align:left;overflow-wrap:anywhere} th{background:#edf3fa} tr{break-inside:avoid} pre,code{font-family:"Cascadia Mono",Consolas,monospace;font-size:9pt;white-space:pre-wrap;overflow-wrap:anywhere} pre{padding:8px;background:#f2f5fa}';
   const folder=path.relative(process.cwd(),path.dirname(path.resolve(md))).split(path.sep).map(encodeURIComponent).join('/');
   const base='https://github.com/duongtronghoa/23120127-HW04-Automation/blob/main/'+(folder?folder+'/':'');
   fs.writeFileSync(html,'<!doctype html><html lang="vi"><meta charset="utf-8"><base href="'+base+'"><style>'+css+'</style>'+result.stdout+'</html>');
   await page.goto(pathToFileURL(html).href);
   await page.pdf({path:dest,format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<div></div>',footerTemplate:'<div style="text-align:center;width:100%;font:9px Arial;color:#637083"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',margin:{top:'18mm',right:'17mm',bottom:'19mm',left:'17mm'}});
   console.log(dest);
  }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
