const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
function setup(){
 const events=[];let changes=0;
 const ctx=vm.createContext({outlet:(i,value)=>events.push({i,value}),notifyclients:()=>changes++,arrayfromargs:a=>Array.from(a)});
 vm.runInContext(fs.readFileSync(path.join(__dirname,'lumarig-presets.js'),'utf8'),ctx);
 return {ctx,events,changes:()=>changes,state:()=>JSON.parse(ctx.getvalueof()),triggers:()=>events.filter(e=>e.i===0).map(e=>Array.from(e.value))};
}
test('starter notes and note-off behavior',()=>{
 const s=setup();s.ctx.midi(36,100);s.ctx.midi(36,0);s.ctx.midi(127,100);
 assert.equal(s.state().presets.length,8);assert.deepEqual(s.triggers(),[['trigger',36,'House Warm','House warm white at 70%']]);
});
test('add, replace, preview and delete use stable MIDI note',()=>{
 const s=setup();s.ctx.selectslot(44);s.ctx.save('Amber | Back row amber');
 s.ctx.preview();s.ctx.save('Blue | Back row blue');s.ctx.midi(44,100);
 assert.equal(s.state().presets.length,9);assert.equal(s.triggers()[0][0],'preview');assert.equal(s.triggers()[1][2],'Blue');
 s.ctx.deletepreset();s.ctx.midi(44,100);assert.equal(s.triggers().length,2);assert.equal(s.changes(),3);
});
test('invalid draft and corrupted restore leave bank unchanged',()=>{
 const s=setup(),original=s.ctx.getvalueof();s.ctx.save('No separator');s.ctx.setvalueof('not JSON');
 s.ctx.setvalueof(JSON.stringify({version:1,presets:[{note:128,name:'invalid',command:'all blue'}]}));
 assert.equal(s.ctx.getvalueof(),original);assert.equal(s.changes(),0);
});
test('state round trips and restore never triggers a cue',()=>{
 const s=setup();s.ctx.selectslot(127);s.ctx.save('Final | all white');
 const t=setup();t.ctx.setvalueof(s.ctx.getvalueof());assert.deepEqual(t.state(),s.state());assert.equal(t.triggers().length,0);
});
test('all 128 slots and MIDI bounds',()=>{
 const s=setup();for(let n=0;n<128;n++){s.ctx.selectslot(n);s.ctx.save('Cue '+n+' | all white');}
 assert.equal(s.state().presets.length,128);s.ctx.midi(-1,100);s.ctx.midi(128,100);s.ctx.midi(0,0);s.ctx.midi(127,127);
 assert.equal(s.triggers().length,1);assert.equal(s.triggers()[0][1],127);
});
