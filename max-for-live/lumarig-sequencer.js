// Max JS / ES5-compatible: named lighting blocks compile to native MIDI notes.
function compileLightingNotes(blocks,presets,length){
 if(typeof length!=="number"||!isFinite(length)||length<0.25||length>4096)throw Error("Invalid clip length");
 if(!Array.isArray(blocks)||blocks.length>4096)throw Error("Too many lighting blocks");
 var slots={};presets.forEach(function(p){slots[p.note]=true;});
 var notes=blocks.map(function(b){
  if(!b||(typeof b.note!=="number"||!isFinite(b.note)||Math.floor(b.note)!==b.note)||b.note<0||b.note>127||!slots[b.note])throw Error("Unknown preset");
  if(typeof b.start!=="number"||!isFinite(b.start)||b.start<0||typeof b.duration!=="number"||!isFinite(b.duration)||b.duration<0.25||b.start+b.duration>length+1e-7)throw Error("Block outside clip");
  return {pitch:b.note,start_time:b.start,duration:b.duration,velocity:100,probability:1,mute:0};
 }).sort(function(a,b){return a.pitch-b.pitch||a.start_time-b.start_time;});
 for(var i=1;i<notes.length;i++){var a=notes[i-1],b=notes[i];if(a.pitch===b.pitch&&b.start_time<a.start_time+a.duration-1e-7)throw Error("Overlapping blocks with the same preset");}
 return notes;
}

