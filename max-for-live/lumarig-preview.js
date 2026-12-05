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
 g.set_source_rgba(0.06,0.07,0.08,1);g.rectangle(0,0,w,h);g.fill();
 g.select_font_face("Arial");g.set_font_size(11);g.set_source_rgba(.72,.74,.78,1);g.move_to(10,16);g.show_text("OFFLINE · DEMO RIG · NO DMX");
 var rows=["house","front","back row","stage left","stage right"],dy=(h-27)/5,spacing=(w-130)/8;
 for(var r=0;r<5;r++){var y=27+dy*(r+.5);g.set_source_rgba(.68,.7,.73,1);g.move_to(10,y+3);g.show_text(rows[r].toUpperCase());
 for(var i=0;i<8;i++){var c=data[r]&&data[r].lights[i]||[0,0,0];var x=105+spacing*(i+.5),radius=Math.max(2,Math.min(11,dy*.35,spacing*.35));g.set_source_rgba(.13,.14,.16,1);g.arc(x,y,radius+1,0,Math.PI*2);g.fill();g.set_source_rgba(c[0]/255,c[1]/255,c[2]/255,1);g.arc(x,y,radius,0,Math.PI*2);g.fill();}
 }
}
