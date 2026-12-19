import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const paths=['index.html','bve.html','bve/D-ATC.html','contact.html','timer.html','icon.png','header.html','footer.html','header.css','footer.css','main.css','form.css'];
for(const p of paths) await access('dist/'+p);
for(const p of ['timer.html','icon.png','header.html','footer.html','header.css','footer.css','main.css','form.css']) {
  assert.deepEqual(await readFile('dist/'+p),await readFile(p),p+' must be byte-identical');
}
for (const [path,strings] of Object.entries({
 'index.html':['bellpepperの倉庫','/bve.html','/timer.html','/contact.html'],
 'bve.html':['架空路線松井空港線制作中','そんなものはない','https://github.com/bellpepper0606/D-ATC'],
 'bve/D-ATC.html':['本プラグインは、D-ATCの動作を模擬します。','AtsEXを使用していますので、未ダウンロードの方はおーとま様のホームページよりダウンロードをお願いします。'],
 'contact.html':['https://docs.google.com/forms/d/e/1FAIpQLScM8BzmqrD-gBqV-9FOE2h37y71LmfzIP-K0RK7tRWvcIWJFA/formResponse','entry.1792694626','entry.128553396','entry.1603754724','BVEデータについて','その他']
})) {
 const html=await readFile('dist/'+path,'utf8');
 for(const value of strings) assert.ok(html.includes(value),path+' missing '+value);
 assert.ok(!html.includes('noindex'),path+' has preview metadata');
 if (path !== 'bve.html') assert.ok(!html.includes('BveResourceBridge'), path+' includes unexpected project settings');

}
const root = '/bve/ResourceBridge/';
const pages = ['', 'technical.html', 'security.html', 'license.html', 'changelog.html'];
assert.ok((await readFile('dist/bve.html','utf8')).includes('href="' + root + '"'));
for (const page of pages) {
  const html = await readFile('dist' + root + (page || 'index.html'), 'utf8');
  for (const link of pages) {
    assert.ok(html.includes('href="' + root + link + '"'), page + ' missing ' + root + link);
  }
}
console.log('PASS: preserved URLs, text, contact fields, and byte-identical legacy assets');

