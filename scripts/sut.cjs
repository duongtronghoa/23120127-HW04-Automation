// Chạy bản sao backend riêng vì EShop khởi tạo lại SQLite mỗi lần bật máy chủ.
const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const {spawn} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const runtime = path.join(root, '.work', 'sut-runtime');
const backend = path.join(root, '.sut', 'backend');
async function checkPort(port) {
  await new Promise((resolve, reject) => {
    const socket = net.createServer();
    socket.on('error', () => reject(Error('Cổng đang bận: ' + port)));
    socket.listen(port, () => socket.close(resolve));
  });
}
(async () => {
  for (const port of [3000,5173,5174]) await checkPort(port);
  fs.mkdirSync(runtime,{recursive:true});
  for (const name of ['server.js','database.js']) fs.copyFileSync(path.join(backend,name), path.join(runtime,name));
  const children = [];
  function start(cwd, args) {
    const proc = spawn(process.execPath,args,{cwd,stdio:'inherit',env:{...process.env,NODE_PATH:path.join(backend,'node_modules')}});
    children.push(proc);
    proc.on('exit', code => { for (const child of children) child.kill(); process.exit(code ?? 1); });
  }
  start(runtime,['server.js']);
  for(const [dir,port] of [['frontend-web','5173'],['frontend-admin','5174']])
    start(path.join(root,'.sut',dir),['node_modules/vite/bin/vite.js','--host','localhost','--port',port,'--strictPort']);
  for(const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>{for(const p of children) p.kill();});
})().catch(err=>{console.error(err.message);process.exit(1);});
