import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const base = '/exan-cyber-portfolio';
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
  );

let problems = 0;
const fail = (msg) => { problems++; console.log('✗', msg); };

const pages = walk(dist).filter((f) => f.endsWith('.html'));
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file);

  const h1s = [...html.matchAll(/<h1\b/g)].length;
  if (h1s !== 1) fail(`${rel}: expected exactly 1 <h1>, found ${h1s}`);

  for (const m of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    const link = m[1];
    if (link === '' || link === '#') { fail(`${rel}: placeholder link "${link}"`); continue; }
    if (/^(https?:|mailto:|tel:|data:|#)/.test(link)) continue;
    if (link !== base && !link.startsWith(base + '/')) { fail(`${rel}: link outside base path: ${link}`); continue; }
    const target = link.slice(base.length).split('#')[0].split('?')[0] || '/';
    let p = path.join(dist, target);
    if (target.endsWith('/') || !path.extname(p)) p = path.join(p, 'index.html');
    if (!fs.existsSync(p)) fail(`${rel}: broken link ${link}`);
  }

  for (const m of html.matchAll(/<a\b[^>]*>/g)) {
    const tag = m[0];
    if (/target="_blank"/.test(tag) && !/rel="[^"]*noopener[^"]*"/.test(tag)) {
      fail(`${rel}: target=_blank link without rel="noopener noreferrer": ${tag.slice(0, 80)}`);
    }
  }
}

const home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const h1 = home.match(/<h1[^>]*>([^<]*)<\/h1>/);
console.log('Homepage H1:', h1 ? h1[1].trim() : 'NOT FOUND');
if (!h1 || !/^\S+ \S+.* – Cybersecurity Portfolio$/.test(h1[1].trim())) {
  fail('Homepage H1 must read "[First Name] [Last Name] – Cybersecurity Portfolio"');
}

console.log(problems === 0 ? `✓ ${pages.length} pages checked, no problems` : `\n${problems} problem(s) found`);
process.exit(problems === 0 ? 0 : 1);
