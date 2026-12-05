'use strict';
// Pure show cue logic. Positions use clip-relative beats (or seconds when explicitly selected).
function normalize(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s*[-–—]\s*\d+(?:\.\d+)?\s*bpm(?:\s*[-–—]\s*[a-g][#b]?(?:m|maj|min)?)?\s*$/i,'').replace(/\s+/g,' ');}
function identity(x){const d=x?.id??x;return typeof d?.uuid==='string'&&typeof d?.name==='string'?{uuid:d.uuid,name:d.name}:null;}
function catalog(raw){if(!Array.isArray(raw))throw Error('Unsupported library response');return raw.map(identity).filter(Boolean);}
function match(name,items,aliases={}){let exact=items.filter(x=>x.name===name);if(exact.length)return {matches:exact,kind:exact.length===1?'exact':'ambiguous'};const k=normalize(name),target=Object.prototype.hasOwnProperty.call(aliases,k)?normalize(aliases[k]):k;let rows=items.filter(x=>normalize(x.name)===target);return {matches:rows,kind:rows.length>1?'ambiguous':rows.length?'normalized':'missing'};}
function presentation(raw,expected){const p=raw?.presentation??raw;const info=identity(p);if(!info||info.uuid!==expected||!Array.isArray(p.groups))throw Error('Unsupported presentation response or identity mismatch');let slides=[];for(const g of p.groups){if(typeof g.name!=='string'||!Array.isArray(g.slides))throw Error('Unsupported slide group');for(const s of g.slides){if(typeof s.text!=='string'&&s.text!==null&&s.text!==undefined)throw Error('Unsupported slide text');const text=s.text||'',label=typeof s.label==='string'?s.label:'',uid=typeof s.id?.uuid==='string'?s.id.uuid:'';slides.push({index:slides.length,text,label,group:g.name,enabled:s.enabled!==false,uid,fingerprint:JSON.stringify([g.name,text,label,uid,s.enabled!==false])});}}if(slides.length>2000)throw Error('Too many slides');return {...info,slides,signature:JSON.stringify(slides.map(s=>s.fingerprint))};}
function validate(program,p){return !!p&&program.presentation===p.uuid&&program.signature===p.signature&&program.cues.every(c=>{const s=p.slides[c.index];return s&&s.enabled&&s.text.trim()&&s.fingerprint===c.fingerprint;});}
function desired(program,pos){let chosen=null;for(const c of program.cues){if(c.enabled!==false&&c.at<=pos+1e-7&&(!chosen||c.at>=chosen.at))chosen=c;}return chosen;}
class Scheduler{
 constructor(){this.reset();}
 reset(){this.key='';this.last=null;this.sent='';this.pending='';this.generation=0;this.suspended=true;this.reason='Resume required';}
 resume(){this.suspended=false;this.reason='';this.sent='';this.pending='';this.generation++;}
 pause(reason='Paused'){this.suspended=true;this.reason=reason;this.generation++;this.pending='';}
 update(sample,program){
  if(!sample?.playing||!program){if(this.key)this.generation++;this.key='';this.last=null;this.sent='';this.pending='';return null;}
  const key=sample.key+'|'+program.id;
  if(this.key!==key){this.key=key;this.generation++;this.sent='';this.pending='';}
  this.last=sample.position;
  if(this.suspended)return null;
  const c=desired(program,sample.position+(program.offset||0)*(sample.unit==='beats'?sample.bpm/60:1));
  if(!c){this.sent='';return null;}
  const token=key+'|'+c.id+'|'+c.index;
  if(token===this.sent||token===this.pending)return null;
  return {token,generation:this.generation,kind:'slide',args:[program.presentation,c.index],cue:c};
 }
 begin(job){if(job.generation!==this.generation||this.suspended)return false;this.pending=job.token;return true;}
 ack(job){if(job.generation===this.generation&&this.pending===job.token){this.sent=job.token;this.pending='';}}
 reject(job){if(job.generation===this.generation&&this.pending===job.token)this.pending='';}
}
function observed(raw){const x=raw?.presentation_index;return x&&Number.isInteger(x.index)&&x.index>=0&&typeof x.presentation_id?.uuid==='string'?{uuid:x.presentation_id.uuid,index:x.index}:null;}
function choose(programs,sample){if(!sample?.playing||sample.unit!=='beats')return null;const rows=programs.filter(p=>p.scene===sample.scene&&p.clip===sample.clip);return rows.length===1?rows[0]:null;}
module.exports={normalize,identity,catalog,match,presentation,validate,desired,observed,choose,Scheduler};
