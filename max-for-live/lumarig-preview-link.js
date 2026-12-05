// Node for Max; no external npm dependencies. Preview only, off by default.
const max=require('max-api');
const dgram=require('node:dgram');
const socket=dgram.createSocket('udp4');
let enabled=false;
let pending=false;
let last=0;
socket.on('error',e=>{enabled=false;max.post('LumaRig preview disabled: '+e.message);});
max.addHandler('enable',value=>{enabled=Number(value)===1;max.post(enabled?'LumaRig preview enabled':'LumaRig preview disabled');});
max.addHandler('previewpacket',(...args)=>{
 if(!enabled||pending||Date.now()-last<40)return;
 const packet=Buffer.from(args.join(' '),'utf8');
 if(packet.length>60000)return;
 pending=true;last=Date.now();
 socket.send(packet,47779,'127.0.0.1',err=>{pending=false;if(err){enabled=false;max.post('LumaRig preview send failed: '+err.message);}});
});
