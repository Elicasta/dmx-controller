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

var lyrics=[],lyricDoc=null,lyricBank=[],lyricPage=0,lyricTarget=null,lyricDraft=null,lyricDirty=false,lyricView=0,lyricSpan=16,lyricDrag=null,lyricSelected=-1,lyricRecord=false,lyricCounter=0,lyricStatus="Validate and arm before automatic output",lyricMode="manual",lyricReference="",lyricLastSample=null,lyricFeedbackKey="",lyricMatch=[],lyricSaving=null;
function ppcatalog(json){try{if(lyricDirty||lyricRecord)throw Error('Save lyric draft and stop recording before browsing');lyricDoc=null;lyricBank=JSON.parse(json);lyricPage=0;message("Loaded "+lyricBank.length+" presentations");}catch(e){message(e.message);}}
function ppmatches(json){try{var x=JSON.parse(json);lyricMatch=x.matches||[];message(x.kind+": "+lyricMatch.map(function(p){return p.name+" ["+p.uuid+"]";}).join(", ").slice(0,95));}catch(e){message(e.message);}}
function ppslides(json){try{var next=JSON.parse(json);if((lyricDirty||lyricRecord)&&(!lyricDoc||next.uuid!==lyricDoc.uuid||next.signature!==lyricDoc.signature))throw Error('Save lyric draft before changing presentations');lyricDoc=next;lyricPage=0;message("Slides loaded: "+lyricDoc.name+" | verify arrangement");}catch(e){message(e.message);}}
function ppautomation(json){try{var x=JSON.parse(json);lyricStatus=x.paused?(x.reason||"Paused"):"FOLLOWING ABLETON";mgraphics.redraw();}catch(e){message(e.message);}}
function ppvalidation(json){try{var a=JSON.parse(json);message("Preflight: "+a.filter(function(x){return x.ok;}).length+"/"+a.length+" valid");}catch(e){message(e.message);}}
function ppcue(json){try{var x=JSON.parse(json);lyricStatus="Triggered slide "+(x.index+1);mgraphics.redraw();}catch(e){message(e.message);}}
function ppobserved(json){try{var x=JSON.parse(json),key=x.uuid+":"+x.index;if(key===lyricFeedbackKey)return;lyricFeedbackKey=key;if(!lyricRecord||!lyricDraft||!lyricLastSample||!lyricLastSample.playing||lyricLastSample.scene!==lyricDraft.scene||lyricLastSample.clip!==lyricDraft.clip||x.uuid!==lyricDraft.presentation||!lyricDoc||lyricDoc.uuid!==x.uuid)return;insertLyric(x.index,Math.max(0,lyricLastSample.position));}catch(e){message(e.message);}}
function ppref(){try{if(lyricRecord||lyricDirty)throw Error("Finish lyric recording/draft first");lyricReference=arrayfromargs(arguments).join(" ").trim();message("Reference: "+(lyricReference||"lighting track"));outlet(0,"pppause");}catch(e){message(e.message);}}
function refTrack(){if(!lyricReference)return track();var song=new LiveAPI(null,"live_set"),count=song.getcount("tracks"),matches=[];for(var i=0;i<count;i++){var t=new LiveAPI(null,"live_set tracks "+i);if(String(val(t,"name"))===lyricReference)matches.push("live_set tracks "+i);}if(matches.length!==1)throw Error("Reference track missing or ambiguous");return matches[0];}
function lyricSample(){try{if(!readyFlag||stopped())return {playing:false};var path=refTrack(),t=new LiveAPI(null,path),i=Number(val(t,"playing_slot_index"));if(i<0)return {playing:false};var clip=new LiveAPI(null,path+" clip_slots "+i+" clip");if(!Number(clip.id)||!Number(val(clip,"is_playing"))||Number(val(clip,"is_triggered")))return {playing:false};if(!Number(val(clip,"is_midi_clip"))&&!Number(val(clip,"warping")))return {playing:false};var scene=new LiveAPI(null,"live_set scenes "+i),pos=Number(val(clip,"playing_position")),origin=Number(val(clip,"start_marker")),bpm=Number(val(new LiveAPI(null,"live_set"),"tempo"));if(!isFinite(pos)||!isFinite(origin)||!isFinite(bpm)||bpm<=0)return {playing:false};return {playing:true,key:String(clip.id),scene:String(val(scene,"name")),clip:String(val(clip,"name")),position:Math.max(0,pos-origin),bpm:bpm,unit:"beats"};}catch(e){return {playing:false};}}
function lyricTick(){if(!pp.connected&&!lyricRecord)return;var next=lyricSample();lyricLastSample=next;outlet(0,["ppframe",JSON.stringify(next)]);if(tab==="Lyrics"&&next.playing)mgraphics.redraw();}
function ppmap(sceneNumber){try{if(lyricDirty||lyricRecord)throw Error("Save or discard lyric draft first");if(!lyricDoc)throw Error("Load presentation first");if(!stopped())throw Error("Stop Live before changing mapping");var i=Number(sceneNumber)-1,path=refTrack(),song=new LiveAPI(null,"live_set");if(!isFinite(i)||Math.floor(i)!==i||i<0||i>=song.getcount("scenes"))throw Error("Use ppmap SCENE_NUMBER (1-based)");var slot=new LiveAPI(null,path+" clip_slots "+i);if(!Number(val(slot,"has_clip")))throw Error("Reference clip missing");var c=new LiveAPI(null,path+" clip_slots "+i+" clip"),sc=new LiveAPI(null,"live_set scenes "+i);if(!Number(val(c,"is_midi_clip"))&&!Number(val(c,"warping")))throw Error("Use MIDI or warped audio reference");var name=String(val(sc,"name")),clip=String(val(c,"name")),id=JSON.stringify([name,clip]);var old=lyrics.filter(function(p){return p.id===id;})[0];if(old&&(old.presentation!==lyricDoc.uuid||old.signature!==lyricDoc.signature))throw Error("Mapping or arrangement changed; use another scene/clip version");lyricDraft=old?JSON.parse(JSON.stringify(old)):{id:id,scene:name,clip:clip,presentation:lyricDoc.uuid,signature:lyricDoc.signature,unit:"beats",offset:0,cues:[]};lyricDirty=!old;lyricView=0;lyricSelected=-1;message("Mapped "+name+" to "+lyricDoc.name);}catch(e){message(e.message);}}
function insertLyric(index,at){if(!lyricDraft||!lyricDoc||lyricDoc.uuid!==lyricDraft.presentation||lyricDoc.signature!==lyricDraft.signature)throw Error("Load mapped presentation");var sl=lyricDoc.slides[index];if(!sl||!sl.enabled||!sl.text.trim())throw Error("Only enabled text slides supported");if(!isFinite(at)||at<0||at>100000)throw Error("Invalid cue position");var beat=Math.max(0,lyricRecord?at:quant(at,grid));if(lyricDraft.cues.length>=1000)throw Error("Cue limit");if(lyricDraft.cues.some(function(c){return c.index===index&&Math.abs(c.at-beat)<.03;}))return;lyricDraft.cues.push({id:"lyric-"+Date.now()+"-"+(++lyricCounter),at:beat,index:index,fingerprint:sl.fingerprint,enabled:true});lyricDraft.cues.sort(function(a,b){return a.at-b.at;});lyricDirty=true;mgraphics.redraw();}
function ppsave(){if(!lyricDraft||lyricRecord||lyricSaving||!stopped()){message("Stop playback and recording first");return;}lyricSaving=JSON.stringify(lyricDraft);outlet(0,["saveppprogram",lyricSaving]);if(lyricSaving){lyricSaving=null;message("Save not confirmed; draft retained");}}
function ppoffset(n){if(!lyricDraft||typeof n!=="number"||!isFinite(n)||Math.abs(n)>2){message("Offset must be -2 to 2 seconds");return;}lyricDraft.offset=n;lyricDirty=true;mgraphics.redraw();}
function lyricPaint(l){var items=lyricDoc?lyricDoc.slides:lyricBank;var buttons=[["Save",10,68],["Preflight",82,94],["Pause",180,76],["Resume",260,83],["Mode: "+lyricMode,347,145],["Record",496,79],["Page -",579,66],["Page +",649,66],["< Beat",719,65],["Beat >",788,75]];buttons.forEach(function(b){button(b[1],61,b[2],b[0],b[0]==="Record"&&lyricRecord);});
 txt(10,110,(lyricDraft?lyricDraft.scene:"No mapped song")+" | "+(lyricDoc?lyricDoc.name:"Browse library with ppbrowse UUID")+" | "+lyricStatus,fg,11);
 txt(10,128,"pppresentation UUID | ppmap SCENE_NUMBER | ppref TRACK NAME | ppoffset SECONDS",muted,10);
 var x0=280,y0=155,w=l.w-x0-15,h=30;txt(x0,145,"LYRICS  |  BEATS "+lyricView+"–"+(lyricView+lyricSpan),muted,10);
 items.slice(lyricPage*7,lyricPage*7+7).forEach(function(p,i){var y=y0+i*31;button(10,y,260,lyricDoc?("#"+(p.index+1)+" "+p.group+" | "+p.text.replace(/\s+/g," ").slice(0,34)):p.name.slice(0,40),false);});
 rect(x0,y0,w,90,[.12,.15,.2]);for(var i=0;i<=16;i++){rect(x0+w*i/16,y0,1,90,[.25,.28,.32]);}
 if(lyricDraft)lyricDraft.cues.forEach(function(c,i){if(c.at<lyricView||c.at>=lyricView+lyricSpan)return;var x=x0+(c.at-lyricView)/lyricSpan*w;rect(x,y0+18,Math.min(46,x0+w-x),48,i===lyricSelected?[.65,.7,.9]:[.31,.37,.7]);txt(x+4,y0+46,String(c.index+1),fg,11);});
 if(lyricLastSample&&lyricLastSample.playing&&lyricLastSample.position>=lyricView&&lyricLastSample.position<=lyricView+lyricSpan){var x=x0+(lyricLastSample.position-lyricView)/lyricSpan*w;rect(x,y0,2,90,[.9,.9,.9]);}
 button(x0,260,110,"Delete cue",false);button(x0+115,260,130,"Rehearse selected",false);
 txt(x0,305,"Drag slide into the beat lane. Drag existing cue to move.",muted,10);txt(x0,322,"Record observes confirmed ProPresenter slide changes.",muted,10);txt(x0,339,"Offset "+(lyricDraft?lyricDraft.offset:0)+" s | "+(lyricDirty?"UNSAVED":"saved")+(lyricRecord?" | RECORDING":""),muted,10);
}
function lyricClick(x,y){try{if(y>=61&&y<86){if(x<78)ppsave();else if(x<176)outlet(0,"ppvalidate");else if(x<256)outlet(0,"pppause");else if(x<343)outlet(0,"ppresume");else if(x<492){lyricMode=lyricMode==="manual"?"automatic":lyricMode==="automatic"?"hybrid":"manual";outlet(0,["ppmode",lyricMode]);}else if(x<575){if(!lyricDraft||!lyricDoc||lyricDoc.uuid!==lyricDraft.presentation||lyricDoc.signature!==lyricDraft.signature)throw Error("Load the mapped presentation first");if(!pp.connected)throw Error("Connect ProPresenter first");lyricRecord=!lyricRecord;lyricFeedbackKey="";if(lyricRecord){outlet(0,"pppause");message("Overdub: operate slides in ProPresenter while song plays");}}else if(x<645)lyricPage=Math.max(0,lyricPage-1);else if(x<715)lyricPage=Math.min(Math.max(0,Math.ceil((lyricDoc?lyricDoc.slides:lyricBank).length/7)-1),lyricPage+1);else if(x<784)lyricView=Math.max(0,lyricView-lyricSpan);else lyricView+=lyricSpan;mgraphics.redraw();return;}
 if(x<270&&y>=155&&y<372){var i=lyricPage*7+Math.floor((y-155)/31);if(lyricDoc&&lyricDoc.slides[i])lyricDrag={kind:"add",index:i};else if(!lyricDoc&&lyricBank[i])outlet(0,["pppresentation",lyricBank[i].uuid]);return;}
 if(!lyricDraft)return;var l=layout(),w=l.w-295;if(x>=280&&y>=155&&y<245){var beat=lyricView+(x-280)/w*lyricSpan;for(var j=lyricDraft.cues.length-1;j>=0;j--){var c=lyricDraft.cues[j];if(beat>=c.at&&beat-c.at<=46/w*lyricSpan){lyricSelected=j;lyricDrag={kind:"move",index:j,from:beat,at:c.at};break;}}}else if(y>=260&&y<285&&lyricSelected>=0){if(x>=280&&x<390){lyricDraft.cues.splice(lyricSelected,1);lyricSelected=-1;lyricDirty=true;}else if(x>=395&&x<525){var cue=lyricDraft.cues[lyricSelected];if(!lyricDoc||lyricDoc.uuid!==lyricDraft.presentation||lyricDoc.signature!==lyricDraft.signature)throw Error("Load and verify mapped presentation");outlet(0,["pptrigger","slide",lyricDraft.presentation,cue.index]);}}mgraphics.redraw();}catch(e){message(e.message);}}
