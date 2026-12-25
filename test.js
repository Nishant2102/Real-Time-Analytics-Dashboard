// Run with node --test. A minimal DOM harness exercises the browser script offline.
const assert = require('node:assert/strict');
const test = require('node:test');
const vm = require('node:vm');
const code = require('node:fs').readFileSync(__dirname + '/app.js', 'utf8');

function element() {
  return {children: [], value: '', append(...items) {this.children.push(...items);},
    replaceChildren() {this.children = [];}, reset() {}, click() {}, setAttribute(k,v) {this[k] = v;}};
}
const nodes = {};
const select = key => nodes[key] ??= element();
const document = {getElementById:select, querySelector:select, createElement:element};

test('rolling window, pause and CSV export', async () => {
  let data;
  const ctx = vm.createContext({document, Blob, setInterval() {}, setTimeout() {},
    URL:{createObjectURL(blob) {data=blob;return 'blob:demo';}}});
  vm.runInContext(code, ctx);
  select('mode').value = 'Peak';
  for (let i=0;i<65;i++) ctx.tick();
  assert.equal(vm.runInContext('samples.length',ctx),60);
  const count = Number(select('count').textContent.replace(/\D/g,''));
  assert.ok(count >= 85*60 && count <= 119*60);
  select('toggle').onclick();
  ctx.tick();
  assert.equal(select('toggle').textContent,'Resume');
  select('export').onclick();
  assert.equal((await data.text()).split('\n').length,count+1);
});
