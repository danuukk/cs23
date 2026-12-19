import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const entry = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const jsName = entry.match(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/)?.[1];
const cssName = entry.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/)?.[1];
assert(jsName && cssName, 'Build was not found. Run npm run build first.');
const js = fs.readFileSync(path.join(dist, jsName.replace(/^\//, '')), 'utf8')
  .replace(/(["'])\/assets\//g, '$1./public/assets/')
  .replace(/<\/script/gi, '<\\/script');
const css = fs.readFileSync(path.join(dist, cssName.replace(/^\//, '')), 'utf8')
  .replace(/url\(\/?assets\//g, 'url(./public/assets/');
const html = entry
  .replace(/<script[^>]+src="[^"]+\.js"[^>]*><\/script>/, '')
  .replace(/<link[^>]+href="[^"]+\.css"[^>]*>/, () => '<style>\n'+css+'\n</style>')
  .replace('</body>', () => '<script>\n'+js+'\n</script></body>');
const output = path.join(root, 'START-HERE.html');
fs.writeFileSync(output, html, 'utf8');
console.log('Готово: START-HERE.html — открывается из папки проекта.');
