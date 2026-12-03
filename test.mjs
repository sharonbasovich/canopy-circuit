import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {newPlot,options,grow,neighbors,DEW,ROCKS} from './engine.mjs';
const route=[7,6,1,0,5,10,13,14,9,17,22,4,3];
test('moves are orthogonal, cannot wrap and reject invalid tile IDs',()=>{
 const s=newPlot();assert.deepEqual(neighbors(4),[9,3]);
 assert.equal(grow(s,2),s);assert.equal(grow(s,0),s);assert.equal(grow(s,4.5),s);assert.equal(grow(s,99),s);
 assert.deepEqual(options(s),[7,11,13,17]);
});
test('legal moves visibly grow one leaf and water conserves value',()=>{
 let s=newPlot();
 for(const i of route){let p=grow(s,i);assert.notEqual(p,s);assert.equal(p.size,s.size+1);assert.equal(p.drops,s.drops-1+(DEW.includes(i)?2:0));s=p;}
 assert.equal(s.drops,0);assert.equal(s.size,14);assert.equal(options(s).length,0);assert.equal((s.mask.toString(2).match(/1/g)||[]).length,14);
 assert.ok(ROCKS.every(i=>!(s.mask&(1<<i))));
});
test('the finished app supports reset, undo, blocking and a full canopy',()=>{
 const jsdom=createRequire(import.meta.url)('jsdom');
 const d=new jsdom.JSDOM(readFileSync(new URL('./index.html',import.meta.url),'utf8'),{runScripts:'dangerously'});
 try{
   const doc=d.window.document, el=id=>doc.getElementById(id);
   const tiles=[...el('board').querySelectorAll('button')];
   assert.equal(tiles.length,25);assert.match(tiles[0].getAttribute('aria-label'),/A1, dew/);
   assert.equal(tiles[0].getAttribute('aria-disabled'),'true');
   tiles[0].click();assert.equal(el('water').textContent,'7');
   tiles[7].click();assert.equal(el('size').textContent,'2');assert.equal(tiles[7].getAttribute('aria-label'),'C2, leaf');
   el('undo').click();assert.equal(el('size').textContent,'1');assert.equal(el('water').textContent,'7');assert.equal(doc.activeElement,tiles[7]);
   route.forEach(i=>tiles[i].click());assert.match(el('status').textContent,/Full canopy/);assert.equal(el('size').textContent,'14');
   el('undo').click();assert.equal(el('size').textContent,'13');assert.equal(el('water').textContent,'1');
   el('reset').click();assert.equal(el('size').textContent,'1');
   assert.ok(!doc.querySelector('script[src],link[rel=stylesheet]'));
 }finally{d.window.close();}
});
test('narrow screens place progress before the plot without changing reading order',()=>{
 const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
 assert.ok(html.indexOf('aria-label="Canopy score"')<html.indexOf('aria-label="Growing plot"'));
 assert.match(html,/@media\(max-width:650px\)\{\.layout\{[^}]*grid-template-areas:"score" "plot"/);
});
