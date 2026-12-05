'use strict';
// Standalone output encoding. Only verified simple fixture modes may drive physical output.
const net=require('node:net');
const supported=new Set(['dimmer','red','green','blue','white']);
function render(frame){
 if(!frame||frame.version!==1||!Array.isArray(frame.fixtures)||!frame.fixtures.length||frame.fixtures.length>512)throw Error('Patch a verified rig before arming');
 const universes=new Map(),occupied=new Set();
 for(const f of frame.fixtures){
  const {universe,address,channels,rgb}=f;
  if(!Number.isInteger(universe)||universe<1||universe>32768||!Number.isInteger(address)||address<1||!Array.isArray(channels)||!channels.length||address+channels.length-1>512||!Array.isArray(rgb)||rgb.length!==3||rgb.some(v=>!Number.isInteger(v)||v<0||v>255))throw Error('Invalid fixture frame');
  if(channels.some(c=>!supported.has(c))||new Set(channels).size!==channels.length)throw Error('Unsupported fixture mode: only verified dimmer/RGB/RGBW modes');
  const hasRGB=['red','green','blue'].every(c=>channels.includes(c));
  if(channels.some(c=>['red','green','blue'].includes(c))&&!hasRGB)throw Error('Incomplete RGB mode');
  if(!hasRGB&&!channels.includes('dimmer')&&!channels.includes('white'))throw Error('No supported intensity control');
  let values=universes.get(universe);if(!values){values=Buffer.alloc(512);universes.set(universe,values);}
  const peak=Math.max(...rgb);
  channels.forEach((c,i)=>{const k=universe+':'+(address+i);if(occupied.has(k))throw Error('Address collision');occupied.add(k);const ci=['red','green','blue'].indexOf(c);let value=0;
   if(ci>=0)value=channels.includes('dimmer')&&peak?Math.round(rgb[ci]*255/peak):rgb[ci];
   else if(c==='dimmer')value=peak;
   else if(c==='white'&&!hasRGB)value=channels.includes('dimmer')?(peak?255:0):peak;
   values[address+i-1]=value;
  });
 }
 return universes;
}
function usbFrame(values){if(!Buffer.isBuffer(values)||values.length!==512)throw Error('Expected 512 channels');return Buffer.concat([Buffer.from([0x7e,6,1,2,0]),values,Buffer.from([0xe7])]);}
function artnetFrame(universe,values,seq=1){if(!Number.isInteger(universe)||universe<1||universe>32768||!Buffer.isBuffer(values)||values.length!==512)throw Error('Invalid universe');const p=Buffer.alloc(18+512);p.write('Art-Net\0',0,'ascii');p.writeUInt16LE(0x5000,8);p.writeUInt16BE(14,10);p[12]=seq&255;p.writeUInt16LE(universe-1,14);p.writeUInt16BE(512,16);values.copy(p,18);return p;}
function privateIPv4(ip){if(net.isIP(ip)!==4)return false;const [a,b]=ip.split('.').map(Number);return a===127||a===10||a===172&&b>=16&&b<=31||a===192&&b===168||a===169&&b===254;}
module.exports={render,usbFrame,artnetFrame,privateIPv4};
