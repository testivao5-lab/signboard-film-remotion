import { SCENES, camAt } from '../src/film/direction';
import { EASEL_POS, BOARD_SHOP_POS } from '../src/art/Lane';
import { WS_EASEL } from '../src/art/Interiors';
const proj=(cam:any,wx:number,wy:number)=>({x:960+(wx-cam.x)*cam.z,y:540+(wy-cam.y)*cam.z});
// report board on-screen size (width px) at sampled frames after the fix
SCENES.forEach((sc)=>{
  const start=sc.start??0,end=sc.end??0;
  for(let f=Math.floor(start*30);f<=Math.floor(end*30);f+=Math.max(1,Math.floor((end-start)*30/8))){
    const t=f/30; const cam=camAt(sc,t); const st=sc.state(t);
    let w=0,kind='';
    if(st.board&&st.board.mount!=='none'){const s2=st.board.mount==='easel'?EASEL_POS.s:BOARD_SHOP_POS.s;w=920*s2*cam.z;kind=st.board.mount;}
    else if(st.wsBoard){w=920*WS_EASEL.s*cam.z;kind='ws';}
    if(w>0){
      const c=proj(cam,st.board?(st.board.mount==='easel'?EASEL_POS.x:BOARD_SHOP_POS.x):WS_EASEL.x, st.board?(st.board.mount==='easel'?EASEL_POS.y+12:BOARD_SHOP_POS.y):WS_EASEL.y);
      if(w<400) console.log(`SMALL board ${sc.id}@${t.toFixed(1)} ${kind} w=${w.toFixed(0)}px center(${c.x.toFixed(0)})`);
    }
  }
});
console.log('board-size check done');
