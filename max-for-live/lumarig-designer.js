// Max jsui editor. Ableton owns clip playback. Draft edits are explicit.
autowatch=0;inlets=1;outlets=1;
function findIndex(list,fn){for(var i=0;i<list.length;i++)if(fn(list[i],i))return i;return -1;}
function overlap(a,b){return a.pitch===b.pitch&&a.start_time<b.start_time+b.duration-1e-7&&b.start_time<a.start_time+a.duration-1e-7;}
function plan(old,draft,slots,start,end){
 var by={},seen={},adds=[],changes=[],deletes=[];
 old.forEach(function(n){by[n.note_id]=n;});
 draft.forEach(function(n,i){
  var prev=n.note_id===undefined?null:by[n.note_id];
  if(n.note_id!==undefined&&(!prev||seen[n.note_id]))throw Error("Invalid note identity");
  if(prev)seen[n.note_id]=true;
  if(prev&&prev.pitch===n.pitch&&prev.start_time===n.start_time&&prev.duration===n.duration)return;
  if(slots.indexOf(n.pitch)<0||!isFinite(n.start_time)||!isFinite(n.duration)||n.duration<=0||n.start_time<start-1e-7||n.start_time+n.duration>end+1e-7)throw Error("Block exceeds clip or preset bank");
  if(draft.some(function(m,j){return i!==j&&overlap(n,m);}))throw Error("Same preset cannot overlap itself");
  if(prev){var next=JSON.parse(JSON.stringify(prev));next.pitch=n.pitch;next.start_time=n.start_time;next.duration=n.duration;changes.push(next);}
  else adds.push({pitch:n.pitch,start_time:n.start_time,duration:n.duration,velocity:100,probability:1,mute:0});
 });
 old.forEach(function(n){if(!seen[n.note_id]){if(slots.indexOf(n.pitch)<0)throw Error("Unmapped note cannot be deleted");deletes.push(n.note_id);}});
 return {adds:adds,changes:changes,deletes:deletes};
}
function parseNotes(raw){if(raw&&typeof raw.stringify==="function")raw=JSON.parse(raw.stringify());else if(typeof raw==="string")raw=JSON.parse(raw);else if(Array.isArray(raw)&&raw.length===1&&typeof raw[0]==="string")raw=JSON.parse(raw[0]);if(!raw||!Array.isArray(raw.notes))throw Error("Live did not return notes");return raw.notes;}
function fingerprint(n){return JSON.stringify(n.slice().sort(function(a,b){return a.note_id-b.note_id;}).map(function(x){return [x.note_id,x.pitch,x.start_time,x.duration,x.velocity,x.mute,x.probability,x.velocity_deviation,x.release_velocity];}));}
function quant(x,q){return Math.round(x/q)*q;}
var bank=[],groups=[],fixtures=[],services=[],catalogCount=0,results=[],original=[],draft=[],bound=0,start=0,end=16,view=0,span=16,grid=.25,page=0,selected=-1,drag=null,dirty=false,readyFlag=false,capture=false,held=null,tab="Timeline",bankMode=0,dropdown=false,serviceIndex=0,scenes=[],activeIndex=-1,songPage=0,songSelected=0,setupStep=0,modelIndex=0,modeIndex=0,groupIndex=0,universe=1,address=1,quantity=1,notice="Select a MIDI clip on the lighting track. Load Clip.";
var categories=["All presets","Service looks","Color washes","Pulses / chases","Custom"];
mgraphics.init();mgraphics.relative_coords=0;mgraphics.autofill=0;
var pp={connected:false,armed:false},dmx={armed:false,mode:"",message:"Not connected"},ppLibrary=[],ppSelection="",ppSlide=0,ppRead="",dmxDevices=[];
function ppstatus(json){try{var data=JSON.parse(json);Object.keys(data).forEach(function(k){pp[k]=data[k];});if(data.connected&& !data.error)pp.error="";mgraphics.redraw();}catch(e){message(e.message);}}
function ppdata(json){try{var d=JSON.parse(json);ppRead=d.kind;var val=d.result;ppLibrary=Array.isArray(val)?val.slice(0,100):[];if(d.kind==="presentation"&&d.args.length)ppSelection=d.args[0];message(d.kind+" received; "+ppLibrary.length+" items");}catch(e){message(e.message);}}
function ppack(json){message("ProPresenter acknowledged command");}
function dmxstatus(json){try{dmx=JSON.parse(json);mgraphics.redraw();}catch(e){message(e.message);}}
function dmxports(json){try{dmxDevices=JSON.parse(json);message(dmxDevices.length+" serial ports found");}catch(e){message(e.message);}}
function ppbuttons(){return [["ARM / DISARM",10,125],["Disable",139,85],["Libraries",228,95],["Playlists",327,95],["Prev slide",426,100],["Next slide",530,100],["Test slide",634,110]];}
function integrationPaint(l){
 txt(10,106,"PROPRESENTER  |  "+(pp.connected?"CONNECTED":"OFFLINE")+"  |  "+(pp.armed?"ARMED":"DISARMED")+(pp.latency?"  |  "+pp.latency+" ms":""),fg,14);
 ppbuttons().forEach(function(b){button(b[1],116,b[2],b[0],b[0]==="ARM / DISARM"&&pp.armed);});
 txt(10,158,"Connect: ppconnect http://192.168.1.50:1025  (use your actual port)",muted);
 txt(10,176,"Browse: ppread library UUID / ppread presentation UUID / ppread macros",muted);
 txt(10,194,"Trigger explicitly: pptrigger slide UUID INDEX  /  pptrigger macro UUID",muted);
 txt(10,212,pp.error||("Active slide: "+JSON.stringify(pp.slide||null).slice(0,100)),fg,10);
 ppLibrary.slice(0,4).forEach(function(v,i){txt(10,230+i*15,JSON.stringify(v).slice(0,125),muted,10);});
 txt(10,300,"DMX  |  "+(dmx.mode||"OFFLINE")+"  |  "+(dmx.armed?"ARMED":"DISARMED"),fg,14);
 button(10,310,125,"ARM / DISARM",dmx.armed);button(139,310,95,"Scan USB",false);button(238,310,110,"Disconnect",false);
 txt(360,327,String(dmx.message||"").slice(0,75),fg,10);
 txt(10,352,"Connect: dmxusb PORT  or  dmxartnet PRIVATE_IP  |  Verify rig and device before arming.",muted);
 if(dmxDevices.length)txt(10,370,dmxDevices.map(function(d){return d.path;}).join(" / ").slice(0,132),muted,10);
}
function integrationClick(x,y){
 if(y>=116&&y<141){var b=ppbuttons().filter(function(v){return x>=v[1]&&x<v[1]+v[2];})[0];if(!b)return;switch(b[0]){case"ARM / DISARM":outlet(0,["pparm",pp.armed?0:1]);break;case"Disable":outlet(0,"ppdisable");break;case"Libraries":outlet(0,["ppread","libraries"]);break;case"Playlists":outlet(0,["ppread","playlists"]);break;case"Prev slide":outlet(0,["pptrigger","previous"]);break;case"Next slide":outlet(0,["pptrigger","next"]);break;case"Test slide":message("Explicit test: type pptrigger slide UUID INDEX after arming");break;}}
 if(y>=310&&y<335){if(x<135)outlet(0,["dmxarm",dmx.armed?0:1]);else if(x<234)outlet(0,"dmxports");else if(x<348)outlet(0,"dmxoff");}
}
function message(s){notice=String(s);mgraphics.redraw();}
function ready(){readyFlag=true;outlet(0,"designerstate");message("Ready. Select a lighting MIDI clip and click Load Clip.");}
function state(s){try{var d=JSON.parse(s);bank=d.presets;groups=d.groups;fixtures=d.fixtures;services=d.services||[];catalogCount=d.catalogCount;page=Math.min(page,Math.max(0,Math.ceil(filtered().length/8)-1));serviceIndex=Math.min(serviceIndex,Math.max(0,services.length-1));mgraphics.redraw();}catch(e){message(e.message);}}
function catalogresults(s){try{results=JSON.parse(s);modelIndex=0;modeIndex=0;mgraphics.redraw();}catch(e){message(e.message);}}
function filtered(){return bank.filter(function(p){return bankMode===0||bankMode===1&&p.note>=36&&p.note<=72&&!/pulse|chase/.test(p.command.toLowerCase())||bankMode===2&&/wash/i.test(p.name)||bankMode===3&&/pulse|chase/.test(p.command.toLowerCase())||bankMode===4&&(p.note<36||p.note>72);});}
function val(a,k){var v=k==="name"&&typeof a.getstring==="function"?a.getstring(k):a.get(k);return Array.isArray(v)?(k==="name"?v.join(" "):v[0]):v;}
function track(){if(!readyFlag)throw Error("Open inside Max for Live");var a=new LiveAPI(null,"this_device canonical_parent");var path=String(a.unquotedpath||a.path).replace(/"/g,"");if(!/^live_set tracks \d+$/.test(path))throw Error("Place device directly on a MIDI track");return path;}
function current(){var path=track(),c=new LiveAPI(null,"live_set view detail_clip");if(!Number(c.id)||Number(val(c,"is_midi_clip"))!==1)throw Error("Select a MIDI clip");var exact=new LiveAPI(null,"id "+c.id),cp=String(exact.unquotedpath||exact.path).replace(/"/g,"");if(cp.indexOf(path+" clip_slots ")!==0&&cp.indexOf(path+" arrangement_clips ")!==0)throw Error("Select a clip on this lighting track");return exact;}
function bounds(c){var loop=Number(val(c,"looping"));return [Number(val(c,loop?"loop_start":"start_marker")),Number(val(c,loop?"loop_end":"end_marker"))];}
function loadclip(force){try{if(dirty&&!force)throw Error("Write or discard the draft first");if(capture||held)throw Error("Stop capture first");var c=current();if(markerNote(val(c,"name"))>=0)throw Error("Service moment uses a held preset; select its preset instead");var m=bounds(c),n=parseNotes(c.call("get_all_notes_extended"));if(!isFinite(m[0])||!isFinite(m[1])||m[1]<=m[0]||n.length>8192)throw Error("Unsupported clip bounds");bound=Number(c.id);start=m[0];end=m[1];view=start;span=Math.min(16,end-start);original=n;draft=JSON.parse(JSON.stringify(n));selected=-1;dirty=false;message("Loaded "+val(c,"name")+" | "+n.length+" notes");}catch(e){message(e.message);}}
function send(c,method,items){if(!items.length)return;var d=new Dict();d.setparse("wrapper",JSON.stringify({notes:items}));var payload=d.get("wrapper");c.call(method,payload);}
function writeclip(){try{if(capture||held)throw Error("Stop capture first");var c=current();if(!bound||Number(c.id)!==bound)throw Error("Clip changed; load first");if(Number(val(new LiveAPI(null,"live_set"),"is_playing")))throw Error("Stop Live before writing");var m=bounds(c);if(m[0]!==start||m[1]!==end||fingerprint(parseNotes(c.call("get_all_notes_extended")))!==fingerprint(original))throw Error("Clip changed externally; discard and reload");var p=plan(original,draft,bank.map(function(x){return x.note;}),start,end);if(!p.adds.length&&!p.changes.length&&!p.deletes.length){message("No changes");return;}send(c,"apply_note_modifications",p.changes);send(c,"add_new_notes",p.adds);if(p.deletes.length)c.call.apply(c,["remove_notes_by_id"].concat(p.deletes));dirty=false;loadclip(true);message("Write requested. Verify native clip; use Live Undo if needed.");}catch(e){message("Write blocked or incomplete: "+e.message+"; inspect Live before retry");}}
function discard(){if(held){outlet(0,["designerpad",held.pitch,0]);held=null;}capture=false;loadclip(true);}
// Only exact labels (optionally numbered or followed by a separated subtitle) are auto-classified.
// Never infer a service moment from a substring in a song title.
var momentTypes=[
 ["pre-service","House Warm",["pre service","preservice","doors open","gathering","antes del servicio"]],
 ["welcome","Welcome",["welcome","opening","bienvenida","bienvenidos"]],
 ["announcements","Speaker Focus",["announcements","announcement","notices","anuncios","avisos"]],
 ["offering","Offering",["offering","tithes and offering","tithes and offerings","giving","ofrenda","ofrendas","diezmos y ofrendas"]],
 ["preaching","Speaker Focus",["preaching","sermon","message","word","the word","predicacion","mensaje","palabra"]],
 ["altar call","Altar Call",["altar call","altar","invitation","llamado al altar","llamamiento al altar"]],
 ["prayer","Prayer",["prayer","opening prayer","closing prayer","oracion"]],
 ["scripture","Scripture",["scripture","scripture reading","bible reading","lectura biblica"]],
 ["baptism","Full White",["baptism","baptisms","bautismo","bautismos"]],
 ["communion","Prayer",["communion","lords supper","lord's supper","santa cena"]],
 ["testimony","Speaker Focus",["testimony","testimonies","testimonio","testimonios"]],
 ["dismissal","Ending",["dismissal","closing","benediction","despedida","cierre","bendicion"]],
 ["house lights","House Full",["house lights","house full","exit","salida"]]
];
function normalizedScene(name){return String(name).toLowerCase().replace(/[áàäâ]/g,"a").replace(/[éèëê]/g,"e").replace(/[íìïî]/g,"i").replace(/[óòöô]/g,"o").replace(/[úùüû]/g,"u").replace(/ñ/g,"n").replace(/^\s*\d+\s*[.):\-]\s*/,"").split(/\s+[-–—:|]\s+/)[0].replace(/[-_]/g," ").replace(/\s+/g," ").trim();}
function classifyScene(name){var key=normalizedScene(name);for(var i=0;i<momentTypes.length;i++)if(momentTypes[i][2].indexOf(key)>=0)return {type:momentTypes[i][0],preset:momentTypes[i][1]};return null;}
function markerNote(name){var m=/^LR Moment \[(\d{1,3})\]$/.exec(String(name));if(!m)return -1;var n=Number(m[1]);return n>=0&&n<=127?n:-1;}
function suggestMoment(name,items){var type=classifyScene(name);if(!type)return null;var matches=items.filter(function(p){return p.name===type.preset;});return {type:type.type,note:matches.length===1?matches[0].note:-1,preset:type.preset};}
function stopped(){return !Number(val(new LiveAPI(null,"live_set"),"is_playing"));}
function createMomentSlot(index,note){
 if(!stopped()||dirty||capture||held)throw Error("Stop Live and finish the draft first");
 if(!bank.some(function(p){return p.note===note;}))throw Error("Preset slot does not exist");
 var path=track(),count=new LiveAPI(null,"live_set").getcount("scenes");
 if(index<0||index>=count||Math.floor(index)!==index)throw Error("Scene index invalid");
 var slot=new LiveAPI(null,path+" clip_slots "+index);
 if(Number(val(slot,"has_clip")))throw Error("Existing clip preserved");
 slot.call("create_clip",4);
 var clip=new LiveAPI(null,path+" clip_slots "+index+" clip");
 if(!Number(clip.id)||Number(val(clip,"is_midi_clip"))!==1)throw Error("Clip creation not confirmed; inspect slot before retry");
 clip.set("name","LR Moment ["+note+"]");clip.set("looping",1);
 if(markerNote(val(clip,"name"))!==note||Number(val(clip,"looping"))!==1)throw Error("Marker setup not confirmed; inspect new clip");
}
function setupmoments(){
 try{
  if(!stopped()||dirty||capture||held)throw Error("Stop Live and finish the draft first");
  if(!scan())throw Error("Scan failed");
  var created=0,skipped=0,failed=[];
  scenes.forEach(function(row){var m=suggestMoment(row.scene,bank);if(!m)return;if(row.clip||m.note<0){skipped++;return;}try{createMomentSlot(row.index,m.note);created++;}catch(e){failed.push(row.scene+": "+e.message);}});
  scan();message("Created "+created+" moment clips | preserved/skipped "+skipped+" | failures "+failed.length+(failed.length?" | "+failed[0]:""));
 }catch(e){message(e.message);}
}
function momentclip(sceneNumber,note){try{if(typeof sceneNumber!=="number"||typeof note!=="number"||Math.floor(sceneNumber)!==sceneNumber||Math.floor(note)!==note)throw Error("Use momentclip SCENE_NUMBER MIDI_NOTE");createMomentSlot(sceneNumber-1,note);scan();message("Moment clip created; launch the scene to preview");}catch(e){message(e.message);}}
function followmoment(){
 var note=-1,index=-1;
 try{if(readyFlag&&!stopped()){index=activeScene();if(index>=0){var c=new LiveAPI(null,track()+" clip_slots "+index+" clip");if(Number(c.id)&&Number(val(c,"is_midi_clip"))===1&&Number(val(c,"is_playing"))===1)note=markerNote(val(c,"name"));}}}catch(e){note=-1;index=-1;}
 outlet(0,["servicemoment",note]);
 if(index!==activeIndex){activeIndex=index;if(tab==="Services")mgraphics.redraw();}
}

function scan(){try{var path=track(),song=new LiveAPI(null,"live_set"),n=song.getcount("scenes"),next=[];for(var i=0;i<Math.min(n,128);i++){var scene=new LiveAPI(null,"live_set scenes "+i),slot=new LiveAPI(null,path+" clip_slots "+i),name=String(val(scene,"name")),clip="";if(Number(val(slot,"has_clip"))){var c=new LiveAPI(null,path+" clip_slots "+i+" clip");clip=String(val(c,"name"));}next.push({scene:name,clip:clip,index:i,moment:suggestMoment(name,bank)});}scenes=next;message("Read "+next.length+" Ableton scenes in order");return true;}catch(e){message(e.message);return false;}}
function saveset(){try{var name=arrayfromargs(arguments).join(" ").trim();if(!name)throw Error("Use saveset Service name");if(!scan()||!scenes.length)throw Error("No scenes found");if(scenes.some(function(x,i){return scenes.some(function(y,j){return i!==j&&x.scene===y.scene;});}))throw Error("Scene names must be unique");var linked=scenes.filter(function(s){return !!s.clip;});if(!linked.length)throw Error("No lighting clips to link");outlet(0,["saveservice",JSON.stringify({name:name,songs:linked.map(function(s){return {scene:s.scene,clip:s.clip};})})]);message("Save requested: "+linked.length+" linked songs; "+(scenes.length-linked.length)+" scenes without lighting omitted.");}catch(e){message(e.message);}}
function loadservice(){try{var svc=services[serviceIndex];if(!svc)throw Error("No service selected");if(!scan())throw Error("Cannot read Live Set");var rows=svc.songs.map(function(s){var matches=scenes.filter(function(x){return x.scene===s.scene&&x.clip===s.clip;});return {scene:s.scene,clip:s.clip,index:matches.length===1?matches[0].index:-1};});scenes=rows;message(rows.some(function(s){return s.index<0;})?"Some saved songs do not match this Live Set":"Service linked. Launch songs using Ableton scenes.");}catch(e){message(e.message);}}
function saveserviceorder(){try{var name=arrayfromargs(arguments).join(" ").trim();if(!name||!scenes.length)throw Error("Name and song list required");if(scenes.some(function(x){return !x.clip||x.index<0;}))throw Error("Every song needs a matching lighting clip");if(scenes.some(function(x,i){return scenes.some(function(y,j){return i!==j&&x.scene===y.scene;});}))throw Error("Duplicate scene name");outlet(0,["saveservice",JSON.stringify({name:name,songs:scenes.map(function(x){return {scene:x.scene,clip:x.clip};})})]);message("Service save requested: "+name);}catch(e){message(e.message);}}
function removesong(i){if(!(typeof i==="number"&&isFinite(i)&&Math.floor(i)===i)||i<1||i>scenes.length){message("Use removesong ROW (1-based)");return;}scenes.splice(i-1,1);message("Song removed from service draft, not Ableton");}
function movesong(from,to){if(!(typeof from==="number"&&isFinite(from)&&Math.floor(from)===from)||!(typeof to==="number"&&isFinite(to)&&Math.floor(to)===to)||from<1||to<1||from>scenes.length||to>scenes.length){message("Use movesong FROM TO (1-based)");return;}var x=scenes.splice(from-1,1)[0];scenes.splice(to-1,0,x);message("Service draft reordered; Live scene order is unchanged");}
function addsong(index){try{if(!(typeof index==="number"&&isFinite(index)&&Math.floor(index)===index)||index<1)throw Error("Use addsong ABLETON_SCENE_NUMBER");var path=track(),song=new LiveAPI(null,"live_set");if(index>song.getcount("scenes"))throw Error("Scene not found");var i=index-1,scene=new LiveAPI(null,"live_set scenes "+i),slot=new LiveAPI(null,path+" clip_slots "+i);if(!Number(val(slot,"has_clip")))throw Error("Add a lighting MIDI clip to the scene first");var clip=new LiveAPI(null,path+" clip_slots "+i+" clip"),row={scene:String(val(scene,"name")),clip:String(val(clip,"name")),index:i};if(scenes.some(function(x){return x.scene===row.scene;}))throw Error("Scene already in draft");scenes.push(row);message("Song added: "+row.scene);}catch(e){message(e.message);}}
function launchsong(row){try{if(dirty||capture||held)throw Error("Finish the MIDI draft first");if(!row||row.index<0||!row.clip)throw Error("Song needs a matching lighting clip");var path=track(),scene=new LiveAPI(null,"live_set scenes "+row.index),slot=new LiveAPI(null,path+" clip_slots "+row.index);if(String(val(scene,"name"))!==row.scene||!Number(val(slot,"has_clip")))throw Error("Scene changed; scan again");var clip=new LiveAPI(null,path+" clip_slots "+row.index+" clip");if(String(val(clip,"name"))!==row.clip||Number(val(clip,"is_midi_clip"))!==1)throw Error("Lighting clip changed; scan again");scene.call("fire");message("Launch requested: "+row.scene);}catch(e){message(e.message);}}
function nextsong(){var i=findIndex(scenes,function(s){return s.index===activeIndex;});if(i<0){message("Select a song to start");return;}if(i+1>=scenes.length){message("End of service");return;}launchsong(scenes[i+1]);}
function activeScene(){try{return Number(val(new LiveAPI(null,track()),"playing_slot_index"));}catch(e){return -1;}}
function position(){var c=current();if(Number(c.id)!==bound||!Number(val(c,"is_playing")))throw Error("Play the loaded clip to capture");return Number(val(c,"playing_position"));}
function finishpad(){if(!held)return;var h=held;held=null;outlet(0,["designerpad",h.pitch,0]);try{var stop=quant(position(),grid);if(stop<h.at)throw Error("Capture crossed loop boundary; retry");insert(h.pitch,h.at,Math.min(end-h.at,Math.max(grid,stop-h.at)));}catch(e){message(e.message);}}
function insert(pitch,at,dur){if(!bound||at<start||at+dur>end+1e-7||dur<=0)throw Error("Block is outside clip");var n={pitch:pitch,start_time:at,duration:dur};var next=draft.concat([n]);plan(original,next,bank.map(function(p){return p.note;}),start,end);draft=next;selected=draft.length-1;dirty=true;mgraphics.redraw();}
function color(p){var s=p.command.toLowerCase();return /blackout/.test(s)?[.25,.26,.3]:/purple/.test(s)?[.43,.28,.69]:/red/.test(s)?[.64,.22,.28]:/blue/.test(s)?[.22,.37,.68]:/green/.test(s)?[.23,.52,.36]:/amber|gold|warm/.test(s)?[.59,.43,.25]:[.38,.46,.53];}
var fg=[.88,.9,.92],muted=[.59,.63,.68];
function rect(x,y,w,h,c){mgraphics.set_source_rgba(c[0],c[1],c[2],1);mgraphics.rectangle(x,y,Math.max(0,w),Math.max(0,h));mgraphics.fill();}
function txt(x,y,s,c,z){mgraphics.set_source_rgba(c[0],c[1],c[2],1);mgraphics.set_font_size(z||11);mgraphics.move_to(x,y);mgraphics.show_text(String(s));}
function layout(){var w=box.rect[2]-box.rect[0],h=box.rect[3]-box.rect[1];return {w:w,h:h,x:185,y:125,tw:Math.max(100,w-200),rh:Math.max(23,(h-160)/8)};}
var controls=[["Load Clip",10,77],["Write MIDI",91,88],["Discard",183,65],["Capture",252,72],["Delete",328,62],["Grid",394,70],["Prev",468,46],["Next",518,46],["< Time",568,56],["Time >",628,56]];
function button(x,y,w,label,on){rect(x,y,w,25,on?[.27,.43,.36]:[.17,.19,.23]);txt(x+7,y+17,label,fg,11);}
function paint(){var l=layout(),rows=filtered().slice(page*8,page*8+8);rect(0,0,l.w,l.h,[.07,.08,.1]);mgraphics.select_font_face("Arial");txt(10,20,"LUMARIG / DESIGNER",fg,16);txt(l.w-150,20,dirty?"UNSAVED DRAFT":"NATIVE MIDI",muted,10);
 ["Timeline","Services","Setup","Integrations"].forEach(function(t,i){button(10+i*94,29,90,t,tab===t);});
 if(tab==="Integrations"){integrationPaint(l);}else if(tab==="Timeline"){controls.forEach(function(b){button(b[1],61,b[2],b[0]==="Grid"?"Grid "+grid:b[0],b[0]==="Capture"&&capture||b[0]==="Write MIDI");});button(10,92,166,categories[bankMode]+"  v",dropdown);txt(l.x,110,"BEATS "+view.toFixed(2)+" – "+(view+span).toFixed(2)+"  /  page "+(page+1),muted);
 for(var i=0;i<8;i++){var p=rows[i],y=l.y+i*l.rh;rect(l.x,y,l.tw,l.rh-2,[.12,.14,.17]);if(p){rect(10,y,166,l.rh-2,color(p));txt(17,y+l.rh*.6,p.name.slice(0,22),fg);}}
 for(var b=Math.ceil(view);b<=view+span;b++){var x=l.x+(b-view)/span*l.tw;rect(x,l.y,1,l.rh*8,[.23,.25,.28]);}
 draft.forEach(function(n,i){var r=findIndex(rows,function(p){return p.note===n.pitch;});if(r<0||n.start_time+n.duration<=view||n.start_time>=view+span)return;var x=l.x+(Math.max(view,n.start_time)-view)/span*l.tw,w=(Math.min(view+span,n.start_time+n.duration)-Math.max(view,n.start_time))/span*l.tw,y=l.y+r*l.rh+3;rect(x,y,w,l.rh-8,color(rows[r]));if(w>45)txt(x+5,y+14,rows[r].name.slice(0,Math.max(1,Math.floor(w/6)-1)),fg,10);if(i===selected)rect(x+w-4,y,4,l.rh-8,[.9,.9,.9]);});
 if(dropdown)categories.forEach(function(t,i){button(10,119+i*26,166,t,bankMode===i);});
 }else if(tab==="Services"){button(10,61,120,"Scan Live Set",false);button(134,61,70,"Prev",false);button(208,61,70,"Next",false);button(282,61,125,"Load service",false);button(411,61,112,"Launch selected",false);button(527,61,98,"Next song",false);button(629,61,60,"Page -",false);button(693,61,60,"Page +",false);button(757,61,115,"Link moments",false);txt(10,108,services[serviceIndex]?"SAVED: "+services[serviceIndex].name:"No saved services",fg);txt(10,127,"Scan, add/remove/reorder songs; use saveserviceorder NAME to save. Live controls playback.",muted,10);var active=activeIndex;scenes.slice(songPage*10,songPage*10+10).forEach(function(s,i){var y=140+i*23,idx=songPage*10+i;rect(10,y,l.w-20,21,s.index===active&&active>=0?[.24,.43,.34]:idx===songSelected?[.26,.29,.35]:[.14,.16,.19]);txt(18,y+15,(idx+1)+". "+s.scene.slice(0,42)+"  |  "+(markerNote(s.clip)>=0?"HELD LOOK #"+markerNote(s.clip):s.clip||(suggestMoment(s.scene,bank)?"SUGGEST: "+suggestMoment(s.scene,bank).preset:"NO LIGHTING CLIP"))+(s.index<0?" (unmatched)":""),fg);});
 }else{
 ["Catalog","Groups","Patch","Review"].forEach(function(t,i){button(10+i*110,61,106,t,setupStep===i);});
 if(setupStep===0){txt(10,111,"1. Load OFL from the device above. Enter wizardsearch BRAND in the command field.",fg);txt(10,135,catalogCount+" profiles available offline",muted);results.slice(0,9).forEach(function(r,i){button(10,150+i*24,Math.min(520,l.w-25),r.index+"  "+r.name.slice(0,57),i===modelIndex);});}
 else if(setupStep===1){txt(10,111,"2. Select group. Add with addgroup NAME; remove with Remove selected.",fg);button(10,124,135,"Remove selected",false);button(151,124,130,"Load starter bank",false);groups.slice(0,30).forEach(function(g,i){var col=Math.floor(i/10),row=i%10;button(10+col*220,155+row*23,215,g.slice(0,29),i===groupIndex);});}
 else if(setupStep===2){var r=results[modelIndex],m=r&&r.modes[modeIndex];txt(10,110,"3. Patch fixture | select model in Catalog and group in Groups",fg);txt(10,139,r?r.name:"No model selected",fg,14);button(10,151,330,m?m.name+"  ("+m.channels+"ch)  Next mode":"Select a model",false);button(350,151,230,"Group: "+(groups[groupIndex]||"None"),false);var values=[["Universe",universe],["Address",address],["Quantity",quantity]];values.forEach(function(v,i){var x=10+i*190;txt(x,205,v[0]+": "+v[1],fg,14);button(x,215,70,"-1",false);button(x+75,215,70,"+1",false);});txt(10,269,m?"Footprint: "+address+"–"+(address+quantity*m.channels-1):"No footprint",muted);button(10,282,170,"Add fixtures",true);txt(10,331,"Address overlap and universe overflow are checked by the engine.",muted);}
 else{txt(10,111,"4. Verify fixture mode against manufacturer manual. Preview only.",fg);fixtures.slice(0,9).forEach(function(f,i){txt(10,138+i*24,f.id+"  "+f.model+"  |  "+f.group,fg);});txt(10,370,"Use movefixture ID GROUP or unpatch ID in command field.",muted);}
 }
 txt(10,l.h-10,notice.slice(0,126),muted,10);}
function onclick(x,y,but){var l=layout();if(y>=29&&y<54&&x<386){tab=["Timeline","Services","Setup","Integrations"][Math.floor((x-10)/94)]||tab;dropdown=false;mgraphics.redraw();return;}if(tab==="Integrations"){integrationClick(x,y);return;}if(tab==="Services"){if(y>=61&&y<86){if(x<130)scan();else if(x<204)serviceIndex=Math.max(0,serviceIndex-1);else if(x<278)serviceIndex=Math.min(Math.max(0,services.length-1),serviceIndex+1);else if(x<410){loadservice();songPage=0;songSelected=0;}else if(x<523)launchsong(scenes[songSelected]);else if(x<625)nextsong();else if(x<689)songPage=Math.max(0,songPage-1);else if(x<753)songPage=Math.min(Math.max(0,Math.ceil(scenes.length/10)-1),songPage+1);else if(x<872)setupmoments();mgraphics.redraw();}else if(y>=140&&y<370){var i=songPage*10+Math.floor((y-140)/23);if(i<scenes.length)songSelected=i;mgraphics.redraw();}return;}if(tab==="Setup"){if(y>=61&&y<86&&x>=10&&x<450){setupStep=Math.floor((x-10)/110);}else if(setupStep===0&&y>=150&&y<366){var i=Math.floor((y-150)/24);if(results[i]){modelIndex=i;modeIndex=0;}}else if(setupStep===1){if(y>=124&&y<149){if(x<145&&groups[groupIndex])outlet(0,["removegroup",groups[groupIndex]]);else if(x<281)outlet(0,"fillpresets");}else if(y>=155){var i=Math.floor((x-10)/220)*10+Math.floor((y-155)/23);if(groups[i])groupIndex=i;}}else if(setupStep===2){var r=results[modelIndex];if(y>=151&&y<176){if(x<340&&r)modeIndex=(modeIndex+1)%r.modes.length;else if(x<580&&groups.length)groupIndex=(groupIndex+1)%groups.length;}else if(y>=215&&y<240){var i=Math.floor((x-10)/190),delta=(x-10-i*190)<75?-1:1;if(i===0)universe=Math.max(1,Math.min(32768,universe+delta));if(i===1)address=Math.max(1,Math.min(512,address+delta));if(i===2)quantity=Math.max(1,Math.min(128,quantity+delta));}else if(y>=282&&y<307&&x<180&&r&&r.modes[modeIndex]&&groups[groupIndex])outlet(0,["patchfixture",r.index,r.modes[modeIndex].index,universe,address,quantity,groups[groupIndex]]);}mgraphics.redraw();return;}
 if(y>=61&&y<86){var b=controls.filter(function(z){return x>=z[1]&&x<z[1]+z[2];})[0];if(!b)return;switch(b[0]){case"Load Clip":loadclip(false);break;case"Write MIDI":writeclip();break;case"Discard":discard();break;case"Capture":if(held)finishpad();capture=!capture;message(capture?"Capture: hold pads while loaded clip plays":"Capture stopped; stop Live and Write MIDI");break;case"Delete":if(selected>=0){var n=draft[selected];if(bank.some(function(p){return p.note===n.pitch;})){draft.splice(selected,1);selected=-1;dirty=true;}}break;case"Grid":grid=grid===.25?.5:grid===.5?1:grid===1?4:.25;break;case"Prev":page=Math.max(0,page-1);break;case"Next":page=Math.min(Math.max(0,Math.ceil(filtered().length/8)-1),page+1);break;case"< Time":view=Math.max(start,view-span);break;case"Time >":view=Math.min(Math.max(start,end-span),view+span);break;}mgraphics.redraw();return;}
 if(x<176&&y>=92&&y<117){dropdown=!dropdown;mgraphics.redraw();return;}if(dropdown){if(x<176&&y>=119&&y<119+categories.length*26){bankMode=Math.floor((y-119)/26);page=0;}dropdown=false;mgraphics.redraw();return;}
 var r=Math.floor((y-l.y)/l.rh),p=filtered().slice(page*8,page*8+8)[r];if(r<0||r>7||!p)return;
 if(x<176){if(capture){try{var at=quant(position(),grid);if(at>=end)throw Error("At clip end");held={pitch:p.note,at:Math.max(start,at)};outlet(0,["designerpad",p.note,100]);}catch(e){message(e.message);}}else drag={kind:"add",pitch:p.note};return;}
 if(x<l.x||x>l.x+l.tw||!bound)return;var beat=view+(x-l.x)/l.tw*span;
 for(var i=draft.length-1;i>=0;i--){var n=draft[i];if(n.pitch===p.note&&beat>=n.start_time&&beat<=n.start_time+n.duration){selected=i;var edge=Math.abs(beat-n.start_time-n.duration)<span*8/l.tw;drag={kind:edge?"resize":"move",index:i,from:beat,n:JSON.parse(JSON.stringify(n))};mgraphics.redraw();return;}}
 try{insert(p.note,quant(beat,grid),Math.min(grid,end-quant(beat,grid)));}catch(e){message(e.message);}}
function ondrag(x,y,but){if(but)return;if(held){finishpad();return;}if(!drag)return;var d=drag;drag=null;var l=layout(),beat=view+(x-l.x)/l.tw*span;if(x<l.x||x>l.x+l.tw)return;try{if(d.kind==="add"){var at=quant(beat,grid);insert(d.pitch,at,Math.min(4,end-at));}else{var n=JSON.parse(JSON.stringify(d.n)),delta=quant(beat-d.from,grid);if(d.kind==="move")n.start_time=Math.max(start,Math.min(end-n.duration,n.start_time+delta));else n.duration=Math.max(grid,Math.min(end-n.start_time,n.duration+delta));var next=draft.slice();next[d.index]=n;plan(original,next,bank.map(function(p){return p.note;}),start,end);draft=next;dirty=true;}mgraphics.redraw();}catch(e){message(e.message);}}
function notifydeleted(){if(held){outlet(0,["designerpad",held.pitch,0]);held=null;}}
function pulse(){followmoment();if(held){try{position();}catch(e){outlet(0,["designerpad",held.pitch,0]);held=null;capture=false;message("Capture stopped; clip no longer playing");}}}
