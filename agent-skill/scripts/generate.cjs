const fs = require('node:fs');
const path = require('node:path');
const root = fs.realpathSync('.');
const isInside = file => {
  const relative = path.relative(root, file);
  return relative && relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
};
const hasText = value => typeof value === 'string' && value.trim().length > 0;

function resolveFile(value, extension, output = false) {
  if (!hasText(value) || path.isAbsolute(value) || !value.endsWith(extension))
    throw Error('Cần đường dẫn tương đối với đuôi '+extension+': '+value);
  const file = path.resolve(value);
  if (!isInside(file)) throw Error('Đường dẫn nằm ngoài dự án: '+value);
  let existing = file;
  if (output) {
    while (!fs.existsSync(existing) && existing !== root) existing = path.dirname(existing);
  }
  const real = fs.realpathSync(existing);
  if (real !== root && !isInside(real)) throw Error('Đường dẫn thực nằm ngoài dự án: '+value);
  if (!output && !fs.statSync(real).isFile()) throw Error('Cần một tệp: '+value);
  return file;
}

function read(file) {
  return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
}

function main() {
  const manifest = read(resolveFile(process.argv[2],'.json'));
  const output = resolveFile(manifest.output,'.spec.ts',true);
  const data = resolveFile(manifest.data,'.json');
  const fixture = resolveFile(manifest.fixture,'.ts');
  const adapter = resolveFile(manifest.adapter,'.ts');
  const inputs = manifest.inputs;
  const rules = manifest.requiredByOracle ?? {};
  if (!Array.isArray(inputs) || !inputs.length || new Set(inputs).size !== inputs.length ||
      inputs.some(i => typeof i !== 'string' || !/^[$A-Z_a-z][$\w]*$/.test(i)))
    throw Error('Tên fixture phải hợp lệ và không trùng.');
  if (!rules || typeof rules !== 'object' || Array.isArray(rules) ||
      Object.values(rules).some(keys => !Array.isArray(keys) || keys.some(key => !hasText(key))))
    throw Error('requiredByOracle phải ánh xạ từ oracle sang danh sách tên trường.');
  const cases = read(data);
  if (!Array.isArray(cases) || !cases.length) throw Error('JSON phải chứa danh sách ca.');
  const ids = new Set();
  for (const record of cases) {
    if (!record || !['id','title','source','oracle'].every(key => hasText(record[key])) ||
        !/^[A-Za-z][A-Za-z0-9_-]*$/.test(record.id))
      throw Error('Ca thiếu id hợp lệ, title, source hoặc oracle.');
    if (ids.has(record.id)) throw Error('Trùng ID: '+record.id);
    ids.add(record.id);
    if (Object.keys(rules).length && !Object.hasOwn(rules,record.oracle))
      throw Error(record.id+' có oracle ngoài manifest: '+record.oracle);
    for (const key of rules[record.oracle] ?? []) {
      if (!Object.hasOwn(record,key) || typeof record[key] !== 'string')
        throw Error(record.id+' thiếu dữ liệu chuỗi cho '+key);
    }
  }
  function relative(file) {
    const specifier = path.relative(path.dirname(output),file).split(path.sep).join('/').replace(/\.ts$/,'');
    return specifier.startsWith('../')?specifier:'./'+specifier;
  }
  const specifier = file => JSON.stringify(relative(file));
  const vars = inputs.join(', ');
  const code = [
    '// Sinh từ phiếu cấu hình và bộ dữ liệu đã duyệt.',
    'import { test } from '+specifier(fixture)+';',
    'import { verifier } from '+specifier(adapter)+';',
    'import cases from '+specifier(data)+';',
    '',
    'for (const ca of cases) {',
    "  test(ca.id + ' · ' + ca.title, async ({ "+vars+" }, info) => {",
    '    await verifier({ '+vars+' }, info, ca);',
    '  });',
    '}','',
  ].join('\n');
  if (fs.existsSync(output)) {
    if (fs.readFileSync(output,'utf8').replaceAll('\r\n','\n')!==code)
      throw Error('Tệp đích đã có mã khác, hãy chọn tệp mới: '+manifest.output);
    console.log('Đã xác minh tệp có sẵn, giữ nguyên: '+manifest.output);
    return;
  }
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,code,{flag:'wx'});
  console.log('Đã sinh tệp mới cho '+cases.length+' ca: '+manifest.output);
}

try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
