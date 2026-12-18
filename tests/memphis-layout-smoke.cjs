// Run from the repository root: node tests/memphis-layout-smoke.cjs
// Static regression check of the topic catalogue, adopted game UI and local dependencies.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process');
const window={};vm.runInNewContext(fs.readFileSync('shared/catalog.js','utf8'),{window});
assert.equal(window.FQ_GAMES.length,16);
const ids=new Set();
for(const g of window.FQ_GAMES){
 assert.ok(!ids.has(g.id));ids.add(g.id);
 const s=fs.readFileSync(g.url,'utf8');
 assert.match(s,/<body[^>]*class="[^"]*memphis-game/);
 assert.match(s,/href="\.\.\/\.\.\/shared\/memphis-game\.css"/);
 assert.match(s,/class="catalog-back"[^>]*aria-label="Torna al menú principal de Science Arcade">[\s\S]*?<\/svg>\s*Menú principal\s*<\/a>/);
 assert.ok(s.indexOf('src="../../shared/scores.js"')<s.indexOf('src="../../shared/session.js?v=panell-20261218"')&&s.indexOf('src="../../shared/session.js?v=panell-20261218"')<s.indexOf('src="game.js"'),g.id+' shared session order');
 if(g.id.startsWith("element-beat")||g.id.startsWith("element-pop")){
  assert.match(s,/id="music"/);assert.match(s,/id="music-volume"/);assert.match(s,/id="music-credit"/);
  assert.ok(s.indexOf('src="../../shared/music-tracks.js"')<s.indexOf('src="../../shared/music.js?v=panell-20261218"')&&s.indexOf('src="../../shared/music.js?v=panell-20261218"')<s.indexOf('src="game.js"'));
 }else assert.ok(!s.includes('shared/music.js'));
 const adapter=fs.readFileSync(g.id==='element-pop-redux'?'games/element-pop/game.js':path.join(path.dirname(g.url),'game.js'),'utf8');
 assert.match(adapter,/FQSession\?\.bind\(/,g.id+' menu hook');
 assert.match(adapter,/FQSession\?\.complete\(/,g.id+' victory hook');
 for(const id of (g.id==='recycle-factory'?['level','feedback','signal','tools']:['level','errors','feedback','sound','volume']))assert.match(s,new RegExp('id="'+id+'"'),'Missing '+id+' in '+g.id);
 if(g.id==='recycle-factory'){assert.match(s,/id="level-progress"/);assert.match(s,/id="signal"/)}
 else assert.match(s,/id="progress"/);
 const htmlIds=[...s.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(htmlIds.length,new Set(htmlIds).size,g.id+' duplicate ids');
 for(const m of s.matchAll(/\b(?:src|href)="([^"]+)"/g)){const href=m[1].split("?")[0];if(!href.startsWith('#'))assert.ok(fs.existsSync(path.resolve(path.dirname(g.url),href)),g.id+' missing '+href)}
 const thumb=fs.readFileSync(g.thumbnail,'utf8');assert.match(thumb,/viewBox="0 0 640 360"/);
 cp.execFileSync(process.execPath,['--check',path.join(path.dirname(g.url),'game.js')]);
}
console.log('PASS: 16 catalog entries, adopted game UI, original navigation, script syntax, required controls, relative dependencies, unique ids, 16:9 thumbnails.');
