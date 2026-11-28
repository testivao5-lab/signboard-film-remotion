import { SCENES, camAt } from '../src/film/direction';
import { EASEL_POS, BOARD_SHOP_POS } from '../src/art/Lane';
import { WS_EASEL } from '../src/art/Interiors';
// Board title fontSize ~236 (B1). On screen, title height ~ fontSize*scale*cam.z px.
// Legibility: title should be >= ~28px tall on a 1080 frame for readability.
const proj=(cam:any,wx:number,wy:number)=>({x:960+(wx-cam.x)*cam.z,y:540+(wy-cam.y)*cam.z});
const issues:string[]=[];
SCENES.forEach((sc)=>{
  const start=sc.start??0,end=sc.end??0;
  for(let f=Math.floor(start*30);f<=Math.floor(end*30);f+=15){
    const t=f/30; const cam=camAt(sc,t);
    const st=sc.state(t);
    let titlePx=0, geom:any=null;
    if(st.board&&st.board.mount!=='none'){
      const s2=st.board.mount==='easel'?EASEL_POS.s:BOARD_SHOP_POS.s;
      geom={s:s2, cx:st.board.mount==='easel'?EASEL_POS.x:BOARD_SHOP_POS.x, cy:st.board.mount==='easel'?EASEL_POS.y+12:BOARD_SHOP_POS.y};
    } else if(st.wsBoard){ geom={s:WS_EASEL.s,cx:WS_EASEL.x,cy:WS_EASEL.y}; }
    if(geom){
      titlePx=236*geom.s*cam.z; // title glyph cap height approx
      if(titlePx<24){
        issues.push(`[${sc.id}@${t.toFixed(1)}s] title ${titlePx.toFixed(0)}px (small) cam z${cam.z.toFixed(2)}`);
      }
    }
  }
});
console.log(issues.length?issues.slice(0,30).join('\n'):'ALL BOARD TITLES LEGIBILITY OK (>=24px)');
console.log('total small-title frames:',issues.length);
