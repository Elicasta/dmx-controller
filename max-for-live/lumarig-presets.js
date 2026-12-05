// LumaRig Live preset bank. Max js, ES5-compatible. No hardware output.
function validNote(n){return typeof n==="number"&&isFinite(n)&&Math.floor(n)===n&&n>=0&&n<=127;}

function noteLabel(n){return ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"][n%12]+(Math.floor(n/12)-2);}

function makePreset(note,name,command){if(!validNote(note))throw new Error("MIDI note must be 0–127");if(typeof name!=="string"||typeof command!=="string")throw new Error("Name and command must be text");name=name.trim();command=command.trim();if(!name||name.length>80||!command||command.length>512||/[\r\n\u0000]/.test(name+command))throw new Error("Name 1–80 and command 1–512 characters, one line each");return {note:note,name:name,command:command};}

function starter(){return {version:1,presets:[[36,"House Warm","House warm white at 70%"],[37,"Deep Worship","Back row deep blue at 35%"],[38,"Purple Wash","Stage purple at 50%"],[39,"Red Pulse","Back row red pulse every beat at 60%"],[40,"Full White","Stage white at 80%"],[41,"Celebration","Stage alternate gold and white every beat"],[42,"Blue Chase","Back row blue chase left to right"],[43,"Blackout","Blackout all controlled fixtures"]].map(function(p){return makePreset(p[0],p[1],p[2]);})};}

function lookup(bank,n){for(var i=0;i<bank.presets.length;i++)if(bank.presets[i].note===n)return bank.presets[i];return null;}

function validateBank(raw){if(!raw||raw.version!==1||!Array.isArray(raw.presets)||raw.presets.length>128)throw new Error("Unsupported preset bank");var seen={};var presets=raw.presets.map(function(p){if(!p||seen[p.note])throw new Error("Duplicate or invalid MIDI note");var v=makePreset(p.note,p.name,p.command);seen[v.note]=true;return v;});presets.sort(function(a,b){return a.note-b.note;});return {version:1,presets:presets};}

function put(bank,p){p=makePreset(p.note,p.name,p.command);return validateBank({version:1,presets:bank.presets.filter(function(x){return x.note!==p.note;}).concat([p])});}

function remove(bank,n){if(!validNote(n))throw new Error("Invalid MIDI note");return {version:1,presets:bank.presets.filter(function(p){return p.note!==n;})};}

function midiRecall(bank,n,v){if(!validNote(n)||!validNote(v)||v===0)return null;return lookup(bank,n);}

function parseDraft(n,s){var split=s.indexOf("|");if(split<0)throw new Error("Use Name | lighting command");return makePreset(n,s.slice(0,split),s.slice(split+1));}

autowatch = 0;
inlets = 1;
outlets = 4;
var bank = starter();
var selected = 36;
function status(s){outlet(3,["set",s]);}
function refresh(){
  var p=lookup(bank,selected);
  outlet(1,["set",p?p.name+" | "+p.command:""]);
  var lines=bank.presets.map(function(x){return noteLabel(x.note)+" ["+x.note+"]  "+x.name;});
  outlet(2,["set",lines.join("\n")||"Empty bank"]);
  status("Slot "+noteLabel(selected)+" ["+selected+"]"+(p?" · "+p.name:" · Empty"));
}
function loadbang(){refresh();}
function selectslot(n){if(!validNote(n)){status("Invalid MIDI note");return;}selected=n;refresh();}
function save(){try{var p=parseDraft(selected,arrayfromargs(arguments).join(" "));bank=put(bank,p);notifyclients();refresh();status("Saved "+noteLabel(selected)+" · "+p.name);}catch(e){status(e.message);}}
function deletepreset(){bank=remove(bank,selected);notifyclients();refresh();status("Cleared "+noteLabel(selected));}
function emitPreset(kind,p){outlet(0,[kind,p.note,p.name,p.command]);}
function midi(n,v){var p=midiRecall(bank,n,v);if(p){emitPreset("trigger",p);status("Triggered "+noteLabel(n)+" · "+p.name+" (dry run)");}}
function preview(){var p=lookup(bank,selected);if(p){emitPreset("preview",p);status("Preview "+p.name+" (dry run)");}else status("Empty slot");}
function getvalueof(){return JSON.stringify(bank);}
function setvalueof(){var args=arrayfromargs(arguments);try{var next=validateBank(JSON.parse(args.join(" ")));bank=next;refresh();}catch(e){status("Bank restore rejected: "+e.message);}}
