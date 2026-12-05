'use strict';
// Same vendor request, identity checks and zero-based addressing as src-tauri/src/output/udmx.rs.
const supported=d=>d.idVendor===0x16c0&&[0x05dc,0x05e4].includes(d.idProduct);
function verified(manufacturer,product){const m=String(manufacturer||'').toLowerCase(),p=String(product||'').toLowerCase();return p.includes('udmx')&&(!m||m.includes('anyma')||m.includes('illutz'));}
const key=d=>String(d.busNumber).padStart(3,'0')+':'+String(d.deviceAddress).padStart(3,'0');
const string=(d,i)=>!i?Promise.resolve(''):new Promise((resolve,reject)=>d.getStringDescriptor(i,(e,s)=>e?reject(e):resolve(String(s||''))));
async function identity(d){const x=d.deviceDescriptor;const [manufacturer,product]=await Promise.all([string(d,x.iManufacturer),string(d,x.iProduct)]);return {path:key(d),manufacturer,product,vid:x.idVendor,pid:x.idProduct,verified:verified(manufacturer,product)};}
async function list(usb){const out=[];for(const d of usb.getDeviceList().filter(d=>supported(d.deviceDescriptor))){let opened=false;try{d.open();opened=true;d.timeout=250;out.push(await identity(d));}catch(e){out.push({path:key(d),verified:false,error:e.message});}finally{if(opened)d.close();}}return out;}
async function open(usb,id){const matches=usb.getDeviceList().filter(d=>supported(d.deviceDescriptor)&&key(d)===id);if(matches.length!==1)throw Error('Scan Anyma again; device missing or ambiguous');const d=matches[0];d.open();try{d.timeout=250;const info=await identity(d);if(!info.verified)throw Error('USB identity is not verified uDMX');d.timeout=1000;return new Output(d);}catch(e){d.close();throw e;}}
function range(d,start,values){if(!Buffer.isBuffer(values)||!values.length||!Number.isInteger(start)||start<0||start+values.length>512)return Promise.reject(Error('Invalid uDMX range'));return new Promise((resolve,reject)=>d.controlTransfer(0x40,2,values.length,start,values,(e)=>e?reject(e):resolve()));}
class Output{
 constructor(device){this.device=device;this.tail=Promise.resolve();this.closed=false;this.last=null;}
 write(frame){if(this.closed||!Buffer.isBuffer(frame)||frame.length!==512)return Promise.reject(Error('Invalid or closed uDMX output'));const data=Buffer.from(frame);const task=this.tail.then(async()=>{let lo=0,hi=511;if(this.last){while(lo<512&&this.last[lo]===data[lo])lo++;if(lo===512)return;while(hi>lo&&this.last[hi]===data[hi])hi--;}try{await range(this.device,lo,data.subarray(lo,hi+1));this.last=data;}catch(e){this.last=null;throw e;}});this.tail=task.catch(()=>{});return task;}
 zero(){this.last=null;return this.write(Buffer.alloc(512));}
 async close(){this.closed=true;await this.tail;this.device.close();}
}
module.exports={supported,verified,key,list,open,range,Output};
