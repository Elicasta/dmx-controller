'use strict';
// Max runs independent asynchronous production connections in Node, not the audio thread.
const max=require('max-api');
const {Client}=require('./propresenter-client.cjs');
const client=new Client();
const emit=(kind,value)=>max.outlet(kind,JSON.stringify(value));
const fail=e=>emit('ppstatus',{error:String(e.message||e),connected:client.connected,armed:client.armed});
const handler=(name,fn)=>max.addHandler(name,async(...args)=>{try{await fn(...args);}catch(e){fail(e);}});
let reading=false,lease=null,arming=false;
const net=require('node:net');
async function acquire(){return new Promise((resolve,reject)=>{const s=net.createServer(c=>c.destroy());s.once('error',reject);s.listen(47781,'127.0.0.1',()=>resolve(s));});}
function release(){if(lease){lease.close();lease=null;}}
handler('ppconnect',async(...args)=>{client.configure(args.join(' '));release();const status=await client.poll();emit('ppstatus',{...status,connected:client.connected,armed:false});});
handler('ppdisable',()=>{client.disable();release();emit('ppstatus',{connected:false,armed:false,disabled:true});});
handler('pparm',async(v)=>{if(Number(v)!==1){client.disarm();release();emit('ppstatus',{connected:client.connected,armed:false});return;}if(client.armed)return;if(arming)throw Error('Arm already in progress');if(!client.connected)throw Error('Test connection first');arming=true;const generation=client.generation;let server;try{server=await acquire();if(generation!==client.generation)throw Error('Connection changed during arm');client.arm();lease=server;emit('ppstatus',{connected:true,armed:true,version:client.version});}catch(e){if(server)server.close();throw e;}finally{arming=false;}});
handler('ppread',async(kind,...args)=>{if(reading)throw Error('Read already running');reading=true;try{const result=await client.read(kind,args);emit('ppdata',{kind,args,result});}finally{reading=false;}});
handler('pptrigger',async(kind,...args)=>{if(!lease)throw Error('This instance is not armed');await client.trigger(kind,args);emit('ppack',{kind,args});});
handler('ppmode',mode=>{if(!['manual','automatic','hybrid'].includes(mode))throw Error('Invalid mode');client.mode=mode;});
setInterval(async()=>{try{const s=await client.poll();if(s){if(!client.armed)release();emit('ppstatus',{...s,connected:client.connected,armed:client.armed});}}catch(e){fail(e);}},1200);
process.on('exit',()=>{client.disable();release();});
