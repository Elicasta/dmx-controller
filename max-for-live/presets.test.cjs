const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
function suite(test,assert,source){
function setup(){
 let events=[],clock=0,changes=0;
 const api=new Function("outlet","notifyclients","arrayfromargs","Date","autowatch","inlets","outlets",source+"\nreturn {selectslot:selectslot,save:save,midi:midi,tick:tick,preview:preview,stoppreview:stoppreview,stopall:stopall,playing:playing,master:master,blackout:blackout,fadein:fadein,fadeout:fadeout,speed:speed,tempo:tempo,getvalueof:getvalueof,setvalueof:setvalueof,deletepreset:deletepreset,validateRig:validateRig,previewPacket:previewPacket,newPlayback:newPlayback,gateOn:gateOn,renderFrame:renderFrame,starter:starter,parseLayers:parseLayers,addgroup:addgroup,removegroup:removegroup,fillpresets:fillpresets,saveservice:saveservice,deleteservice:deleteservice,newpreset:newpreset,saveppprogram:saveppprogram};")((i,v)=>events.push([i,v]),()=>changes++,a=>Array.from(a),{now:()=>clock},0,1,5);
 return {api,time:t=>clock=t,state:()=>JSON.parse(api.getvalueof()),changes:()=>changes,events:()=>events.filter(e=>e[0]===0).map(e=>e[1]),frame:()=>{api.tick();return JSON.parse(events.filter(e=>e[0]===4).at(-1)[1][1]);}};
}
function rgb(s,g,i=0){return s.frame()[g].lights[i];}
test("note-on, attack, hold and note-off release",()=>{
 const s=setup();s.api.selectslot(39);s.api.save("Red | Back row red at 100%");s.api.midi(39,100);
 s.time(250);assert.equal(rgb(s,2)[0],128);
 s.time(500);assert.equal(rgb(s,2)[0],255);
 s.time(600);s.api.midi(39,0);s.api.midi(127,0);s.time(850);assert.equal(rgb(s,2)[0],128);
 s.time(1100);assert.equal(rgb(s,2)[0],0);
 assert.deepEqual(s.events().map(e=>e[0]),["trigger","release"]);
});
test("per-preset attack and release override device defaults",()=>{
 const s=setup();s.api.selectslot(50);s.api.save("Red | Back row red at 100% | 0 | 1");s.api.fadein(8);s.api.fadeout(8);s.api.midi(50,100);
 assert.equal(rgb(s,2)[0],255);s.time(100);s.api.midi(50,0);s.time(600);assert.equal(rgb(s,2)[0],128);
 s.time(1100);assert.equal(rgb(s,2)[0],0);assert.equal(s.state().presets.find(p=>p.note===50).fadeOut,1);
});
test("layered preset and independent group isolation",()=>{
 const s=setup();s.api.selectslot(50);s.api.save("Mix | House red at 100%; Front blue at 100%; Back row green at 100% | 0 | 1");s.api.midi(50,100);
 assert.deepEqual(rgb(s,0),[255,0,0]);assert.deepEqual(rgb(s,1),[30,100,255]);assert.deepEqual(rgb(s,2),[0,200,80]);assert.deepEqual(rgb(s,3),[0,0,0]);
 s.api.selectslot(51);s.api.save("Overlay | Back row red at 100% | 0 | 1");s.api.midi(51,100);
 assert.deepEqual(rgb(s,2),[255,0,0]);s.api.midi(51,0);s.time(500);assert.deepEqual(rgb(s,2),[128,100,40]);s.time(1000);assert.deepEqual(rgb(s,2),[0,200,80]);assert.deepEqual(rgb(s,0),[255,0,0]);
});
test("invalid layer rejects entire preset and retains slot",()=>{
 const s=setup(),before=s.api.getvalueof();s.api.selectslot(36);s.api.save("Invalid | House white; nonsense");assert.equal(s.api.getvalueof(),before);
 s.api.save("Invalid | House red front blue");assert.equal(s.api.getvalueof(),before);s.api.save("Invalid | House white | -1 | 1");assert.equal(s.api.getvalueof(),before);
 s.api.setvalueof("bad JSON");assert.equal(s.api.getvalueof(),before);
});
test("master, blackout, stop and preview release",()=>{
 const s=setup();s.api.selectslot(50);s.api.save("Red | House red at 100% | 0 | 1");s.api.preview();assert.equal(rgb(s,0)[0],255);
 s.api.master(50);assert.equal(rgb(s,0)[0],128);s.api.blackout(1);assert.equal(rgb(s,0)[0],0);s.api.blackout(0);assert.equal(rgb(s,0)[0],128);
 s.api.stoppreview();s.time(1000);assert.equal(rgb(s,0)[0],0);s.api.midi(50,100);s.api.playing(0);assert.equal(rgb(s,0)[0],0);
});
test("rate and speed vary by group",()=>{
 const s=setup();s.api.selectslot(50);s.api.save("Mixed | House red pulse every beat at 100%; Front red pulse every 2 beats at 100% | 0 | 0");s.api.tempo(120);s.api.midi(50,100);
 s.time(250);assert.equal(rgb(s,0)[0],0);assert.equal(rgb(s,1)[0],128);s.api.speed(2);s.time(375);assert.equal(rgb(s,0)[0],255);assert.equal(rgb(s,1)[0],0);
});
test("short notes release from current brightness, not full",()=>{
 const s=setup();s.api.selectslot(50);s.api.save("Red | House red at 100% | 1 | 1");s.api.midi(50,100);s.time(200);s.api.midi(50,0);assert.equal(rgb(s,0)[0],51);s.time(700);assert.equal(rgb(s,0)[0],26);
});
test("all slots, persistence and delete",()=>{
 const s=setup();for(let n=0;n<128;n++){s.api.selectslot(n);s.api.save("Cue "+n+" | House white | 0 | 0");}assert.equal(s.state().presets.length,128);
 const t=setup();t.api.setvalueof(s.api.getvalueof());assert.deepEqual(t.state(),s.state());assert.equal(t.events().length,0);t.api.midi(-1,100);t.api.midi(128,100);t.api.midi(0,0);t.api.midi(127,127);assert.equal(t.events().length,1);
 t.api.selectslot(127);t.api.deletepreset();assert.equal(t.state().presets.length,127);assert.deepEqual(rgb(t,0),[0,0,0]);
});
test("patched fixture preview packet uses universe, address, footprint and RGB",()=>{
 const s=setup(),p=s.api.newPlayback();
 const fixture={id:"x",manufacturer:"Test",model:"RGB",mode:"3ch",universe:2,address:30,group:"choir",channels:["red","green","blue"].map((parameter,offset)=>({parameter,offset,label:parameter}))};
 p.rig=s.api.validateRig([fixture,{...fixture,id:"y",address:33}]);
 assert.equal(s.api.gateOn(p,{note:36,command:"choir red at 100%",fadeIn:0},0,false),true);
 assert.deepEqual(s.api.previewPacket(p,s.api.renderFrame(p,0)),{version:1,fixtures:[{universe:2,address:30,footprint:3,rgb:[255,0,0]},{universe:2,address:33,footprint:3,rgb:[255,0,0]}]});
 assert.throws(()=>s.api.validateRig([fixture,{...fixture,id:"y",address:32}]),/collision/i);
});
test("37 valid starters and fill missing without replacing edits",()=>{
 const s=setup();assert.equal(s.state().presets.length,37);for(const p of s.api.starter().presets)assert.ok(s.api.parseLayers(p.command));
 s.api.selectslot(36);s.api.save("Mine | House green");s.api.selectslot(37);s.api.deletepreset();s.api.fillpresets();assert.equal(s.state().presets.length,37);assert.equal(s.state().presets.find(p=>p.note===36).name,"Mine");
});
test("custom group and ordered service persistence",()=>{
 const s=setup();s.api.addgroup("Choir");assert.ok(s.state().groups.includes("choir"));s.api.removegroup("Choir");assert.ok(!s.state().groups.includes("choir"));
 s.api.saveservice(JSON.stringify({name:"Sunday",songs:[{scene:"Coritos de Fuego",clip:"Coritos Lights"},{scene:"Hineh Ma Tov",clip:"Hineh Lights"},{scene:"Anthems",clip:"Anthems Lights"}]}));
 const other=setup();other.api.setvalueof(s.api.getvalueof());assert.deepEqual(other.state(),s.state());assert.equal(other.state().services[0].songs[1].scene,"Hineh Ma Tov");
 s.api.newpreset("Custom | House blue | 0 | 1");assert.equal(s.state().presets.length,38);
});
test("lyric programs persist with existing presets and malformed saves are rejected atomically",()=>{
 const s=setup(),original=s.state().presets;
 const p={id:'song',scene:'Coritos',clip:'Sync',presentation:'abc',signature:'fingerprints',offset:0.25,unit:'beats',cues:[{id:'cue',at:8,index:0,fingerprint:'text',enabled:true}]};
 s.api.saveppprogram(JSON.stringify(p));assert.deepEqual(s.state().ppPrograms,[p]);assert.deepEqual(s.state().presets,original);
 const t=setup();t.api.setvalueof(s.api.getvalueof());assert.deepEqual(t.state(),s.state());
 const before=t.api.getvalueof();t.api.saveppprogram(JSON.stringify({...p,cues:[{...p.cues[0],index:-1}]}));assert.equal(t.api.getvalueof(),before);
 const legacy=s.state();delete legacy.ppPrograms;t.api.setvalueof(JSON.stringify(legacy));assert.deepEqual(t.state().ppPrograms,[]);
});
}
suite(test,assert,fs.readFileSync(path.join(__dirname,'lumarig-presets.js'),'utf8'));
