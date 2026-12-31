import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
test('restores Encore panels and stage controls without embedding the old document',async()=>{
 const result=await build({entryPoints:['src/encore/Encore.jsx'],write:false,bundle:true,format:'esm',platform:'node',external:['react'],jsx:'automatic'});
 const text=result.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve('react')+'"').replaceAll('from "react/jsx-runtime"','from "'+import.meta.resolve('react/jsx-runtime')+'"');
 const m=await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'));
 const dom=renderToStaticMarkup(React.createElement(m.default));
 assert.ok(dom.includes('Coming Soon'),'Merch is not closed');
 assert.ok(!/data-add-merch|bagDrawerOverlay|openBagBtn|merchGrid|pre-order|Rp [0-9]/i.test(dom));
 const base=readFileSync('../encore-src/index.html','utf8');
 const exclude=/^(spoorter[A-Z]|comment|book|sendBooking|resetBooking|copyDraft|spotifyMount|openBagBtn|bag|closeBagBtn|copyOrderBtn|clearBagBtn|toggleSizeChartBtn|merchViewBagBtn|merchBagCountInline|sizeChartBox|merchGrid)/;
 const ids=[...base.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]).filter(id=>!exclude.test(id));
 assert.deepEqual(ids.filter(id=>!dom.includes('id="'+id+'"')),[]);
 assert.ok(!dom.includes('data:image/'));assert.ok(!dom.includes('<script'));
});