function lyricDrop(x,y){var d=lyricDrag;lyricDrag=null;if(!d||x<280||y<155||y>=245)return;try{var l=layout(),at=lyricView+(x-280)/(l.w-295)*lyricSpan;if(d.kind==="add")insertLyric(d.index,at);else if(lyricDraft&&lyricDraft.cues[d.index]){lyricDraft.cues[d.index].at=Math.max(0,quant(d.at+at-d.from,grid));lyricDraft.cues.sort(function(a,b){return a.at-b.at;});lyricSelected=-1;lyricDirty=true;mgraphics.redraw();}}catch(e){message(e.message);}}

var pp={connected:false,armed:false},dmx={armed:false,mode:"",message:"Not connected"},ppLibrary=[],ppSelection="",ppSlide=0,ppRead="",dmxDevices=[];
function ppstatus(json){try{var data=JSON.parse(json);Object.keys(data).forEach(function(k){pp[k]=data[k];});if(data.connected&& !data.error)pp.error="";if(data.connected)outlet(0,["ppprograms",JSON.stringify(lyrics)]);mgraphics.redraw();}catch(e){message(e.message);}}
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
 button(10,310,125,"ARM / DISARM",dmx.armed);button(139,310,95,"Scan Anyma",false);button(238,310,110,"Disconnect",false);
 txt(360,327,String(dmx.message||"").slice(0,75),fg,10);
 txt(10,352,"Connect: dmxanyma BUS:DEVICE  |  dmxusb PORT  |  dmxartnet PRIVATE_IP",muted);
 if(dmxDevices.length)txt(10,370,dmxDevices.map(function(d){return d.path+(d.verified===false?" (unverified)":"");}).join(" / ").slice(0,132),muted,10);
}
function integrationClick(x,y){
 if(y>=116&&y<141){var b=ppbuttons().filter(function(v){return x>=v[1]&&x<v[1]+v[2];})[0];if(!b)return;switch(b[0]){case"ARM / DISARM":outlet(0,["pparm",pp.armed?0:1]);break;case"Disable":outlet(0,"ppdisable");break;case"Libraries":outlet(0,["ppread","libraries"]);break;case"Playlists":outlet(0,["ppread","playlists"]);break;case"Prev slide":outlet(0,["pptrigger","previous"]);break;case"Next slide":outlet(0,["pptrigger","next"]);break;case"Test slide":message("Explicit test: type pptrigger slide UUID INDEX after arming");break;}}
 if(y>=310&&y<335){if(x<135)outlet(0,["dmxarm",dmx.armed?0:1]);else if(x<234)outlet(0,"dmxanymascan");else if(x<348)outlet(0,"dmxoff");}
}
function message(s){notice=String(s);mgraphics.redraw();}
function ready(){readyFlag=true;outlet(0,"designerstate");message("Ready. Select a lighting MIDI clip and click Load Clip.");}
function state(s){try{var d=JSON.parse(s);bank=d.presets;groups=d.groups;fixtures=d.fixtures;services=d.services||[];lyrics=d.ppPrograms||[];if(lyricSaving&&lyrics.some(function(p){var q=JSON.parse(lyricSaving);return p.id===q.id&&p.scene===q.scene&&p.clip===q.clip&&p.presentation===q.presentation&&p.signature===q.signature&&p.unit===q.unit&&p.offset===q.offset&&JSON.stringify(p.cues)===JSON.stringify(q.cues);})){lyricSaving=null;lyricDirty=false;message("Lyrics saved. Validate before arming.");}outlet(0,["ppprograms",JSON.stringify(lyrics)]);catalogCount=d.catalogCount;page=Math.min(page,Math.max(0,Math.ceil(filtered().length/8)-1));serviceIndex=Math.min(serviceIndex,Math.max(0,services.length-1));mgraphics.redraw();}catch(e){message(e.message);}}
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
// Workspace geometry is the single source for drawing and hit testing.
var palette={canvas:[.055,.063,.075],panel:[.085,.097,.115],line:[.17,.19,.22],accent:[.26,.49,.40],muted:[.54,.59,.64]};
var workspaceTabs=[["Timeline","Programmer"],["Services","Services"],["Setup","Fixtures"],["Lyrics","Lyrics"],["Integrations","Integrations"],["Presets","Presets"]];
var presetSelection=-1;
function layout(){var w=box.rect[2]-box.rect[0],h=box.rect[3]-box.rect[1],x=218,y=156;return {w:w,h:h,x:x,y:y,tw:Math.max(100,w-x-12),rh:Math.max(19,(h-y-53)/8)};}
function button(x,y,w,label,on){rect(x,y,w,25,on?palette.accent:[.15,.17,.20]);txt(x+8,y+17,label,fg,11);}
function small(x,y,w,label,on){rect(x,y,w,24,on?palette.accent:[.13,.15,.18]);txt(x+7,y+16,label,fg,10);}
function timelineControls(l){return [
 ["load",12,65,86,"Load clip"],["write",102,65,91,"Write MIDI"],["discard",197,65,70,"Discard"],["capture",278,65,85,capture?"Recording":"Capture"],
 ["grid",l.x,98,86,"Snap "+grid],["back",l.x+90,98,43,"<"],["forward",l.x+137,98,43,">"],
 ["zoomout",l.x+184,98,45,"Zoom -"],["zoomin",l.x+233,98,45,"Zoom +"],["fit",l.x+282,98,65,"Fit clip"],
 ["prev",12,l.h-46,40,"<"],["next",160,l.h-46,40,">"],
 ["delete",l.w-100,l.h-46,88,"Delete cue"]
 ];}
