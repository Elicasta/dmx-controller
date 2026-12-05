// LumaRig Live preset bank. Max js, ES5-compatible. No hardware output.
function validNote(n){return typeof n==="number"&&isFinite(n)&&Math.floor(n)===n&&n>=0&&n<=127;}

function noteLabel(n){return ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"][n%12]+(Math.floor(n/12)-2);}

function makePreset(note,name,command,fadeIn,fadeOut){if(!validNote(note))throw new Error("MIDI note must be 0–127");if(typeof name!=="string"||typeof command!=="string")throw new Error("Name and command must be text");name=name.trim();command=command.trim();if(!name||name.length>80||!command||command.length>512||/[\r\n\u0000]/.test(name+command))throw new Error("Name 1–80 and command 1–512 characters, one line each");var p={note:note,name:name,command:command};if(fadeIn!==undefined){if(typeof fadeIn!=="number"||!isFinite(fadeIn)||fadeIn<0||fadeIn>10)throw new Error("Fade in must be 0–10 seconds");p.fadeIn=fadeIn;}if(fadeOut!==undefined){if(typeof fadeOut!=="number"||!isFinite(fadeOut)||fadeOut<0||fadeOut>10)throw new Error("Fade out must be 0–10 seconds");p.fadeOut=fadeOut;}return p;}

function starter(){return {version:1,presets:[[36,"House Warm","House warm white at 70%"],[37,"Deep Worship","Back row deep blue at 35%"],[38,"Purple Wash","Stage purple at 50%"],[39,"Red Pulse","Back row red pulse every beat at 60%"],[40,"Full White","Stage white at 80%"],[41,"Celebration","Stage alternate gold and white every beat"],[42,"Blue Chase","Back row blue chase left to right"],[43,"Blackout","Blackout all controlled fixtures"]].map(function(p){return makePreset(p[0],p[1],p[2]);}).concat([makePreset(44,"Praise Chorus","House warm white at 60%; Back row red pulse at 80%; Stage left blue chase at 100%; Stage right purple chase at 100%; Front white at 40%",0.5,2)])};}

function lookup(bank,n){for(var i=0;i<bank.presets.length;i++)if(bank.presets[i].note===n)return bank.presets[i];return null;}

function validateBank(raw){if(!raw||raw.version!==1||!Array.isArray(raw.presets)||raw.presets.length>128)throw new Error("Unsupported preset bank");var seen={};var presets=raw.presets.map(function(p){if(!p||seen[p.note])throw new Error("Duplicate or invalid MIDI note");var v=makePreset(p.note,p.name,p.command,p.fadeIn,p.fadeOut);seen[v.note]=true;return v;});presets.sort(function(a,b){return a.note-b.note;});return {version:1,presets:presets};}

function put(bank,p){p=makePreset(p.note,p.name,p.command,p.fadeIn,p.fadeOut);return validateBank({version:1,presets:bank.presets.filter(function(x){return x.note!==p.note;}).concat([p])});}

function remove(bank,n){if(!validNote(n))throw new Error("Invalid MIDI note");return {version:1,presets:bank.presets.filter(function(p){return p.note!==n;})};}

function midiRecall(bank,n,v){if(!validNote(n)||!validNote(v)||v===0)return null;return lookup(bank,n);}

function parseDraft(n,s){var parts=s.split("|");if(parts.length<2||parts.length>4)throw new Error("Use Name | command | fade in | fade out");function optional(x){return x===undefined||!x.trim()||x.trim().toLowerCase()==="auto"?undefined:Number(x.trim());}return makePreset(n,parts[0],parts[1],optional(parts[2]),optional(parts[3]));}
function formatDraft(p){if(!p)return "";return p.name+" | "+p.command+(p.fadeIn!==undefined||p.fadeOut!==undefined?" | "+(p.fadeIn===undefined?"auto":p.fadeIn)+" | "+(p.fadeOut===undefined?"auto":p.fadeOut):"");}

autowatch = 0;
inlets = 1;
outlets = 5;
function clamp(n,lo,hi){return Math.max(lo,Math.min(hi,n));}

function parseLook(command){
 var s=command.toLowerCase(),targets=[],groups=["house","front","back row","stage left","stage right"];
 if(/\b(blackout|all|everything)\b/.test(s))targets=groups.slice();
 else {if(/\bhouse\b/.test(s))targets.push("house");if(/\bfront\b/.test(s))targets.push("front");if(/\bback row\b|\bbacklights?\b/.test(s))targets.push("back row");if(/\bstage left\b/.test(s))targets.push("stage left");if(/\bstage right\b/.test(s))targets.push("stage right");if(/\bstage\b/.test(s)&&!/\bstage (left|right)\b/.test(s))targets=targets.concat(["front","back row","stage left","stage right"]);}
 var palette={"warm white":[255,216,160],"deep blue":[20,70,255],"white":[255,255,255],"red":[255,0,0],"blue":[30,100,255],"purple":[145,65,255],"amber":[255,145,30],"gold":[255,190,45],"green":[0,200,80],"pink":[255,70,150]};
 var colors=[],match,rx=/warm white|deep blue|white|red|blue|purple|amber|gold|green|pink/g;while((match=rx.exec(s)))colors.push(palette[match[0]]);
 var black=/\bblackout\b/.test(s);if(/\b(except|strobe|pan|tilt|gobo|zoom|uv)\b/.test(s)||!targets.length||(!black&&!colors.length))return null;
 var m=s.match(/(\d+(?:\.\d+)?)\s*%/);if(m&&Number(m[1])>100)return null;var rate=s.match(/every\s+(\d+(?:\.\d+)?)\s+beats?/);var period=rate?Number(rate[1]):/every half beat/.test(s)?0.5:1;if(period<0.5||period>64)return null;
 if(!black&&colors.length>1&&!/\balternate\b/.test(s))return null;return {targets:targets,colors:black?[[0,0,0]]:colors,level:black?0:m?Number(m[1])/100:0.7,fx:black?"static":/\balternate\b/.test(s)&&colors.length>1?"alternate":/\bchase\b/.test(s)?"chase":/\b(pulse|flash|flashing)\b/.test(s)?"pulse":"static",reverse:/right to left/.test(s),periodBeats:period,black:black};
}

function parseLayers(command){var parts=command.split(";");if(parts.length>8)return null;var out=[];for(var i=0;i<parts.length;i++){var look=parseLook(parts[i].trim());if(!look)return null;out.push(look);}return out;}
function newPlayback(){return {voices:[],master:1,attack:0.5,release:0.5,speed:1,bpm:120,blackout:false,phase:0,last:null};}

function envelope(v,t){return v.off===null?(v.attack<=0?1:clamp((t-v.on)/v.attack,0,1)):v.release<=0?0:v.offLevel*clamp(1-(t-v.off)/v.release,0,1);}

function releaseVoice(v,t,ms){if(v.off===null){v.offLevel=envelope(v,t);v.off=t;v.release=ms;}}

function advance(p,t){if(p.last!==null)p.phase+=Math.max(0,t-p.last)*p.bpm/60000*p.speed;p.last=t;p.voices=p.voices.filter(function(v){return v.off===null||envelope(v,t)>0;});}

function gateOn(p,preset,t,preview){advance(p,t);var looks=parseLayers(preset.command);if(!looks)return false;for(var i=0;i<p.voices.length;i++)if(p.voices[i].note===preset.note&&p.voices[i].preview===preview)releaseVoice(p.voices[i],t,(p.voices[i].releaseOverride===undefined?p.release:p.voices[i].releaseOverride)*1000);p.voices.push({note:preset.note,looks:looks,on:t,attack:(preset.fadeIn===undefined?p.attack:preset.fadeIn)*1000,releaseOverride:preset.fadeOut,off:null,offLevel:0,release:0,phase:p.phase,preview:preview});if(p.voices.length>256)p.voices.shift();return true;}

function gateOff(p,n,t,preview){advance(p,t);p.voices.forEach(function(v){if(v.note===n&&v.preview===preview)releaseVoice(v,t,(v.releaseOverride===undefined?p.release:v.releaseOverride)*1000);});}

function allOff(p,t,immediate){advance(p,t);if(immediate)p.voices=[];else p.voices.forEach(function(v){releaseVoice(v,t,(v.releaseOverride===undefined?p.release:v.releaseOverride)*1000);});}

function renderFrame(p,t){advance(p,t);var groups=["house","front","back row","stage left","stage right"],out=[];for(var g=0;g<groups.length;g++){var lights=[];for(var i=0;i<8;i++){var rgb=[0,0,0];for(var j=0;j<p.voices.length;j++){var v=p.voices[j],l=null;for(var z=0;z<v.looks.length;z++){if(v.looks[z].targets.indexOf(groups[g])>=0)l=v.looks[z];}if(!l)continue;var a=envelope(v,t),phase=Math.max(0,p.phase-v.phase)/l.periodBeats,idx=l.reverse?7-i:i,fx=1,col=l.colors[0];if(l.fx==="pulse")fx=(Math.cos(phase*Math.PI*2)+1)/2;if(l.fx==="chase")fx=Math.floor(phase)%8===idx?1:0.08;if(l.fx==="alternate")col=l.colors[(Math.floor(phase)+idx)%l.colors.length];for(var k=0;k<3;k++)rgb[k]=rgb[k]*(1-a)+col[k]*l.level*fx*a;}lights.push(rgb.map(function(c){return Math.round(clamp(c*p.master*(p.blackout?0:1),0,255));}));}out.push({name:groups[g],lights:lights});}return out;}
var playback = newPlayback();
var bank = starter();
var selected = 36;
function status(s){outlet(3,["set",s]);}
function refresh(){
  var p=lookup(bank,selected);
  outlet(1,["set",formatDraft(p)]);
  var lines=bank.presets.map(function(x){return noteLabel(x.note)+" ["+x.note+"]  "+x.name;});
  outlet(2,["set",lines.join("\n")||"Empty bank"]);
  status("Slot "+noteLabel(selected)+" ["+selected+"]"+(p?" · "+p.name:" · Empty"));
}
function loadbang(){refresh();}
function selectslot(n){if(!validNote(n)){status("Invalid MIDI note");return;}selected=n;refresh();}
function save(){try{var p=parseDraft(selected,arrayfromargs(arguments).join(" "));if(!parseLayers(p.command))throw new Error("Unsupported layer: use group, color, intensity and pulse/chase/alternate; separate with semicolons");bank=put(bank,p);notifyclients();refresh();status("Saved "+noteLabel(selected)+" · "+p.name);}catch(e){status(e.message);}}
function deletepreset(){gateOff(playback,selected,now(),false);gateOff(playback,selected,now(),true);bank=remove(bank,selected);notifyclients();refresh();status("Cleared "+noteLabel(selected));}
function emitPreset(kind,p){outlet(0,[kind,p.note,p.name,p.command]);}
function now(){return Date.now();}
function tick(){outlet(4,["frame",JSON.stringify(renderFrame(playback,now()))]);}
function midi(n,v){if(!validNote(n)||!validNote(v))return;var p=lookup(bank,n),t=now();if(v===0){var active=playback.voices.some(function(x){return x.note===n&&!x.preview&&x.off===null;});gateOff(playback,n,t,false);if(active)outlet(0,["release",n]);return;}if(!p)return;if(!gateOn(playback,p,t,false)){status("Preview unsupported: "+p.name);return;}emitPreset("trigger",p);status("Playing "+noteLabel(n)+" · "+p.name+" (offline)");}
function preview(){var p=lookup(bank,selected);if(!p){status("Empty slot");return;}var t=now();playback.voices.forEach(function(v){if(v.preview)releaseVoice(v,t,(v.releaseOverride===undefined?playback.release:v.releaseOverride)*1000);});if(!gateOn(playback,p,t,true)){status("Unsupported preview command");return;}emitPreset("preview",p);status("Auditioning "+p.name+" · use Stop Preview");}
function stoppreview(){var t=now();playback.voices.forEach(function(v){if(v.preview)releaseVoice(v,t,(v.releaseOverride===undefined?playback.release:v.releaseOverride)*1000);});}
function stopall(){allOff(playback,now(),true);tick();status("Stopped · offline");}
function playing(v){if(v===0)stopall();}
function master(v){if(typeof v==="number"&&isFinite(v))playback.master=clamp(v,0,100)/100;}
function fadein(v){if(typeof v==="number"&&isFinite(v))playback.attack=clamp(v,0,10);}
function fadeout(v){if(typeof v==="number"&&isFinite(v))playback.release=clamp(v,0,10);}
function speed(v){if(typeof v==="number"&&isFinite(v)){advance(playback,now());playback.speed=clamp(v,0.25,4);}}
function tempo(v){if(typeof v==="number"&&isFinite(v)){advance(playback,now());playback.bpm=clamp(v,20,999);}}
function blackout(v){playback.blackout=!!v;tick();}

function getvalueof(){return JSON.stringify(bank);}
function setvalueof(){var args=arrayfromargs(arguments);try{var next=validateBank(JSON.parse(args.join(" ")));bank=next;allOff(playback,now(),true);refresh();}catch(e){status("Bank restore rejected: "+e.message);}}
