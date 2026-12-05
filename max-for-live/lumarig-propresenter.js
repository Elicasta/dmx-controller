'use strict';
// Max runs independent asynchronous production connections in Node, not the audio thread.
const max=require('max-api');
const {Client}=require('./propresenter-client.cjs');
const client=new Client();
const show=require('./propresenter-show.cjs');
const scheduler=new show.Scheduler();
let programs=[],verified=new Map(),sample=null,sampleAt=0,dispatching=false,validating=false,expected=null,previousFeedback=null,paused=true,activeJob=null;
function pause(reason){scheduler.pause(reason);paused=true;if(activeJob&&client.abort)client.abort.abort();emit('ppautomation',{paused:true,reason});}
function resetShow(reason){verified.clear();sample=null;expected=null;previousFeedback=null;pause(reason);}
function parse(args){return JSON.parse(args.join(' '));}
function generationChange(){if(activeJob&&activeJob.generation!==scheduler.generation){pause('Playback changed during a pending request; resync required');if(client.abort)client.abort.abort();}}
function feedback(raw){const actual=show.observed(raw);if(!actual){if(client.mode==='hybrid'&&!paused)pause('Slide feedback unavailable');return;}
 const key=actual.uuid+':'+actual.index,prev=previousFeedback;previousFeedback=key;
 if(expected&&key===expected.key){expected=null;return;}
 if(expected&&Date.now()<expected.until&&key===prev)return;
 if(expected&&Date.now()>=expected.until){expected=null;if(client.mode==='hybrid'&&!paused)pause('Slide confirmation timed out');}
 if(prev&&prev!==key&&client.mode==='hybrid'&&!paused)pause('External slide change; manual takeover');
 if(prev!==key)emit('ppobserved',actual);
}
async function drive(){
 if(dispatching||validating||!sample||Date.now()-sampleAt>500||!client.armed||!client.connected||!lease||client.mode==='manual'||paused)return;
 const program=show.choose(programs,sample);
 if(!program){scheduler.update(sample,null);return;}
 if(!verified.has(program.id)){pause('Song not validated; run preflight');return;}
 const job=scheduler.update(sample,program);if(!job||client.busy)return;
 if(!scheduler.begin(job))return;dispatching=true;activeJob=job;
 expected={key:job.args[0]+':'+job.args[1],until:Date.now()+2000};
 try{await client.trigger(job.kind,job.args,{scheduled:true,expires:Date.now()+300});scheduler.ack(job);emit('ppcue',{id:job.cue.id,index:job.args[1]});}
 catch(e){scheduler.reject(job);expected=null;pause('Cue delivery uncertain: '+e.message);fail(e);}
 finally{activeJob=null;dispatching=false;}
}