autowatch=0;inlets=1;outlets=1;
mgraphics.init();mgraphics.relative_coords=0;mgraphics.autofill=0;
var presets=[],blocks=[],length=32,offset=0,selected=-1,drag=null,ready=false,notice="Drag a preset name onto its lane. Click Write to create an empty-slot clip.";
var palette=[[.72,.55,.35],[.31,.46,.70],[.53,.36,.72],[.72,.30,.32],[.44,.52,.54],[.65,.58,.33]];
function dimensions(){return {w:box.rect[2]-box.rect[0],h:box.rect[3]-box.rect[1],left:150,top:28,row:25};}
function visible(){return Math.max(1,Math.floor((dimensions().h-55)/25));}
function setbank(s){try{var next=JSON.parse(s);if(Array.isArray(next.presets)){presets=next.presets;offset=Math.min(offset,Math.max(0,presets.length-visible()));mgraphics.redraw();}}catch(e){notice="Bank update failed";mgraphics.redraw();}}
function initialized(){ready=true;}
function clipbeats(n){if(typeof n==="number"&&isFinite(n)&&n>=4&&n<=256&&blocks.every(function(b){return b.start+b.duration<=n;})){length=n;mgraphics.redraw();}}
function snap(n){return Math.round(n*4)/4;}
function bounded(n,min,max){return Math.max(min,Math.min(max,n));}
function color(c){mgraphics.set_source_rgba(c[0],c[1],c[2],1);}
function rect(x,y,w,h,c){color(c);mgraphics.rectangle(x,y,w,h);mgraphics.fill();}
function label(x,y,t,c){color(c);mgraphics.move_to(x,y);mgraphics.show_text(String(t));}
function paint(){
 var d=dimensions(),g=mgraphics,s=(d.w-d.left-8)/length;
 rect(0,0,d.w,d.h,[.065,.07,.08]);g.select_font_face("Arial");g.set_font_size(10);
 label(8,18,"LIGHTING PRESETS",[.76,.78,.81]);label(d.left,18,"CLIP BEATS  |  "+length,[.76,.78,.81]);
 for(var i=0;i<visible();i++){
  var p=presets[offset+i];if(!p)break;var y=d.top+i*d.row;
  rect(4,y,d.w-12,d.row-2,i%2?[.12,.13,.15]:[.15,.16,.18]);rect(6,y+4,4,d.row-10,palette[p.note%palette.length]);
  label(15,y+15,p.name.slice(0,21),[.88,.89,.91]);
  for(var beat=0;beat<length;beat+=Math.max(1,Math.ceil(length/64))){rect(d.left+beat*s,y,1,d.row-2,beat%4===0?[.30,.31,.34]:[.20,.21,.23]);}
  for(var j=0;j<blocks.length;j++){var b=blocks[j];if(b.note!==p.note)continue;var x=d.left+b.start*s,w=Math.max(1,b.duration*s-1);rect(x,y+3,w,d.row-8,palette[p.note%palette.length]);if(j===selected){rect(x,y+3,w,1,[1,1,1]);rect(x,y+d.row-6,w,1,[1,1,1]);}rect(x+w-3,y+6,2,d.row-14,[.85,.85,.85]);}
 }
 label(8,d.h-9,notice.slice(0,115),[.72,.75,.79]);
}
function page(n){offset=bounded(offset+Number(n)*visible(),0,Math.max(0,presets.length-visible()));mgraphics.redraw();}
function onclick(x,y){
 var d=dimensions(),r=Math.floor((y-d.top)/d.row),p=presets[offset+r],s=(d.w-d.left-8)/length;
 if(r<0||r>=visible()||!p||s<=0)return;
 if(x<d.left){drag={kind:"new",note:p.note,index:-1};return;}
 var beat=bounded(snap((x-d.left)/s),0,length-.25);selected=-1;
 for(var i=blocks.length-1;i>=0;i--){var b=blocks[i];if(b.note===p.note&&x>=d.left+b.start*s&&x<=d.left+(b.start+b.duration)*s){selected=i;drag={kind:Math.abs(x-d.left-(b.start+b.duration)*s)<=7?"resize":"move",index:i,original:{note:b.note,start:b.start,duration:b.duration},x:x};break;}}
 if(selected<0){var candidate={note:p.note,start:beat,duration:Math.min(4,length-beat)};try{compileLightingNotes(blocks.concat([candidate]),presets,length);blocks.push(candidate);selected=blocks.length-1;}catch(e){notice=e.message;}}
 mgraphics.redraw();
}
function ondrag(x,y,but){
 if(!drag)return;var d=dimensions(),s=(d.w-d.left-8)/length;
 if(drag.kind==="new"){if(!but&&x>=d.left){var start=bounded(snap((x-d.left)/s),0,length-.25),b={note:drag.note,start:start,duration:Math.min(4,length-start)};try{compileLightingNotes(blocks.concat([b]),presets,length);blocks.push(b);selected=blocks.length-1;}catch(e){notice=e.message;}}}
 else {var original=drag.original,next={note:original.note,start:original.start,duration:original.duration},delta=snap((x-drag.x)/s);if(drag.kind==="resize")next.duration=bounded(original.duration+delta,.25,length-original.start);else next.start=bounded(original.start+delta,0,length-original.duration);var candidate=blocks.slice();candidate[drag.index]=next;try{compileLightingNotes(candidate,presets,length);blocks=candidate;notice="Block updated";}catch(e){notice=e.message;}}
 if(!but)drag=null;mgraphics.redraw();
}
function deleteblock(){if(selected>=0){blocks.splice(selected,1);selected=-1;mgraphics.redraw();}}
function clearblocks(){blocks=[];selected=-1;mgraphics.redraw();}
function writeclip(){
 try{
  if(!ready)throw Error("Open inside Ableton and wait for live.thisdevice");
  var notes=compileLightingNotes(blocks,presets,length);if(!notes.length)throw Error("No blocks to write");
  var deviceTrack=new LiveAPI(null,"this_device canonical_parent"), slot=new LiveAPI(null,"live_set view highlighted_clip_slot");
  if(!slot.id||!deviceTrack.id||deviceTrack.type!=="Track")throw Error("Use a top-level lighting MIDI track and select an empty Session slot");
  var parent=new LiveAPI(null,slot.unquotedpath+" canonical_parent");
  if(Number(parent.id)!==Number(deviceTrack.id))throw Error("Select a slot on this device's own lighting track");
  if(Number(slot.get("has_clip"))!==0)throw Error("Slot occupied. Select an empty slot; no clips are overwritten.");
  var song=new LiveAPI(null,"live_set");if(Number(song.get("is_playing"))!==0)throw Error("Stop Live before writing");
  slot.call("create_clip",length);var clip=new LiveAPI(null,slot.unquotedpath+" clip");
  if(!clip.id||Number(clip.get("is_midi_clip"))!==1)throw Error("Could not create MIDI clip");
  clip.call("add_new_notes",{notes:notes});clip.set("name","LumaRig Lighting");notice="Created lighting clip: "+notes.length+" notes. Verify in Live.";
 }catch(e){notice=String(e.message||e);}
 mgraphics.redraw();outlet(0,notice);
}
