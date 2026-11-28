import { SCENES, sceneAt, peopleAt, camAt } from '../src/film/direction';
const proj=(cam:any,wx:number,wy:number)=>({x:960+(wx-cam.x)*cam.z,y:540+(wy-cam.y)*cam.z});
const shots:[string,number][]=[['shot1',17.73],['shot2',24.07],['shot3',67.5],['shot4',197.47],['shot5',287.47],['shot6',301.43],['shot7',402.67],['shot8',408.4],['shot9',437.4]];
for(const [name,t] of shots){
  const si=sceneAt(t); const sc=SCENES[si]; const cam=camAt(sc,t);
  const ps=peopleAt(sc,t).filter(p=>p.opacity>0.3);
  const info=ps.map(p=>{const head=proj(cam,p.x,p.y-210*p.s);const on=head.x>-50&&head.x<1970;return `${p.id}(${head.x.toFixed(0)},${on?'on':'OFF'})`;});
  console.log(`${name}@${t}s scene=${sc.id}: ${info.join(' ')}`);
}