const emit=(kind,value)=>max.outlet(kind,JSON.stringify(value));
const fail=e=>emit('ppstatus',{error:String(e.message||e),connected:client.connected,armed:client.armed});
const handler=(name,fn)=>max.addHandler(name,async(...args)=>{try{await fn(...args);}catch(e){fail(e);}});
let reading=false,lease=null,arming=false;
const net=require('node:net');
async function acquire(){return new Promise((resolve,reject)=>{const s=net.createServer(c=>c.destroy());s.once('error',reject);s.listen(47781,'127.0.0.1',()=>resolve(s));});}
function release(){if(lease){lease.close();lease=null;}}
handler('ppconnect',async(...args)=>{client.configure(args.join(' '));release();resetShow('Connection changed; validate and resume');const status=await client.poll();emit('ppstatus',{...status,connected:client.connected,armed:false});});
handler('ppdisable',()=>{client.disable();release();resetShow('Integration disabled');emit('ppstatus',{connected:false,armed:false,disabled:true});});
handler('pparm',async(v)=>{if(Number(v)!==1){client.disarm();release();pause('Output disarmed');emit('ppstatus',{connected:client.connected,armed:false});return;}if(client.armed)return;if(arming)throw Error('Arm already in progress');if(!client.connected)throw Error('Test connection first');arming=true;const generation=client.generation;let server;try{server=await acquire();if(generation!==client.generation)throw Error('Connection changed during arm');client.arm();lease=server;emit('ppstatus',{connected:true,armed:true,version:client.version});}catch(e){if(server)server.close();throw e;}finally{arming=false;}});
handler('ppread',async(kind,...args)=>{if(reading)throw Error('Read already running');reading=true;try{const result=await client.read(kind,args);emit('ppdata',{kind,args,result});}finally{reading=false;}});
handler('pptrigger',async(kind,...args)=>{if(!lease)throw Error('This instance is not armed');if(client.mode==='hybrid')pause('Manual command');if(kind==='slide')expected={key:args[0]+':'+args[1],until:Date.now()+2000};try{await client.trigger(kind,args);emit('ppack',{kind,args});}catch(e){expected=null;throw e;}});
handler('ppmode',mode=>{if(!['manual','automatic','hybrid'].includes(mode))throw Error('Invalid mode');client.mode=mode;pause('Mode changed; resume explicitly');});
handler('ppprograms',(...args)=>{const next=parse(args);if(!Array.isArray(next)||next.length>128)throw Error('Invalid programs');if(JSON.stringify(next)===JSON.stringify(programs))return;programs=next;resetShow('Programs changed; validate again');});
handler('ppvalidate',async()=>{if(!client.connected||client.armed||validating||reading)throw Error('Connect and disarm before validation');validating=true;verified.clear();const gen=client.generation, snapshot=programs;const report=[];try{for(const p of snapshot){try{const data=show.presentation(await client.read('presentation',[p.presentation]),p.presentation);if(!show.validate(p,data))throw Error('Presentation edited or slide identity invalid');if(gen!==client.generation||snapshot!==programs)throw Error('Connection/program changed');verified.set(p.id,true);report.push({id:p.id,ok:true});}catch(e){report.push({id:p.id,ok:false,error:e.message});}}if(gen!==client.generation||snapshot!==programs)verified.clear();emit('ppvalidation',report);}finally{validating=false;}});
handler('pppause',()=>pause('Operator paused'));
handler('ppresume',()=>{if(!client.armed||!client.connected||client.mode==='manual'||!verified.size||validating)throw Error('Validate, arm and choose automatic or hybrid first');scheduler.resume();paused=false;emit('ppautomation',{paused:false,reason:''});});
handler('ppframe',(...args)=>{const next=parse(args);if(!next||typeof next.playing!=='boolean'||next.playing&&(!Number.isFinite(next.position)||!Number.isFinite(next.bpm)||next.unit!=='beats'||typeof next.key!=='string'))throw Error('Invalid playhead');sample=next;sampleAt=Date.now();const p=show.choose(programs,sample);scheduler.update(sample,p);generationChange();void drive();});
handler('ppbrowse',async(id)=>{if(reading||validating)throw Error('Read busy');reading=true;try{const items=show.catalog(await client.read('library',[id]));emit('ppcatalog',items);}finally{reading=false;}});
handler('pppresentation',async(id)=>{if(reading||validating)throw Error('Read busy');reading=true;try{const data=show.presentation(await client.read('presentation',[id]),id);emit('ppslides',data);}finally{reading=false;}});
handler('ppmatch',async(id,...name)=>{if(reading||validating)throw Error('Read busy');reading=true;try{const items=show.catalog(await client.read('library',[id]));emit('ppcatalog',items);emit('ppmatches',show.match(name.join(' '),items));}finally{reading=false;}});
setInterval(async()=>{try{if(validating||reading)return;const s=await client.poll();if(s){if(!client.armed){release();if(!client.connected)resetShow('Disconnected; validate and resume');}if(client.connected)feedback(s.slide);emit('ppstatus',{...s,connected:client.connected,armed:client.armed});}}catch(e){fail(e);}},750);
setInterval(()=>{if(sample&&Date.now()-sampleAt>1000&&!paused)pause('Playback heartbeat lost');},250);
process.on('exit',()=>{client.disable();release();});
