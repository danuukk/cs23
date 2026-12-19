import fs from 'node:fs';
import assert from 'node:assert/strict';
const rows=JSON.parse(fs.readFileSync('src/lineups.json','utf8'));
const maps=['mirage','dust2','inferno','nuke','ancient','anubis','cache'];
assert.equal(rows.length,new Set(rows.map(n=>n.id)).size,'duplicate ids');
for (const map of maps) {
  assert(rows.filter(n=>n.map===map).length>=5, map+': too few records');
  assert(fs.existsSync('public/assets/'+map+'-radar.webp'));
  assert(fs.existsSync('public/assets/'+map+'-scene.webp'));
}
for (const n of rows) {
  assert(maps.includes(n.map));
  assert(['Smoke','Flash','Molotov','HE','Instant','One-way'].includes(n.type));
  assert(['T','CT'].includes(n.side));
  assert(n.from&&n.to&&n.source.startsWith('https://')&&n.status&&n.checked);
  for(const key of ['start','land'])if(n[key])assert(n[key].length===2&&n[key].every(x=>Number.isFinite(x)&&x>=0&&x<=100),n.id+': check '+key);
  for(const key of ['image','spawnImage'])if(n[key])assert(fs.existsSync('public'+n[key]),n.id+': missing image');
  if(n.command) assert(/^setpos [-\d.]+ [-\d.]+ [-\d.]+; ?setang [-\d.]+ [-\d.]+ [-\d.]+$/.test(n.command),n.id+': command format');
  assert(n.keys.length>0,n.id+': no throw actions');
  assert(n.image&&fs.existsSync('public'+n.image),n.id+': an original photo is required');
}
console.log('PASS: '+rows.length+' entries, '+maps.length+' maps, local assets, ids and coordinates');
