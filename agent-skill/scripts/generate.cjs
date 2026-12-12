const fs=require('node:fs'), path=require('node:path');
const manifest=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const {output,data,adapter,fixture,inputs}=manifest;
const cases=JSON.parse(fs.readFileSync(data,'utf8'));
if(!Array.isArray(cases)||!cases.length||cases.some(c=>!c.id||!c.title)||new Set(cases.map(c=>c.id)).size!==cases.length)
 throw Error('Mỗi ca phải có id duy nhất và tiêu đề.');
if(!Array.isArray(inputs)||!inputs.length||inputs.some(i=>!/^[$A-Z_a-z][$\w]*$/.test(i)))throw Error('Tên fixture không hợp lệ.');
for(const f of [adapter,fixture])fs.accessSync(f);
function relative(f){let p=path.relative(path.dirname(output),f).replaceAll('\\','/').replace(/\.ts$/,'');return p.startsWith('.')?p:'./'+p;}
const vars=inputs.join(', ');
const code=[
 '// Sinh từ phiếu cấu hình và bộ dữ liệu đã duyệt.',
 'import { test } from '+JSON.stringify(relative(fixture))+';',
 'import { verifier } from '+JSON.stringify(relative(adapter))+';',
 'import cases from '+JSON.stringify(relative(data))+';',
 '',
 'for (const ca of cases) {',
 "  test(ca.id + ' · ' + ca.title, async ({ "+vars+" }, info) => {",
 '    await verifier({ '+vars+' }, info, ca);',
 '  });',
 '}',''
].join('\n');
if(fs.existsSync(output)&&fs.readFileSync(output,'utf8').replaceAll('\r\n','\n')!==code)throw Error('Tệp đích có nội dung khác. Chọn tệp mới hoặc lưu bản cũ trước.');
fs.writeFileSync(output,code);
console.log('Đã sinh '+cases.length+' ca vào '+output);
