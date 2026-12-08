'use strict';

const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '../projects');
for (const directory of readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory())) {
  for (const filename of ['index.html', 'guide.html']) {
    test(`${directory.name}/${filename} exposes a skip target and the current document`, () => {
      const html = readFileSync(path.join(root, directory.name, filename), 'utf8');
      const skip = html.indexOf('class="wiki-skip-link" href="#article-title"');
      const nav = html.indexOf('<nav ');
      assert(skip >= 0 && nav > skip);
      assert.match(html, /<h1 id="article-title" tabindex="-1">/);
      const navigation = html.slice(nav, html.indexOf('</nav>', nav));
      assert.equal((navigation.match(/aria-current="page"/g) || []).length, 1);
      assert(navigation.includes(`href="${filename}" aria-current="page"`));
    });
  }
}
