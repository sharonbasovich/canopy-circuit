import {readFileSync,writeFileSync} from 'node:fs';
const get=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const script=get('engine.mjs').replace(/^export /gm,'')+'\n'+get('view.js');
writeFileSync(new URL('index.html',import.meta.url),get('shell.html').replace('<!-- GAME -->',()=>script));