function hitControl(list,x,y){for(var i=0;i<list.length;i++){var c=list[i];if(x>=c[1]&&x<c[1]+c[3]&&y>=c[2]&&y<c[2]+25)return c[0];}return "";}
function visibleRows(){return filtered().slice(page*8,page*8+8);}
function selectBank(n){bankMode=Math.max(0,Math.min(categories.length-1,n));page=0;dropdown=false;selected=-1;}
function clampView(){span=Math.max(Math.min(grid,end-start),Math.min(span,Math.max(grid,end-start)));view=Math.max(start,Math.min(view,Math.max(start,end-span)));}
function paintTimeline(l){
 var all=filtered(),rows=visibleRows(),total=Math.max(1,Math.ceil(all.length/8)),bottom=l.y+8*l.rh;
 rect(0,59,l.w,36,palette.panel);rect(0,94,207,l.h-94,palette.panel);rect(207,94,1,l.h-94,palette.line);
 timelineControls(l).forEach(function(c){if(c[0]==="delete"&&selected<0)return;small(c[1],c[2],c[3],c[4],c[0]==="write"&&dirty||c[0]==="capture"&&capture);});
 txt(12,112,"PRESET LIBRARY",muted,10);button(12,119,188,categories[bankMode]+"  v",dropdown);
 txt(l.x,141,bound?"LIGHTING CUES  |  Beats "+view.toFixed(2)+" - "+(view+span).toFixed(2):"LIGHTING CUES  |  No clip loaded",muted,10);
 txt(60,l.h-30,all.length?((page*8+1)+"-"+Math.min((page+1)*8,all.length)+" / "+all.length):"0 presets",muted,10);
 for(var i=0;i<8;i++){var p=rows[i],y=l.y+i*l.rh;rect(l.x,y,l.tw,l.rh-1,i%2?[.093,.105,.125]:[.105,.117,.137]);if(p){rect(12,y,188,l.rh-2,[.13,.145,.17]);rect(12,y,4,l.rh-2,color(p));txt(23,y+l.rh*.65,p.name.slice(0,23),fg,11);}}
 var step=span>128?16:span>64?8:span>32?4:1;
 for(var beat=Math.ceil(view/step)*step;beat<=view+span+1e-7;beat+=step){var x=l.x+(beat-view)/span*l.tw;if(x<l.x||x>l.x+l.tw)continue;rect(x,l.y,1,8*l.rh,beat%4===0?[.26,.29,.33]:palette.line);if(beat%4===0&&x<l.w-40)txt(x+3,l.y+10,String(beat),muted,9);}
 draft.forEach(function(n,i){var row=findIndex(rows,function(p){return p.note===n.pitch;});if(row<0||n.start_time+n.duration<=view||n.start_time>=view+span)return;var x=l.x+(Math.max(view,n.start_time)-view)/span*l.tw,w=(Math.min(view+span,n.start_time+n.duration)-Math.max(view,n.start_time))/span*l.tw,y=l.y+row*l.rh+3,h=Math.max(10,l.rh-7);if(i===selected)rect(x-1,y-1,w+2,h+2,[.84,.87,.91]);rect(x,y,w,h,color(rows[row]));if(w>35)txt(x+5,y+Math.min(h-3,14),rows[row].name.slice(0,Math.max(1,Math.floor(w/6)-1)),fg,10);if(i===selected)rect(x+w-4,y,4,h,[.9,.9,.9]);});
 if(!all.length){txt(23,l.y+25,"No presets in this bank",fg,11);txt(23,l.y+42,"Choose All presets",muted,10);button(23,l.y+53,160,"Show all presets",false);txt(l.x+18,l.y+48,"No rows to display. Switch banks to see cues.",fg,12);}
 else if(!bound){txt(l.x+18,l.y+45,"Select a MIDI clip in Ableton.",fg,14);txt(l.x+18,l.y+65,"Then choose Load clip to start programming.",muted,11);}
 else if(!draft.length){txt(l.x+18,l.y+42,"Drag a preset into the timeline.",fg,13);txt(l.x+18,l.y+61,"Or click a row to create a cue.",muted,11);}
 if(selected>=0&&draft[selected]){var n=draft[selected],p=bank.filter(function(p){return p.note===n.pitch;})[0];txt(l.x,l.h-30,(p?p.name:"Cue")+"  |  Start "+n.start_time.toFixed(2)+"  |  Length "+n.duration.toFixed(2),fg,10);}else txt(l.x,l.h-30,"Drag to add  |  Drag cue edge to resize",muted,10);
 if(dropdown){rect(10,145,192,categories.length*26+4,palette.canvas);categories.forEach(function(t,i){button(12,147+i*26,188,t,bankMode===i);});}
}
function paintPresets(l){
 rect(0,59,l.w,l.h-59,palette.panel);txt(14,80,"PRESET LIBRARY",fg,14);txt(14,99,"Select a look to audition it. Edit using the preset controls below.",muted,11);
 var p=bank.filter(function(x){return x.note===presetSelection;})[0];
 button(14,112,105,"Previous",false);button(123,112,105,"Next",false);button(232,112,130,"Load starters",false);
 var first=page*8;bank.slice(first,first+8).forEach(function(v,i){var y=147+i*26;rect(14,y,340,24,v.note===presetSelection?[.20,.32,.28]:[.13,.15,.18]);rect(14,y,4,24,color(v));txt(26,y+16,v.name.slice(0,39),fg);});
 if(!bank.length)txt(14,162,"No presets. Load starters to begin.",fg);
 txt(14,l.h-26,bank.length?((first+1)+"-"+Math.min(first+8,bank.length)+" of "+bank.length):"0 presets",muted,10);
 if(p){txt(380,160,p.name,fg,18);txt(380,184,"Preset slot "+p.note,muted,11);var words=p.command.split(";");words.slice(0,8).forEach(function(v,i){txt(380,207+i*18,v.trim().slice(0,70),fg,10);});button(380,l.h-74,112,"Audition",false);button(496,l.h-74,112,"Stop preview",false);}
 else txt(380,160,"Select a preset to inspect",muted,13);
}
function presetClick(x,y){var l=layout();if(y>=112&&y<137){if(x<119)page=Math.max(0,page-1);else if(x<228)page=Math.min(Math.max(0,Math.ceil(bank.length/8)-1),page+1);else if(x<362)outlet(0,"fillpresets");}else if(x>=14&&x<354&&y>=147&&y<355){var p=bank[page*8+Math.floor((y-147)/26)];if(p){if(presetSelection>=0)outlet(0,["designerpad",presetSelection,0]);presetSelection=p.note;outlet(0,["selectslot",p.note]);}}else if(y>=l.h-74&&y<l.h-49&&presetSelection>=0){if(x>=380&&x<492)outlet(0,["designerpad",presetSelection,100]);else if(x>=496&&x<608)outlet(0,["designerpad",presetSelection,0]);}mgraphics.redraw();}
function paint(){var l=layout();rect(0,0,l.w,l.h,palette.canvas);mgraphics.select_font_face("Arial");txt(12,20,"LumaRig",fg,17);txt(100,20,"/  Production workspace",muted,11);txt(l.w-135,20,dirty||lyricDirty?"UNSAVED CHANGES":"READY",dirty||lyricDirty?[.9,.72,.4]:muted,10);
 workspaceTabs.forEach(function(t,i){button(12+i*115,29,111,t[1],tab===t[0]);});
 if(tab==="Presets"){paintPresets(l);}else if(tab==="Lyrics"){lyricPaint(l);}else if(tab==="Integrations"){integrationPaint(l);}else if(tab==="Timeline"){paintTimeline(l);
 }else if(tab==="Services"){button(10,61,120,"Scan Live Set",false);button(134,61,70,"Prev",false);button(208,61,70,"Next",false);button(282,61,125,"Load service",false);button(411,61,112,"Launch selected",false);button(527,61,98,"Next song",false);button(629,61,60,"Page -",false);button(693,61,60,"Page +",false);button(757,61,115,"Link moments",false);txt(10,108,services[serviceIndex]?"SAVED: "+services[serviceIndex].name:"No saved services",fg);txt(10,127,"Scan, add/remove/reorder songs; use saveserviceorder NAME to save. Live controls playback.",muted,10);var active=activeIndex;scenes.slice(songPage*10,songPage*10+10).forEach(function(s,i){var y=140+i*23,idx=songPage*10+i;rect(10,y,l.w-20,21,s.index===active&&active>=0?[.24,.43,.34]:idx===songSelected?[.26,.29,.35]:[.14,.16,.19]);txt(18,y+15,(idx+1)+". "+s.scene.slice(0,42)+"  |  "+(markerNote(s.clip)>=0?"HELD LOOK #"+markerNote(s.clip):s.clip||(suggestMoment(s.scene,bank)?"SUGGEST: "+suggestMoment(s.scene,bank).preset:"NO LIGHTING CLIP"))+(s.index<0?" (unmatched)":""),fg);});
 }else{
 ["Catalog","Groups","Patch","Review"].forEach(function(t,i){button(10+i*110,61,106,t,setupStep===i);});
 if(setupStep===0){txt(10,111,"1. Load OFL using the tools below. Enter wizardsearch BRAND in the command field.",fg);txt(10,135,catalogCount+" profiles available offline",muted);results.slice(0,9).forEach(function(r,i){button(10,150+i*24,Math.min(520,l.w-25),r.index+"  "+r.name.slice(0,57),i===modelIndex);});}
 else if(setupStep===1){txt(10,111,"2. Select group. Add with addgroup NAME; remove with Remove selected.",fg);button(10,124,135,"Remove selected",false);button(151,124,130,"Load starter bank",false);groups.slice(0,30).forEach(function(g,i){var col=Math.floor(i/10),row=i%10;button(10+col*220,155+row*23,215,g.slice(0,29),i===groupIndex);});}
 else if(setupStep===2){var r=results[modelIndex],m=r&&r.modes[modeIndex];txt(10,110,"3. Patch fixture | select model in Catalog and group in Groups",fg);txt(10,139,r?r.name:"No model selected",fg,14);button(10,151,330,m?m.name+"  ("+m.channels+"ch)  Next mode":"Select a model",false);button(350,151,230,"Group: "+(groups[groupIndex]||"None"),false);var values=[["Universe",universe],["Address",address],["Quantity",quantity]];values.forEach(function(v,i){var x=10+i*190;txt(x,205,v[0]+": "+v[1],fg,14);button(x,215,70,"-1",false);button(x+75,215,70,"+1",false);});txt(10,269,m?"Footprint: "+address+"–"+(address+quantity*m.channels-1):"No footprint",muted);button(10,282,170,"Add fixtures",true);txt(10,331,"Address overlap and universe overflow are checked by the engine.",muted);}
 else{txt(10,111,"4. Verify fixture mode against manufacturer manual. Preview only.",fg);fixtures.slice(0,9).forEach(function(f,i){txt(10,138+i*24,f.id+"  "+f.model+"  |  "+f.group,fg);});txt(10,370,"Use movefixture ID GROUP or unpatch ID in command field.",muted);}
 }
 rect(0,l.h-19,l.w,19,palette.canvas);txt(12,l.h-6,notice.slice(0,126),muted,10);}
