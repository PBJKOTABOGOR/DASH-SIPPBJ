const fs = require('fs');
const assert = require('assert');

const source = fs.readFileSync('app.js', 'utf8');
const start = source.indexOf('let raporInputKeepAliveHost = null;');
const end = source.indexOf('function renderIframePage(page)', start);
assert(start >= 0 && end > start, 'Keep-alive helper must exist.');

class Node {
  constructor(tagName) {
    this.tagName = tagName;
    this.children = [];
    this.isConnected = false;
    this.hidden = false;
    this.style = {};
  }
  appendChild(child) {
    this.children.push(child);
    child.isConnected = true;
    return child;
  }
  insertAdjacentElement(position, child) {
    this.cacheSibling = child;
    child.isConnected = true;
  }
  querySelector(name) {
    const visit = node => node.tagName === name ? node :
      node.children.map(visit).find(Boolean) || null;
    return visit(this);
  }
  addEventListener() {}
  remove() { this.isConnected = false; }
}

const area = new Node('main');
area.isConnected = true;
let framesCreated = 0;
const doc = { createElement(tag) {
  if (tag === 'iframe') framesCreated++;
  return new Node(tag);
} };
const factory = new Function('contentArea', 'document',
  source.slice(start, end) +
  '; return {renderPersistentRaporInput, hideRaporInputKeepAliveHost, clearRaporInputKeepAliveHost, getRaporInputKeepAliveHost};');
const cache = factory(area, doc);
const form = {url:'https://script.google.com/macros/s/EXAMPLE/exec?embed=1'};

cache.renderPersistentRaporInput(form);
assert.strictEqual(framesCreated, 1);
assert.strictEqual(area.hidden, true);
cache.hideRaporInputKeepAliveHost();
assert.strictEqual(area.hidden, false);
cache.renderPersistentRaporInput(form);
assert.strictEqual(framesCreated, 1, 'Returning to Rapor must not bootstrap another iframe.');
assert.strictEqual(cache.getRaporInputKeepAliveHost().hidden, false);
cache.clearRaporInputKeepAliveHost();
assert.strictEqual(area.hidden, false, 'Logout must restore the regular page.');
assert.strictEqual(area.cacheSibling.isConnected, false, 'Logout must destroy cached iframe.');
cache.renderPersistentRaporInput(form);
assert.strictEqual(framesCreated, 2, 'Fresh session must create a new iframe.');
console.log('Rapor iframe keep-alive lifecycle: OK');
