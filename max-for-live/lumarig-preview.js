autowatch=0;
inlets=1;
outlets=0;
mgraphics.init();
mgraphics.relative_coords=0;
mgraphics.autofill=0;
var data=[];
function frame(s){try{var next=JSON.parse(s);if(Array.isArray(next))data=next;mgraphics.redraw();}catch(e){}}
function paint(){
 var g=mgraphics,w=box.rect[2]-box.rect[0],h=box.rect[3]-box.rect[1];
 g.set_source_rgba(.06,.07,.08,1);g.rectangle(0,0,w,h);g.fill();
 g.select_font_face("Arial");g.set_font_size(11);g.set_source_rgba(.72,.74,.78,1);g.move_to(10,16);g.show_text(data.length&&data[0].patched?"OFFLINE | PATCHED RIG | NO DMX":"OFFLINE | DEMO RIG | NO DMX");
 var dy=(h-27)/Math.max(1,data.length);
 for(var r=0;r<data.length;r++){var row=data[r],y=27+dy*(r+.5),spacing=(w-160)/Math.max(1,row.lights.length);g.set_source_rgba(.68,.7,.73,1);g.move_to(10,y+3);g.show_text(row.name.toUpperCase().slice(0,20));
 for(var i=0;i<row.lights.length;i++){var c=row.lights[i],x=150+spacing*(i+.5),radius=Math.max(.5,Math.min(11,dy*.32,spacing*.38));g.set_source_rgba(.13,.14,.16,1);g.arc(x,y,radius+1,0,Math.PI*2);g.fill();g.set_source_rgba(c[0]/255,c[1]/255,c[2]/255,1);g.arc(x,y,radius,0,Math.PI*2);g.fill();}
 }
}