function onclick(x,y,but){var l=layout();if(y>=29&&y<54&&x>=12&&x<702){if(held)finishpad();drag=null;lyricDrag=null;if(presetSelection>=0)outlet(0,["designerpad",presetSelection,0]);var next=workspaceTabs[Math.floor((x-12)/115)];if(next){tab=next[0];page=0;}dropdown=false;mgraphics.redraw();return;}if(tab==="Presets"){presetClick(x,y);return;}if(tab==="Lyrics"){lyricClick(x,y);return;}if(tab==="Integrations"){integrationClick(x,y);return;}if(tab==="Services"){if(y>=61&&y<86){if(x<130)scan();else if(x<204)serviceIndex=Math.max(0,serviceIndex-1);else if(x<278)serviceIndex=Math.min(Math.max(0,services.length-1),serviceIndex+1);else if(x<410){loadservice();songPage=0;songSelected=0;}else if(x<523)launchsong(scenes[songSelected]);else if(x<625)nextsong();else if(x<689)songPage=Math.max(0,songPage-1);else if(x<753)songPage=Math.min(Math.max(0,Math.ceil(scenes.length/10)-1),songPage+1);else if(x<872)setupmoments();mgraphics.redraw();}else if(y>=140&&y<370){var i=songPage*10+Math.floor((y-140)/23);if(i<scenes.length)songSelected=i;mgraphics.redraw();}return;}if(tab==="Setup"){if(y>=61&&y<86&&x>=10&&x<450){setupStep=Math.floor((x-10)/110);}else if(setupStep===0&&y>=150&&y<366){var i=Math.floor((y-150)/24);if(results[i]){modelIndex=i;modeIndex=0;}}else if(setupStep===1){if(y>=124&&y<149){if(x<145&&groups[groupIndex])outlet(0,["removegroup",groups[groupIndex]]);else if(x<281)outlet(0,"fillpresets");}else if(y>=155){var i=Math.floor((x-10)/220)*10+Math.floor((y-155)/23);if(groups[i])groupIndex=i;}}else if(setupStep===2){var r=results[modelIndex];if(y>=151&&y<176){if(x<340&&r)modeIndex=(modeIndex+1)%r.modes.length;else if(x<580&&groups.length)groupIndex=(groupIndex+1)%groups.length;}else if(y>=215&&y<240){var i=Math.floor((x-10)/190),delta=(x-10-i*190)<75?-1:1;if(i===0)universe=Math.max(1,Math.min(32768,universe+delta));if(i===1)address=Math.max(1,Math.min(512,address+delta));if(i===2)quantity=Math.max(1,Math.min(128,quantity+delta));}else if(y>=282&&y<307&&x<180&&r&&r.modes[modeIndex]&&groups[groupIndex])outlet(0,["patchfixture",r.index,r.modes[modeIndex].index,universe,address,quantity,groups[groupIndex]]);}mgraphics.redraw();return;}
 if(dropdown){if(x>=12&&x<200&&y>=147&&y<147+categories.length*26)selectBank(Math.floor((y-147)/26));else dropdown=false;mgraphics.redraw();return;}
 if(x>=12&&x<200&&y>=119&&y<144){dropdown=!dropdown;mgraphics.redraw();return;}
 if(!filtered().length&&x>=23&&x<183&&y>=l.y+53&&y<l.y+78){selectBank(0);mgraphics.redraw();return;}
 var action=hitControl(timelineControls(l),x,y);
 if(action){switch(action){case"load":loadclip(false);break;case"write":writeclip();break;case"discard":discard();break;case"capture":if(held)finishpad();if(!bound){message("Load a clip before capture");break;}capture=!capture;message(capture?"Capture: hold pads while loaded clip plays":"Capture stopped; stop Live and Write MIDI");break;
 case"delete":if(selected>=0&&draft[selected]&&bank.some(function(p){return p.note===draft[selected].pitch;})){draft.splice(selected,1);selected=-1;dirty=true;}break;
 case"grid":grid=grid===.25?.5:grid===.5?1:grid===1?4:.25;break;case"prev":page=Math.max(0,page-1);break;case"next":page=Math.min(Math.max(0,Math.ceil(filtered().length/8)-1),page+1);break;
 case"back":if(bound){view-=span;clampView();}break;case"forward":if(bound){view+=span;clampView();}break;case"zoomout":if(bound){span*=2;clampView();}break;case"zoomin":if(bound){span/=2;clampView();}break;case"fit":if(bound){span=end-start;view=start;clampView();}break;}mgraphics.redraw();return;}
  var r=Math.floor((y-l.y)/l.rh),p=filtered().slice(page*8,page*8+8)[r];if(r<0||r>7||!p||y>=l.y+8*l.rh)return;
 if(x>=12&&x<200){if(capture){try{var at=quant(position(),grid);if(at>=end)throw Error("At clip end");held={pitch:p.note,at:Math.max(start,at)};outlet(0,["designerpad",p.note,100]);}catch(e){message(e.message);}}else drag={kind:"add",pitch:p.note};return;}
 if(x<l.x||x>l.x+l.tw||!bound)return;var beat=view+(x-l.x)/l.tw*span;
 for(var i=draft.length-1;i>=0;i--){var n=draft[i];if(n.pitch===p.note&&beat>=n.start_time&&beat<=n.start_time+n.duration){selected=i;var edge=Math.abs(beat-n.start_time-n.duration)<span*8/l.tw;drag={kind:edge?"resize":"move",index:i,from:beat,n:JSON.parse(JSON.stringify(n))};mgraphics.redraw();return;}}
 try{insert(p.note,quant(beat,grid),Math.min(grid,end-quant(beat,grid)));}catch(e){message(e.message);}}
