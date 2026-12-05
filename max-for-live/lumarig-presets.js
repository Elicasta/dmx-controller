// LumaRig Live preset bank. Max js, ES5-compatible. No hardware output.
function validNote(n){return typeof n==="number"&&isFinite(n)&&Math.floor(n)===n&&n>=0&&n<=127;}

function noteLabel(n){return ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"][n%12]+(Math.floor(n/12)-2);}

function makePreset(note,name,command,fadeIn,fadeOut){if(!validNote(note))throw new Error("MIDI note must be 0–127");if(typeof name!=="string"||typeof command!=="string")throw new Error("Name and command must be text");name=name.trim();command=command.trim();if(!name||name.length>80||!command||command.length>512||/[\r\n\u0000]/.test(name+command))throw new Error("Name 1–80 and command 1–512 characters, one line each");var p={note:note,name:name,command:command};if(fadeIn!==undefined){if(typeof fadeIn!=="number"||!isFinite(fadeIn)||fadeIn<0||fadeIn>10)throw new Error("Fade in must be 0–10 seconds");p.fadeIn=fadeIn;}if(fadeOut!==undefined){if(typeof fadeOut!=="number"||!isFinite(fadeOut)||fadeOut<0||fadeOut>10)throw new Error("Fade out must be 0–10 seconds");p.fadeOut=fadeOut;}return p;}

function extraPresets(){return [["Soft Amber","House amber at 25%",2,2],["Prayer","Stage warm white at 25%",2,3],["Altar Call","Front warm white at 45%; Back row deep blue at 20%",3,3],["Scripture","Front white at 65%; House warm white at 40%",1,1],["Welcome","House warm white at 85%; Stage white at 65%",1,1],["Offering","House warm white at 65%; Back row gold at 50%",1,2],["Quiet Worship","Front warm white at 25%; Back row purple at 25%",2,3],["Worship Build","Back row blue pulse every 4 beats at 65%; Front warm white at 45%",2,2],["Blue Wash","Stage blue at 55%",1,2],["Amber Wash","Stage amber at 65%",1,2],["Red Wash","Stage red at 70%",1,2],["Green Wash","Stage green at 55%",1,2],["Pink Wash","Stage pink at 55%",1,2],["Gold Wash","Stage gold at 70%",1,2],["White Accent","Stage white at 100%",0.05,0.3],["Blue Pulse","Back row blue pulse every 2 beats at 70%",0.25,0.5],["Purple Pulse","Back row purple pulse every 2 beats at 70%",0.25,0.5],["Amber Chase","Back row amber chase every beat at 85%",0.2,0.5],["Reverse Blue Chase","Back row blue chase right to left every beat at 85%",0.2,0.5],["Praise Gold","Back row alternate gold and white every beat at 85%; Front white at 60%",0.3,1],["Praise Split","Stage left blue chase every beat; Stage right purple chase right to left every beat",0.3,1],["Celebration Warm","House warm white at 70%; Stage alternate gold and white every 2 beats",0.5,1],["Choir Wash","Front warm white at 75%; Back row blue at 40%",1,1],["Speaker Focus","Front warm white at 80%",1,1],["House Half","House warm white at 50%",1,1],["House Full","House warm white at 100%",1,1],["House Dim","House warm white at 15%",2,2],["Ending","Stage warm white at 35%; House warm white at 60%",3,3]].map(function(p,i){return makePreset(45+i,p[0],p[1],p[2],p[3]);});}
function starter(){return {version:1,presets:[[36,"House Warm","House warm white at 70%"],[37,"Deep Worship","Back row deep blue at 35%"],[38,"Purple Wash","Stage purple at 50%"],[39,"Red Pulse","Back row red pulse every beat at 60%"],[40,"Full White","Stage white at 80%"],[41,"Celebration","Stage alternate gold and white every beat"],[42,"Blue Chase","Back row blue chase left to right"],[43,"Blackout","Blackout all controlled fixtures"]].map(function(p){return makePreset(p[0],p[1],p[2]);}).concat([makePreset(44,"Praise Chorus","House warm white at 60%; Back row red pulse at 80%; Stage left blue chase at 100%; Stage right purple chase at 100%; Front white at 40%",0.5,2)]).concat(extraPresets())};}

function lookup(bank,n){for(var i=0;i<bank.presets.length;i++)if(bank.presets[i].note===n)return bank.presets[i];return null;}

function validateBank(raw){if(!raw||raw.version!==1||!Array.isArray(raw.presets)||raw.presets.length>128)throw new Error("Unsupported preset bank");var seen={};var presets=raw.presets.map(function(p){if(!p||seen[p.note])throw new Error("Duplicate or invalid MIDI note");var v=makePreset(p.note,p.name,p.command,p.fadeIn,p.fadeOut);seen[v.note]=true;return v;});presets.sort(function(a,b){return a.note-b.note;});return {version:1,presets:presets};}

function put(bank,p){p=makePreset(p.note,p.name,p.command,p.fadeIn,p.fadeOut);return validateBank({version:1,presets:bank.presets.filter(function(x){return x.note!==p.note;}).concat([p])});}

function remove(bank,n){if(!validNote(n))throw new Error("Invalid MIDI note");return {version:1,presets:bank.presets.filter(function(p){return p.note!==n;})};}

function midiRecall(bank,n,v){if(!validNote(n)||!validNote(v)||v===0)return null;return lookup(bank,n);}

function parseDraft(n,s){var parts=s.split("|");if(parts.length<2||parts.length>4)throw new Error("Use Name | command | fade in | fade out");function optional(x){return x===undefined||!x.trim()||x.trim().toLowerCase()==="auto"?undefined:Number(x.trim());}return makePreset(n,parts[0],parts[1],optional(parts[2]),optional(parts[3]));}
function formatDraft(p){if(!p)return "";return p.name+" | "+p.command+(p.fadeIn!==undefined||p.fadeOut!==undefined?" | "+(p.fadeIn===undefined?"auto":p.fadeIn)+" | "+(p.fadeOut===undefined?"auto":p.fadeOut):"");}

autowatch = 0;
inlets = 1;
outlets = 8;
function clamp(n,lo,hi){return Math.max(lo,Math.min(hi,n));}


var demoGroups=["house","front","back row","stage left","stage right"];
function norm(s){return String(s).toLowerCase().trim().replace(/\s+/g," ");}
function integer(n,min,max){return typeof n==="number"&&isFinite(n)&&Math.floor(n)===n&&n>=min&&n<=max;}
function cleanGroup(s){var v=norm(s);if(!/^[a-z0-9][a-z0-9 -]{0,47}$/.test(v)||/^(all|everything|stage|blackout)$/.test(v))throw Error("Invalid or reserved group");return v;}
function validateRig(raw){
 if(!Array.isArray(raw)||raw.length>512)throw Error("Rig must contain at most 512 fixtures");
 var used=Object.create(null),ids=Object.create(null),out=[];
 raw.forEach(function(f){
  if(!f||typeof f.id!=="string"||!f.id||ids[f.id]||typeof f.model!=="string"||typeof f.manufacturer!=="string"||typeof f.mode!=="string"||!integer(f.universe,1,32768)||!integer(f.address,1,512)||!Array.isArray(f.channels)||!f.channels.length||f.channels.length>512||f.address+f.channels.length-1>512)throw Error("Invalid fixture or DMX footprint");
  var group=cleanGroup(f.group);ids[f.id]=true;
  var channels=f.channels.map(function(c,i){if(!c||c.offset!==i||typeof c.label!=="string"||typeof c.parameter!=="string")throw Error("Invalid channel mapping");var key=f.universe+":"+(f.address+i);if(used[key])throw Error("DMX collision at "+key);used[key]=true;return {offset:i,label:c.label,parameter:c.parameter};});
  out.push({id:f.id,manufacturer:f.manufacturer,model:f.model,mode:f.mode,universe:f.universe,address:f.address,group:group,channels:channels});
 });return out;
}
function validateGroups(raw){if(!Array.isArray(raw)||raw.length>64)throw Error("Up to 64 groups");var names=[];raw.forEach(function(g){g=cleanGroup(g);if(names.indexOf(g)>=0)throw Error("Duplicate group");names.push(g);});return names;}
function groupsFor(p){if(p.groups!==null)return p.groups.slice();if(!p.rig.length)return demoGroups.slice();var names=[];p.rig.forEach(function(f){if(names.indexOf(f.group)<0)names.push(f.group);});return names;}
function syncGroups(p,rig){var names=groupsFor(p);rig.forEach(function(f){if(names.indexOf(f.group)<0)names.push(f.group);});return validateGroups(names);}
function addgroup(){try{var name=cleanGroup(arrayfromargs(arguments).join(" ")),names=groupsFor(playback);if(names.indexOf(name)>=0)throw Error("Group already exists");playback.groups=validateGroups(names.concat([name]));notifyclients();refresh();status("Added group "+name);}catch(e){status(e.message);}}
function removegroup(){try{var name=cleanGroup(arrayfromargs(arguments).join(" ")),names=groupsFor(playback);if(names.indexOf(name)<0)throw Error("Group not found");if(playback.rig.some(function(f){return f.group===name;}))throw Error("Move or unpatch fixtures first");var re=new RegExp("\\b"+name+"\\b","i");if(bank.presets.some(function(p){return re.test(p.command);}))throw Error("Group is used by a preset. Edit or delete that preset first.");allOff(playback,now(),true);playback.groups=names.filter(function(g){return g!==name;});notifyclients();refresh();status("Removed group "+name);}catch(e){status(e.message);}}
function movefixture(id){try{var group=cleanGroup(arrayfromargs(arguments).slice(1).join(" "));if(groupsFor(playback).indexOf(group)<0)throw Error("Create group first");var found=false;var next=playback.rig.map(function(f){if(f.id!==String(id))return f;found=true;var copy=JSON.parse(JSON.stringify(f));copy.group=group;return copy;});if(!found)throw Error("Fixture not found");commitRig(next);refresh();}catch(e){status(e.message);}}
function fillpresets(){var added=0;starter().presets.forEach(function(p){if(!lookup(bank,p.note)){bank=put(bank,p);added++;}});notifyclients();refresh();status("Added "+added+" starter presets without replacing existing slots");}

function validateServices(raw){if(!Array.isArray(raw)||raw.length>40)throw Error("Up to 40 services");var names=[];return raw.map(function(x){if(!x||typeof x.name!=="string"||!x.name.trim()||x.name.length>80||names.indexOf(x.name)>=0||!Array.isArray(x.songs)||x.songs.length>128)throw Error("Invalid service");names.push(x.name);var songs=x.songs.map(function(y){if(!y||typeof y.scene!=="string"||!y.scene.trim()||y.scene.length>160||typeof y.clip!=="string"||y.clip.length>160)throw Error("Invalid song");return {scene:y.scene,clip:y.clip};});return {name:x.name,songs:songs};});}
function saveservice(json){try{var x=JSON.parse(json),next=services.filter(function(v){return v.name!==x.name;}).concat([x]);services=validateServices(next);notifyclients();designerstate();status("Saved service "+x.name);}catch(e){status(e.message);}}
function deleteservice(){try{var name=arrayfromargs(arguments).join(" ");services=services.filter(function(v){return v.name!==name;});notifyclients();designerstate();status("Removed service "+name);}catch(e){status(e.message);}}
function findcatalog(q){q=norm(q);return catalog.map(function(f,i){return {f:f,i:i};}).filter(function(x){return norm(x.f.manufacturer+" "+x.f.model).indexOf(q)>=0;}).slice(0,12).map(function(x){return {index:x.i,name:x.f.manufacturer+" "+x.f.model,modes:x.f.modes.map(function(m,j){return {index:j,name:m.name,channels:m.channels.length};})};});}
function wizardsearch(){outlet(6,["catalogresults",JSON.stringify(findcatalog(arrayfromargs(arguments).join(" ")))]);}
function newpreset(){try{var text=arrayfromargs(arguments).join(" "),n=-1;for(var i=0;i<128;i++)if(!lookup(bank,i)){n=i;break;}if(n<0)throw Error("Preset bank full");var p=parseDraft(n,text);if(!parseLayers(p.command,groupsFor(playback)))throw Error("Unsupported preset targets or effects");bank=put(bank,p);selected=n;notifyclients();refresh();}catch(e){status(e.message);}}

function designerstate(){outlet(6,["state",JSON.stringify({presets:bank.presets,groups:groupsFor(playback),fixtures:playback.rig.map(function(f){return {id:f.id,model:f.model,group:f.group,universe:f.universe,address:f.address};}),catalogCount:catalog.length,services:services,ppPrograms:ppPrograms})]);}
function designerpad(n,v){if(!validNote(n)||!validNote(v))return;var p=lookup(bank,n),t=now();if(v===0){gateOff(playback,n,t,true);return;}if(p&&!gateOn(playback,p,t,true))status("Preset targets unavailable in this rig");}
function fixturesFor(p,g){return p.rig.filter(function(f){return f.group===g;});}
function previewColor(rgb,f){if(!f)return rgb;var caps=f.channels.map(function(c){return c.parameter;});if(caps.indexOf("red")>=0&&caps.indexOf("green")>=0&&caps.indexOf("blue")>=0)return rgb;if(caps.indexOf("white")>=0||caps.indexOf("dimmer")>=0){var v=Math.round(Math.max.apply(Math,rgb));return [v,v,v];}return [0,0,0];}
function readJsonFile(path){var f=new File(path,"read");if(!f.isopen)throw Error("Cannot open "+path);try{if(f.eof>20000000)throw Error("JSON exceeds 20 MB");return JSON.parse(f.readstring(f.eof));}finally{f.close();}}
var catalog=[];
function loadcatalog(){try{var path=arrayfromargs(arguments).join(" ");var doc=readJsonFile(path);if(doc.version!==1||!Array.isArray(doc.profiles)||doc.profiles.length>10000)throw Error("Invalid OFL catalog");catalog=doc.profiles;designerstate();status("Loaded "+catalog.length+" OFL profiles; search by brand or model");}catch(e){status(e.message);}}
function searchfixtures(){var q=norm(arrayfromargs(arguments).join(" "));var found=catalog.map(function(f,i){return {f:f,i:i};}).filter(function(x){return norm(x.f.manufacturer+" "+x.f.model).indexOf(q)>=0;}).slice(0,15);outlet(2,["set",found.map(function(x){return "["+x.i+"] "+x.f.manufacturer+" "+x.f.model+" | "+x.f.modes.map(function(m,j){return j+":"+m.name+" ("+m.channels.length+"ch)";}).join(", ");}).join("\n")||"No matching fixtures"]);status("Use patch PROFILE MODE UNIVERSE ADDRESS QUANTITY GROUP");}
function patchfixture(profileIndex,modeIndex,universe,address,quantity){try{var group=cleanGroup(arrayfromargs(arguments).slice(5).join(" "));if(!integer(profileIndex,0,catalog.length-1)||!integer(modeIndex,0,511)||!integer(quantity,1,128))throw Error("Invalid profile, mode or quantity");var f=catalog[profileIndex],m=f.modes[modeIndex];if(!m)throw Error("Mode not found");var next=playback.rig.slice();for(var i=0;i<quantity;i++)next.push({id:"u"+universe+"a"+(address+i*m.channels.length),manufacturer:f.manufacturer,model:f.model,mode:m.name,universe:universe,address:address+i*m.channels.length,group:group,channels:m.channels});commitRig(next);status("Patched "+quantity+" "+f.model+" in "+group);}catch(e){status(e.message);}}
function commitRig(next){next=validateRig(next);var names=syncGroups(playback,next);releasemoment(now(),true);allOff(playback,now(),true);playback.rig=next;playback.groups=names;notifyclients();showrig();designerstate();tick();}
function showrig(){outlet(2,["set",playback.rig.map(function(f){return f.id+" "+f.manufacturer+" "+f.model+" | "+f.group+" | "+f.mode;}).join("\n")||"Demo rig (no fixtures patched)"]);}
function unpatch(id){try{var next=playback.rig.filter(function(f){return f.id!==String(id);});if(next.length===playback.rig.length)throw Error("Fixture not found");commitRig(next);}catch(e){status(e.message);}}
function importrig(){try{var raw=readJsonFile(arrayfromargs(arguments).join(" "));if(!raw||raw.version!==1)throw Error("Expected LumaRig Live rig v1");commitRig(raw.fixtures);}catch(e){status(e.message);}}

function parseLook(command,groupNames){
 var s=norm(command),targets=[],groups=groupNames||demoGroups;
 if(/\b(blackout|all|everything)\b/.test(s))targets=groups.slice();
 else {var names=groups.slice().sort(function(a,b){return b.length-a.length;});var remainder=" "+s+" ";names.forEach(function(name){var re=new RegExp("\\b"+name+"\\b","g");if(re.test(remainder)){targets.push(name);remainder=remainder.replace(new RegExp("\\b"+name+"\\b","g")," ");}});if(!targets.length&&/\bstage\b/.test(s))targets=groups.filter(function(g){return g!=="house";});}
 var palette={"warm white":[255,216,160],"deep blue":[20,70,255],"white":[255,255,255],"red":[255,0,0],"blue":[30,100,255],"purple":[145,65,255],"amber":[255,145,30],"gold":[255,190,45],"green":[0,200,80],"pink":[255,70,150]};
 var colors=[],match,rx=/warm white|deep blue|white|red|blue|purple|amber|gold|green|pink/g;while((match=rx.exec(s)))colors.push(palette[match[0]]);
 var black=/\bblackout\b/.test(s);if(/\b(except|strobe|pan|tilt|gobo|zoom|uv)\b/.test(s)||!targets.length||(!black&&!colors.length))return null;
 var m=s.match(/(\d+(?:\.\d+)?)\s*%/);if(m&&Number(m[1])>100)return null;var rate=s.match(/every\s+(\d+(?:\.\d+)?)\s+beats?/);var period=rate?Number(rate[1]):/every half beat/.test(s)?0.5:1;if(period<0.5||period>64)return null;
 if(!black&&colors.length>1&&!/\balternate\b/.test(s))return null;return {targets:targets,colors:black?[[0,0,0]]:colors,level:black?0:m?Number(m[1])/100:0.7,fx:black?"static":/\balternate\b/.test(s)&&colors.length>1?"alternate":/\bchase\b/.test(s)?"chase":/\b(pulse|flash|flashing)\b/.test(s)?"pulse":"static",reverse:/right to left/.test(s),periodBeats:period,black:black};
}

function parseLayers(command,groups){var parts=command.split(";");if(parts.length>8)return null;var out=[];for(var i=0;i<parts.length;i++){var look=parseLook(parts[i].trim(),groups);if(!look)return null;out.push(look);}return out;}
function newPlayback(){return {rig:[],groups:null,voices:[],master:1,attack:0.5,release:0.5,speed:1,bpm:120,blackout:false,phase:0,last:null};}

function envelope(v,t){return v.off===null?(v.attack<=0?1:clamp((t-v.on)/v.attack,0,1)):v.release<=0?0:v.offLevel*clamp(1-(t-v.off)/v.release,0,1);}

function releaseVoice(v,t,ms){if(v.off===null){v.offLevel=envelope(v,t);v.off=t;v.release=ms;}}

function advance(p,t){if(p.last!==null)p.phase+=Math.max(0,t-p.last)*p.bpm/60000*p.speed;p.last=t;p.voices=p.voices.filter(function(v){return v.off===null||envelope(v,t)>0;});}

function gateOn(p,preset,t,preview){advance(p,t);var looks=parseLayers(preset.command,groupsFor(p));if(!looks)return false;for(var i=0;i<p.voices.length;i++)if(p.voices[i].note===preset.note&&p.voices[i].preview===preview)releaseVoice(p.voices[i],t,(p.voices[i].releaseOverride===undefined?p.release:p.voices[i].releaseOverride)*1000);p.voices.push({note:preset.note,looks:looks,on:t,attack:(preset.fadeIn===undefined?p.attack:preset.fadeIn)*1000,releaseOverride:preset.fadeOut,off:null,offLevel:0,release:0,phase:p.phase,preview:preview});if(p.voices.length>256)p.voices.shift();return true;}

function gateOff(p,n,t,preview){advance(p,t);p.voices.forEach(function(v){if(v.note===n&&v.preview===preview)releaseVoice(v,t,(v.releaseOverride===undefined?p.release:v.releaseOverride)*1000);});}

function allOff(p,t,immediate){advance(p,t);if(immediate)p.voices=[];else p.voices.forEach(function(v){releaseVoice(v,t,(v.releaseOverride===undefined?p.release:v.releaseOverride)*1000);});}

function renderFrame(p,t){advance(p,t);var groups=groupsFor(p),out=[];for(var g=0;g<groups.length;g++){var lights=[],fixtures=fixturesFor(p,groups[g]),count=p.rig.length?fixtures.length:8;for(var i=0;i<count;i++){var rgb=[0,0,0];for(var j=0;j<p.voices.length;j++){var v=p.voices[j],l=null;for(var z=0;z<v.looks.length;z++){if(v.looks[z].targets.indexOf(groups[g])>=0)l=v.looks[z];}if(!l)continue;var a=envelope(v,t),phase=Math.max(0,p.phase-v.phase)/l.periodBeats,idx=l.reverse?count-1-i:i,fx=1,col=l.colors[0];if(l.fx==="pulse")fx=(Math.cos(phase*Math.PI*2)+1)/2;if(l.fx==="chase")fx=Math.floor(phase)%count===idx?1:0.08;if(l.fx==="alternate")col=l.colors[(Math.floor(phase)+idx)%l.colors.length];for(var k=0;k<3;k++)rgb[k]=rgb[k]*(1-a)+col[k]*l.level*fx*a;}lights.push(previewColor(rgb.map(function(c){return Math.round(clamp(c*p.master*(p.blackout?0:1),0,255));}),fixtures[i]));}out.push({name:groups[g],lights:lights,patched:p.rig.length>0});}return out;}
var playback = newPlayback();
var bank = starter();
var services=[];
var ppPrograms=[];
function validatePPPrograms(raw){
 if(!Array.isArray(raw)||raw.length>128||JSON.stringify(raw).length>1500000)throw Error("Invalid or oversized lyrics library");
 var ids=Object.create(null);
 return raw.map(function(p){
  if(!p||typeof p.id!=="string"||!p.id||p.id.length>400||ids[p.id]||typeof p.scene!=="string"||!p.scene.trim()||p.scene.length>160||typeof p.clip!=="string"||!p.clip||p.clip.length>160||typeof p.presentation!=="string"||! /^[A-Za-z0-9_-]{1,128}$/.test(p.presentation)||typeof p.signature!=="string"||p.signature.length>150000||!Array.isArray(p.cues)||p.cues.length>1000||!isFinite(p.offset)||typeof p.offset!=="number"||Math.abs(p.offset)>2||p.unit!=="beats")throw Error("Invalid lyric program");
  ids[p.id]=true;var cueIds=Object.create(null);
  var cues=p.cues.map(function(c){if(!c||typeof c.id!=="string"||!c.id||c.id.length>80||cueIds[c.id]||typeof c.at!=="number"||!isFinite(c.at)||c.at<0||c.at>100000||!integer(c.index,0,2000)||typeof c.fingerprint!=="string"||c.fingerprint.length>20000)throw Error("Invalid lyric cue");cueIds[c.id]=true;return {id:c.id,at:c.at,index:c.index,fingerprint:c.fingerprint,enabled:c.enabled!==false};});
  cues.sort(function(a,b){return a.at-b.at;});return {id:p.id,scene:p.scene,clip:p.clip,presentation:p.presentation,signature:p.signature,offset:p.offset,unit:"beats",cues:cues};
 });
}
function saveppprogram(json){try{var p=JSON.parse(json);ppPrograms=validatePPPrograms(ppPrograms.filter(function(x){return x.id!==p.id;}).concat([p]));notifyclients();designerstate();status("Saved lyric sequence: "+p.scene);}catch(e){status(e.message);}}

var selected = 36;
// A service moment is a separate, held preview voice, not a long MIDI note.
var momentNote=-1,momentSeen=0;
function releasemoment(t,immediate){
 if(immediate)playback.voices=playback.voices.filter(function(v){return v.preview!=="moment";});
 else playback.voices.forEach(function(v){if(v.preview==="moment")releaseVoice(v,t,(v.releaseOverride===undefined?playback.release:v.releaseOverride)*1000);});
 momentNote=-1;momentSeen=0;
}
function servicemoment(n){
 var t=now();
 if(n===-1){if(momentNote!==-1)releasemoment(t,false);return;}
 if(!validNote(n))return;
 var p=lookup(bank,n);
 if(!p||!parseLayers(p.command,groupsFor(playback))){releasemoment(t,false);return;}
 if(momentNote!==n||!playback.voices.some(function(v){return v.preview==="moment"&&v.note===n&&v.off===null;})){
  releasemoment(t,false);
  if(!gateOn(playback,p,t,"moment"))return;
  momentNote=n;
 }
 momentSeen=t;
}
function expiremoment(t){if(momentNote!==-1&&t-momentSeen>1000)releasemoment(t,true);}

function status(s){outlet(3,["set",s]);}
function refresh(){
  var p=lookup(bank,selected);
  outlet(1,["set",formatDraft(p)]);
  var lines=bank.presets.map(function(x){return noteLabel(x.note)+" ["+x.note+"]  "+x.name;});
  outlet(2,["set",lines.join("\n")||"Empty bank"]);
  status("Slot "+noteLabel(selected)+" ["+selected+"]"+(p?" · "+p.name:" · Empty"));designerstate();
}
function loadbang(){refresh();}
function selectslot(n){if(!validNote(n)){status("Invalid MIDI note");return;}selected=n;refresh();}
function save(){try{var p=parseDraft(selected,arrayfromargs(arguments).join(" "));if(!parseLayers(p.command,groupsFor(playback)))throw new Error("Unsupported layer: use group, color, intensity and pulse/chase/alternate; separate with semicolons");bank=put(bank,p);notifyclients();refresh();status("Saved "+noteLabel(selected)+" · "+p.name);}catch(e){status(e.message);}}
function deletepreset(){if(momentNote===selected)releasemoment(now(),true);gateOff(playback,selected,now(),false);gateOff(playback,selected,now(),true);bank=remove(bank,selected);notifyclients();refresh();status("Cleared "+noteLabel(selected));}
function emitPreset(kind,p){outlet(0,[kind,p.note,p.name,p.command]);}
function now(){return Date.now();}
function previewPacket(p,frame){var fixtures=[],rows=Object.create(null);frame.forEach(function(row){rows[row.name]=row.lights.slice();});p.rig.forEach(function(f){var rgb=rows[f.group]&&rows[f.group].shift();if(rgb)fixtures.push({universe:f.universe,address:f.address,footprint:f.channels.length,rgb:rgb});});return {version:1,fixtures:fixtures};}
function tick(){var t=now();expiremoment(t);var frame=renderFrame(playback,t);outlet(4,["frame",JSON.stringify(frame)]);if(playback.rig.length){var packet=previewPacket(playback,frame);outlet(5,["previewpacket",JSON.stringify(packet)]);var by=Object.create(null);playback.rig.forEach(function(f){by[f.universe+":"+f.address]=f;});outlet(7,["dmxframe",JSON.stringify({version:1,fixtures:packet.fixtures.map(function(f){var fixture=by[f.universe+":"+f.address];return {universe:f.universe,address:f.address,channels:fixture.channels.map(function(c){return c.parameter;}),rgb:f.rgb};})})]);}else outlet(7,["dmxframe",'{"version":1,"fixtures":[]}']);}
function midi(n,v){if(!validNote(n)||!validNote(v))return;var p=lookup(bank,n),t=now();if(v===0){var active=playback.voices.some(function(x){return x.note===n&&!x.preview&&x.off===null;});gateOff(playback,n,t,false);if(active)outlet(0,["release",n]);return;}if(!p)return;if(!gateOn(playback,p,t,false)){status("Preview unsupported: "+p.name);return;}emitPreset("trigger",p);status("Playing "+noteLabel(n)+" · "+p.name+" (offline)");}
function preview(){var p=lookup(bank,selected);if(!p){status("Empty slot");return;}var t=now();playback.voices.forEach(function(v){if(v.preview===true)releaseVoice(v,t,(v.releaseOverride===undefined?playback.release:v.releaseOverride)*1000);});if(!gateOn(playback,p,t,true)){status("Unsupported preview command");return;}emitPreset("preview",p);status("Auditioning "+p.name+" · use Stop Preview");}
function stoppreview(){var t=now();playback.voices.forEach(function(v){if(v.preview===true)releaseVoice(v,t,(v.releaseOverride===undefined?playback.release:v.releaseOverride)*1000);});}
function stopall(){releasemoment(now(),true);allOff(playback,now(),true);tick();status("Stopped · offline");}
function playing(v){if(v===0)stopall();}
function master(v){if(typeof v==="number"&&isFinite(v))playback.master=clamp(v,0,100)/100;}
function fadein(v){if(typeof v==="number"&&isFinite(v))playback.attack=clamp(v,0,10);}
function fadeout(v){if(typeof v==="number"&&isFinite(v))playback.release=clamp(v,0,10);}
function speed(v){if(typeof v==="number"&&isFinite(v)){advance(playback,now());playback.speed=clamp(v,0.25,4);}}
function tempo(v){if(typeof v==="number"&&isFinite(v)){advance(playback,now());playback.bpm=clamp(v,20,999);}}
function blackout(v){playback.blackout=!!v;tick();}

function getvalueof(){return JSON.stringify({version:1,presets:bank.presets,rig:playback.rig,groups:playback.groups,services:services,ppPrograms:ppPrograms});}
function setvalueof(){var args=arrayfromargs(arguments);try{var raw=JSON.parse(args.join(" ")),next=validateBank(raw),nextRig=validateRig(raw.rig||[]),nextGroups=raw.groups==null?null:validateGroups(raw.groups);if(nextGroups&&nextRig.some(function(f){return nextGroups.indexOf(f.group)<0;}))throw Error("Rig references missing group");var nextServices=validateServices(raw.services||[]),nextPP=validatePPPrograms(raw.ppPrograms||[]);bank=next;services=nextServices;ppPrograms=nextPP;releasemoment(now(),true);allOff(playback,now(),true);playback.rig=nextRig;playback.groups=nextGroups;refresh();}catch(e){status("Bank restore rejected: "+e.message);}}
