// Draws the sample pictures into docs/img. Needs Playwright. Only run when art.mjs changes.
import { createRequire } from 'module'; import { readFileSync } from 'fs'; import { execSync } from 'child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright') } catch { pw = require(execSync('npm root -g').toString().trim()+'/playwright') }
import { scenes, avatar, hero, C } from './art.mjs';
const root = new URL('../docs/', import.meta.url);
const font = f => `url(data:font/woff2;base64,${readFileSync(new URL('assets/fonts/'+f, root)).toString('base64')})`;
const css = `@font-face{font-family:'Shala Sign';src:${font('shala-sign-devanagari.woff2')};unicode-range:U+0900-097F,U+200C-200D}@font-face{font-family:'Shala Sign';src:${font('shala-sign-latin.woff2')};unicode-range:U+0000-00FF}body{margin:0}svg{display:block}`;
const b = await pw.chromium.launch(); const p = await b.newPage();
const shot = async (name, svg, w, h, extra='') => { await p.setViewportSize({width:w,height:h}); await p.setContent(`<style>${css}${extra}</style>${svg}`); await p.evaluate(()=>document.fonts.ready); await p.screenshot({path:new URL(`img/${name}.jpg`,root).pathname,type:'jpeg',quality:82}); };
for (const [n,f] of Object.entries(scenes)) await shot(n, f(), 1200, 900);
const A = { 'staff-1':{cloth:C.leaf,trim:C.mari,bg:'#ffe394',sk:1}, 'staff-2':{woman:false,cloth:'#ffffff',bg:'#9fd0ee',sk:3}, 'staff-3':{cloth:C.pink,trim:C.blue,bg:'#bfe8c9',sk:2}, 'staff-4':{woman:false,cloth:C.mari,bg:'#ffc2cd',sk:0}, 'staff-5':{cloth:C.blue,trim:C.pink,bg:'#ffe394',sk:3} };
for (const [n,o] of Object.entries(A)) await shot(n, avatar(o), 400, 400);
const { school } = await import('../school.mjs');
await shot('share', `<div>${hero(school.board.mr[0], school.board.mr[1])}</div><h1>${school.name.mr}</h1>`, 1200, 630, `body{background:${C.sky}}.scene{position:absolute;bottom:0;width:1200px;height:470px}h1{position:absolute;top:22px;width:100%;margin:0;text-align:center;font:400 62px 'Shala Sign';color:${C.ink}}`);
await b.close();
