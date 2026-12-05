'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),http=require('node:http');
const {Client,request,triggerPath,readPath,localAddress}=require('./propresenter-client.cjs');
async function server(fn,run){const s=http.createServer(fn);await new Promise(r=>s.listen(0,'127.0.0.1',r));try{await run('http://127.0.0.1:'+s.address().port);}finally{await new Promise(r=>s.close(r));}}
test('local HTTP client reads version/status, explicitly arms, never caches trigger and disarms on error',async()=>{
 const paths=[];let broken=false;
 await server((req,res)=>{paths.push(req.url);assert.equal(req.headers['cache-control'],'no-store, no-cache');if(broken){res.writeHead(503);return res.end();}res.setHeader('content-type','application/json');res.end(req.url==='/version'?'{"name":"ProPresenter","version":"mock"}':'{"presentation_index":{"index":2}}');},async url=>{
 const c=new Client();c.configure(url);await assert.rejects(c.trigger('slide',['song',2]),/blocked/);assert.ok((await c.poll()).version);c.arm();
 await c.trigger('slide',['song',2]);await c.trigger('slide',['song',2]);assert.equal(paths.filter(p=>p==='/v1/presentation/song/2/trigger').length,2);
 broken=true;await assert.rejects(c.trigger('next'),/503/);assert.equal(c.armed,false);broken=false;await c.poll();assert.equal(c.armed,false);
 });
});
test('malformed responses, unavailable endpoints, deadlines and nonlocal targets fail',async()=>{
 await server((req,res)=>{if(req.url==='/slow')return setTimeout(()=>res.end('{}'),100);if(req.url==='/missing'){res.writeHead(404);return res.end();}res.end('not json');},async url=>{
 await assert.rejects(request(url,'/bad'));await assert.rejects(request(url,'/missing'),/404/);await assert.rejects(request(url,'/slow',{timeout:25}),/timeout/);
 });await assert.rejects(request('http://8.8.8.8:1025','/version'),/private/);assert.equal(localAddress('192.168.0.5'),true);assert.equal(localAddress('1.1.1.1'),false);
});
test('target paths reject injection, unknown actions and invalid indices',()=>{assert.equal(triggerPath('media',['playlist','item']),'/v1/media/playlist/playlist/item/trigger');assert.equal(readPath('thumbnail',['song',3]),'/v1/presentation/song/thumbnail/3');assert.throws(()=>triggerPath('slide',['../bad',1]));assert.throws(()=>triggerPath('slide',['id',-1]));assert.throws(()=>triggerPath('unknown',[]));});
test('stale generation, manual mode and expired commands blocked; no replay',async()=>{let time=1000,calls=[];const c=new Client({clock:()=>time,send:async(_url,path)=>{calls.push(path);return {};}});c.configure('http://localhost:1025');await c.poll();c.arm();await assert.rejects(c.trigger('slide',['x',0],{scheduled:true}),/blocked/);c.mode='automatic';await assert.rejects(c.trigger('slide',['x',0],{expires:999}),/blocked/);await assert.rejects(c.trigger('slide',['x',0],{generation:c.generation-1}),/blocked/);assert.equal(calls.length,2);await c.trigger('slide',['x',0],{scheduled:true});assert.equal(calls.length,3);c.disarm();});
