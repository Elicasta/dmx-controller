// Build a local catalog from the official OFL checkout. No Cuelight code or data.
const fs=require('node:fs'), path=require('node:path');
const {execFileSync}=require('node:child_process');
function parameter(label,def){
 if(!label||!def)return '';
 const cap=def.capability||((def.capabilities||[]).length===1?def.capabilities[0]:null);
 if(!cap)return '';
 if(cap.type==='Intensity')return 'dimmer';
 if(cap.type==='ColorIntensity'){
  const c=String(cap.color||'').toLowerCase();
  return ['red','green','blue','white','amber','uv'].includes(c)?c:'';
 }
 return '';
}
function convert(brand,model,data){
 const channels=data.availableChannels||{},modes=[];
 for(const m of data.modes||[]){
  if(!Array.isArray(m.channels)||!m.channels.length||m.channels.length>512||m.channels.some(c=>c!==null&&typeof c!=='string'))continue;
  modes.push({name:m.name||m.shortName||'Mode',channels:m.channels.map((c,offset)=>({offset,label:c||'Unused',parameter:parameter(c,channels[c])}))});
 }
 return modes.length?{manufacturer:brand,model:data.name||model,modes}:null;
}
function build(root,out){
 const fixtures=path.join(root,'fixtures'),brands=JSON.parse(fs.readFileSync(path.join(fixtures,'manufacturers.json'),'utf8')),profiles=[];let skipped=0;
 for(const dir of fs.readdirSync(fixtures,{withFileTypes:true}).filter(d=>d.isDirectory()).sort((a,b)=>a.name.localeCompare(b.name))){
  for(const file of fs.readdirSync(path.join(fixtures,dir.name)).filter(f=>f.endsWith('.json')).sort()){
   const data=JSON.parse(fs.readFileSync(path.join(fixtures,dir.name,file),'utf8'));
   if(data.redirectTo){skipped++;continue;}
   const p=convert(brands[dir.name]?.name||dir.name,file.slice(0,-5),data);
   if(p)profiles.push(p);else skipped++;
  }
 }
 let revision;try{revision=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim()}catch{throw Error('Use a Git checkout of official OFL so revision is recorded');}
 const license=fs.readFileSync(path.join(root,'LICENSE'),'utf8');
 if(!/MIT License/i.test(license))throw Error('Unexpected upstream license');
 if(!profiles.length)throw Error('No profiles generated');
 fs.mkdirSync(path.dirname(out),{recursive:true});
 fs.writeFileSync(out,JSON.stringify({version:1,source:'https://github.com/OpenLightingProject/open-fixture-library',revision,profiles}));
 fs.writeFileSync(path.join(path.dirname(out),'OFL-LICENSE.txt'),license);
 console.log(JSON.stringify({profiles:profiles.length,modes:profiles.reduce((n,p)=>n+p.modes.length,0),skipped,revision}));
}
module.exports={convert,parameter,build};
if(require.main===module){if(!process.argv[2])throw Error('Usage: node build-ofl.cjs /path/to/ofl [output.json]');build(path.resolve(process.argv[2]),path.resolve(process.argv[3]||path.join(__dirname,'ofl-catalog.json')));}
