'use strict';
// Independent ProPresenter HTTP transport. No desktop or cloud dependency.
const http=require('node:http'), net=require('node:net'), dns=require('node:dns').promises;
function localAddress(ip){if(ip==='::1')return true;if(ip.startsWith('::ffff:'))ip=ip.slice(7);if(net.isIP(ip)!==4)return false;const a=ip.split('.').map(Number);return a[0]===127||a[0]===10||a[0]===192&&a[1]===168||a[0]===172&&a[1]>=16&&a[1]<=31||a[0]===169&&a[1]===254;}
function baseUrl(raw){const u=new URL(String(raw));if(u.protocol!=='http:'||!u.port||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Use http://LOCAL_HOST:PORT');return u;}
async function resolveLocal(u){const host=u.hostname.replace(/^\[|\]$/g,'');const rows=net.isIP(host)?[{address:host,family:net.isIP(host)}]:await dns.lookup(host,{all:true});if(!rows.length||rows.some(r=>!localAddress(r.address)))throw Error('Use a trusted private LAN or loopback host');return rows[0];}
function id(s){s=String(s);if(!/^[A-Za-z0-9_-]{1,128}$/.test(s))throw Error('Invalid resource ID');return encodeURIComponent(s);}
function index(n){n=Number(n);if(!Number.isInteger(n)||n<0||n>10000)throw Error('Invalid slide index');return n;}
const reads={version:'/version',slide:'/v1/status/slide',active:'/v1/presentation/active',index:'/v1/presentation/slide_index',libraries:'/v1/libraries',playlists:'/v1/playlists',macros:'/v1/macros',looks:'/v1/looks',media:'/v1/media/playlists',clears:'/v1/clear/groups'};
function readPath(kind,args){if(Object.prototype.hasOwnProperty.call(reads,kind))return reads[kind];switch(kind){case'library':return '/v1/library/'+id(args[0]);case'playlist':return '/v1/playlist/'+id(args[0]);case'presentation':return '/v1/presentation/'+id(args[0]);case'thumbnail':return '/v1/presentation/'+id(args[0])+'/thumbnail/'+index(args[1]);case'mediaplaylist':return '/v1/media/playlist/'+id(args[0]);default:throw Error('Unsupported read');}}
function triggerPath(kind,args){switch(kind){case'next':case'previous':return '/v1/presentation/active/'+kind+'/trigger';case'presentation':return '/v1/presentation/'+id(args[0])+'/trigger';case'slide':return '/v1/presentation/'+id(args[0])+'/'+index(args[1])+'/trigger';case'group':return '/v1/presentation/'+id(args[0])+'/group/'+id(args[1])+'/trigger';case'macro':case'look':return '/v1/'+kind+'/'+id(args[0])+'/trigger';case'clear':return '/v1/clear/group/'+id(args[0])+'/trigger';case'media':return '/v1/media/playlist/'+id(args[0])+'/'+id(args[1])+'/trigger';default:throw Error('Unsupported action');}}
async function request(raw,path,{timeout=1000,signal,binary=false}={}){
 const u=baseUrl(raw);const target=await resolveLocal(u);
 if(signal?.aborted)throw Error('Cancelled');
 return new Promise((resolve,reject)=>{
  const req=http.request({hostname:target.address,family:target.family,port:Number(u.port),path,method:'GET',agent:false,headers:{Host:u.host,'Cache-Control':'no-store, no-cache',Pragma:'no-cache',Accept:binary?'image/*':'application/json'},signal},res=>{
   if(res.statusCode<200||res.statusCode>=300){res.resume();reject(Error('HTTP '+res.statusCode+' '+path));return;}
   const chunks=[];let size=0;res.on('data',b=>{size+=b.length;if(size>4*1024*1024){req.destroy(Error('Response exceeds 4 MB'));return;}chunks.push(b);});
   res.on('error',reject);res.on('end',()=>{try{const data=Buffer.concat(chunks);if(binary){if(!/^image\//i.test(res.headers['content-type']||''))throw Error('Invalid thumbnail');resolve({type:res.headers['content-type'],base64:data.toString('base64')});}else resolve(data.length?JSON.parse(data.toString('utf8')):null);}catch(e){reject(e);}});
  });const deadline=setTimeout(()=>req.destroy(Error('Request timeout')),timeout);req.on('close',()=>clearTimeout(deadline));req.on('error',reject);req.end();
 });
}
class Client{
 constructor({send=request,clock=Date.now}={}){this.send=send;this.clock=clock;this.url='';this.enabled=false;this.armed=false;this.connected=false;this.mode='manual';this.generation=0;this.busy=false;this.abort=null;this.retryAt=0;this.failures=0;this.version=null;this.latency=null;}
 configure(url){baseUrl(url);this.disable();this.url=url;this.enabled=true;}
 disable(){this.disarm();this.enabled=false;this.connected=false;this.retryAt=0;this.failures=0;}
 disarm(){this.armed=false;this.generation++;if(this.abort)this.abort.abort();}
 arm(){if(!this.enabled||!this.connected)throw Error('Test connection first');this.armed=true;}
 async poll(){if(!this.enabled||this.busy||this.clock()<this.retryAt)return null;const generation=this.generation;this.busy=true;const controller=new AbortController();this.abort=controller;const t=this.clock();try{const version=await this.send(this.url,reads.version,{signal:controller.signal});if(!version||typeof version!=='object'&&typeof version!=='string')throw Error('Unexpected version payload');const slide=await this.send(this.url,reads.index,{signal:controller.signal});if(generation!==this.generation)return null;this.version=version;this.connected=true;this.latency=this.clock()-t;this.failures=0;this.retryAt=0;return {version,slide,latency:this.latency,armed:this.armed};}catch(e){if(generation!==this.generation)return null;this.connected=false;this.disarm();this.retryAt=this.clock()+Math.min(30000,1000*2**Math.min(this.failures++,5));return {error:e.message,armed:false};}finally{this.busy=false;this.abort=null;}}
 async read(kind,args=[]){if(!this.enabled)throw Error('Integration disabled');return this.send(this.url,readPath(kind,args),{binary:kind==='thumbnail'});}
 async trigger(kind,args=[],{generation=this.generation,expires=this.clock()+400,scheduled=false}={}){if(!this.enabled||!this.armed||!this.connected||generation!==this.generation||expires<this.clock()||scheduled&&this.mode==='manual')throw Error('Command blocked or expired');if(this.busy)throw Error('Busy: command dropped, never queued');const path=triggerPath(kind,args);this.busy=true;const controller=new AbortController();this.abort=controller;try{return await this.send(this.url,path,{signal:controller.signal});}catch(e){this.connected=false;this.disarm();throw e;}finally{this.busy=false;this.abort=null;}}
}
module.exports={Client,request,localAddress,baseUrl,readPath,triggerPath};
