import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.argv[2] || '_site';
const fileFor = path => join(output, path.endsWith('/') ? path + 'index.html' : path);
const read = path => readFileSync(fileFor(path), 'utf8');
const origin = 'https://' + read('/CNAME').trim();
const navigation = ['/', '/work/', '/notes/', '/restart/', '/cv/'];
const pages = [...navigation, '/404.html'];

function checkNavigation(page, path) {
  const nav = page.match(/<nav\b[^>]*\bid="nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert(nav, path + ' missing main navigation');
  const links = nav.match(/<a\b[^>]*>/g) || [];
  const href = tag => tag.match(/\shref="([^"]*)"/)?.[1];
  assert.deepEqual(links.map(href), navigation, path + ' navigation order or destinations');
  const current = links.filter(tag => /\saria-current="page"/.test(tag));
  assert.deepEqual(current.map(href), path === '/404.html' ? [] : [path], path + ' current page');
  assert.equal(nav.match(/\saria-current\b/g)?.length ?? 0, current.length, path + ' unexpected aria-current');
}

function checkLink(href, from) {
  const link = new URL(href, origin + from);
  if (link.origin !== origin) return;
  assert(existsSync(fileFor(link.pathname)), 'Missing ' + href + ' from ' + from);
  if (link.hash) assert(read(link.pathname).includes('id="' + link.hash.slice(1) + '"'), href);
}

for (const path of pages) {
  const page = read(path);
  checkNavigation(page, path);
  assert.equal(page.match(/<h1\b/g)?.length, 1, path);
  assert(page.includes('lang="zh"') && page.includes('lang="en"'), path);
  assert(!/Your Sidebar Name|GitHub University|MathJax|mermaid|{{|{%/.test(page), path);
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, path + ' duplicate id');
  if (path === '/') {
    for (const id of ['work', 'notes']) assert(!ids.includes(id), 'Obsolete homepage anchor #' + id);
  }
  for (const [,url] of page.matchAll(/(?:href|src)="([^"]+)"/g)) checkLink(url,path);
}
for (const [,url] of read('/ink/site.css').matchAll(/url\("?([^")]+)"?\)/g)) {
  checkLink(url, '/ink/site.css');
}
for (const path of [
  '/about/', '/about.html', '/sitemap/', '/year-archive/', '/wordpress/blog-posts/',
  '/resume/', '/resume.html', '/cv-json/', '/resume-json/', '/resume-json.html',
  '/archive-layout-with-content/', '/categories/', '/collection-archive/', '/markdown/',
  '/md/', '/markdown.html', '/non-menu-page/', '/nmp/', '/nmp.html', '/page-archive/',
  '/portfolio/', '/publications/', '/tags/', '/talkmap.html', '/talks/', '/teaching/',
  '/terms/', '/markdown_generator/', '/talkmap/map.html', '/redirects.json'
]) {
  assert(!existsSync(fileFor(path)), 'Obsolete output ' + path);
}
const sitemap = read('/sitemap.xml');
for (const url of navigation) assert(sitemap.includes('<loc>' + origin + url + '</loc>'), 'Sitemap missing ' + url);
assert(!/cv-json|markdown|archive-layout|non-menu|sample/.test(sitemap));
assert.match(read('/cv/'), /Research Statement[\s\S]+研究陈述/);
assert.match(read('/files/CV_Jiepeng_Jin.pdf').slice(0,8), /^%PDF-/);
console.log('OK – pages, navigation, assets, anchors, legacy exclusions, sitemap and CV');
