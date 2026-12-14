import { defineConfig } from '@playwright/test';
const out=process.env.HW04_REPORT || '.work/kiem-thu';
const start=process.env.HW04_START || new Date().toISOString();
const title='Run by: 23120127 | '+start;
export default defineConfig({
 testDir:process.env.HW04_TEST_DIR || './tests', timeout:20000, expect:{timeout:3500}, retries:0, workers:1,
 outputDir:out+'/artifacts',
 reporter:[['list'],['html',{open:'never',outputFolder:out+'/html',title}],['json',{outputFile:out+'/raw.json'}]],
 metadata:{'Run by':'23120127','Thời điểm ISO':start},
 use:{baseURL:'http://localhost:5173',locale:'vi-VN',screenshot:'only-on-failure',trace:'off',
   launchOptions:{slowMo:Number(process.env.HW04_DEMO_SLOW || 0)}},
 projects: (['chromium','firefox','webkit'] as const).map(browserName=>({
   name:browserName,use:{browserName,...(browserName==='chromium'?{channel:'chromium'}:{})}
 }))
});