function ondrag(x,y,but){if(but)return;if(tab==="Lyrics"){lyricDrop(x,y);return;}if(held){finishpad();return;}if(!drag)return;var d=drag;drag=null;var l=layout(),beat=view+(x-l.x)/l.tw*span;if(x<l.x||x>l.x+l.tw||y<l.y||y>=l.y+8*l.rh)return;try{if(d.kind==="add"){var at=quant(beat,grid);insert(d.pitch,at,Math.min(4,end-at));}else{var n=JSON.parse(JSON.stringify(d.n)),delta=quant(beat-d.from,grid);if(d.kind==="move")n.start_time=Math.max(start,Math.min(end-n.duration,n.start_time+delta));else n.duration=Math.max(grid,Math.min(end-n.start_time,n.duration+delta));var next=draft.slice();next[d.index]=n;plan(original,next,bank.map(function(p){return p.note;}),start,end);draft=next;dirty=true;}mgraphics.redraw();}catch(e){message(e.message);}}
function notifydeleted(){if(held){outlet(0,["designerpad",held.pitch,0]);held=null;}}
function pulse(){followmoment();lyricTick();if(held){try{position();}catch(e){outlet(0,["designerpad",held.pitch,0]);held=null;capture=false;message("Capture stopped; clip no longer playing");}}}
