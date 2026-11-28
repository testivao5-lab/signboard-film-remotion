import { SCENES } from '../src/film/direction';
import { LINES } from '../src/lib';
// Each scene starts at ls(s.a). Verify the audio line at each scene start is the
// line that motivates that scene (by index a), and check no scene starts mid-line
// of a different scene's content.
console.log('Scene timeline vs audio lines:');
SCENES.forEach((sc,i)=>{
  const start=sc.start??0, end=sc.end??0;
  const line=LINES[sc.a];
  const next=SCENES[i+1];
  console.log(`${sc.id} [${start.toFixed(2)}-${end.toFixed(2)}] line#${sc.a}: "${(line?.text??'').slice(0,42)}" -> next ${next?.id??'END'}`);
});
// check: does scene start exactly equal ls(a)?
console.log('\nBoundary alignment check:');
let ok=true;
SCENES.forEach((sc)=>{
  const ls=LINES[sc.a].start;
  const diff=Math.abs((sc.start??0)-ls);
  if(diff>0.02){ok=false;console.log(`MISALIGNED ${sc.id}: start ${sc.start} vs ls(a) ${ls} diff ${diff}`);}
});
console.log(ok?'ALL SCENE STARTS EXACTLY LOCKED TO AUDIO LINE STARTS':'MISALIGNMENTS FOUND');
