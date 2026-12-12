// Run with Node after editing the menu, assets or interface.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const read = name => fs.readFileSync(path.join(__dirname, name));
const source = name => read(name).toString('utf8');

const images = {};
const rows = source('配图来源.csv').trim().split(/\r?\n/).slice(1);
for (const row of rows) {
  const [,file,,,,,hash] = row.split(',');
  const data = read(file);
  if (crypto.createHash('sha256').update(data).digest('hex') !== hash) {
    throw new Error('Mismatched image credit for ' + file);
  }
  images[path.basename(file, '.webp')] = 'data:image/webp;base64,' + data.toString('base64');
}

const scripts = ['window.FoodArt=' + JSON.stringify(images) + ';'];
const html = source('index.html')
  .replace('assets/tomato.svg', 'data:image/svg+xml;base64,' + read('assets/tomato.svg').toString('base64'))
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + source('style.css') + '</style>')
  .replace(/<script defer src="([^"]+)"><\/script>/g, (_,name) => {
    scripts.push(source(name));
    return '';
  });
const inline = scripts.join('\n');
if (/<\/script/i.test(inline)) throw new Error('Unexpected script closing tag');
const output = path.join(__dirname, '食日历.html');
fs.writeFileSync(output + '.tmp', html.replace('</body>', () => '<script>' + inline + '</script></body>'));
fs.renameSync(output + '.tmp', output);
console.log(Object.keys(images).length + ' images embedded in 食日历.html');
