// The sky, village, seabed and reflections are painted once into each area's scenery.
function coastBackdrop(island){
  const sun=island?505:455, horizon=island?143:141;
  const sky=g.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,'#95add9');sky.addColorStop(.58,'#efd1d3');sky.addColorStop(1,'#ffe6bf');
  rect(0,0,720,360,sky);
  oval(sun,58,30,30,'#ffe1b840');oval(sun,58,22,22,'#ffebc773');oval(sun,58,17,17,'#fff2cd');
  for(const [x,y,w] of [[92,48,27],[283,29,21],[539,49,19],[651,26,29]]){
    oval(x,y+2,w,3,'#dcbac9');oval(x-6,y,w-6,4,'#f6ded5');
    oval(x+3,y-3,9,5,'#ffead9');oval(x+12,y,15,2,'#ffead9');
  }
  hill(105,15,'#c2b4cb',island?4:1);hill(119,14,'#a3a8bd',2);hill(130,9,'#839fa7',3);
  for(const start of [182,347,602]){
    for(let i=0;i<9;i++){
      const x=start+(i%5)*8+(i>4?4:0),y=horizon-3-(i<5?6:0)-i%3;
      rect(x,y-5,8,6,'#e7d6c1');rect(x+5,y-4,3,5,'#b8b6b6');
      poly([[x-1,y-5],[x+3,y-8],[x+9,y-5]],'#bd998e');rect(x+2,y-3,2,3,'#8499a4');
    }
  }
  const water=g.createLinearGradient(0,horizon,0,island?225:360);
  water.addColorStop(0,'#a5c6c9');water.addColorStop(.18,'#74b9c3');
  water.addColorStop(.58,island?'#55b4b5':'#489eae');water.addColorStop(1,island?'#a1d8c5':'#397f98');
  rect(0,horizon,720,360-horizon,water);
  let state=island?7181:9853;
  const sample=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
  for(let i=0;i<580;i++){
    const x=sample()*720,y=horizon+sample()*205;
    rect(x,y,2+Math.floor(sample()*9),1,i%3?'#d1efe034':'#396f8b29');
  }
  for(let i=0;i<170;i++){
    const depth=sample(),x=sun+(sample()-sample())*(10+depth*84);
    rect(x,horizon+depth*87,2+Math.floor(sample()*7),1,'#fff0c177');
  }
}
function coastBoat(x,y){
  for(const [dx,dy,w] of [[-12,4,25],[-7,6,12],[0,8,6],[-4,10,9]])rect(x+dx,y+dy,w,1,'#536f9266');
  rect(x,y-27,1,26,'#775f5e');
  poly([[x-1,y-25],[x-14,y-6],[x-1,y-7]],'#fff1cc');
  poly([[x-1,y-25],[x-5,y-7],[x-1,y-7]],'#e6c5ac');
  poly([[x+2,y-23],[x+12,y-7],[x+2,y-6]],'#d67c84');
  poly([[x+2,y-23],[x+7,y-9],[x+2,y-8]],'#ffaba0');
  rect(x+1,y-27,5,2,'#db796d');
  poly([[x-17,y-4],[x+16,y-4],[x+10,y+2],[x-10,y+2]],'#52586c');
  rect(x-14,y-4,28,2,'#f0c68c');rect(x-10,y-2,21,2,'#a06c60');
}
function coastWave(x,y,width,t){
  g.save();g.globalAlpha=.22+.17*Math.sin(t*1.3+x);
  for(let k=0;k<width;k+=2)rect(x+k,y+Math.round(1.4*Math.sin(k*.13+t)),2,1,'#fff5d7');
  g.restore()
}
function duneTuft(x,y){
  oval(x+2,y,6,1,'#bfa682');
  poly([[x-1,y],[x-6,y-7],[x-2,y-5],[x,y-1],[x-1,y-12],[x+2,y-5],[x+5,y-9],[x+2,y]],'#889369');
  rect(x-2,y-9,1,5,'#b3ae75');rect(x-3,y-12,2,4,'#d6b87d');
}
function beachStone(x,y,w,h){
  oval(x+1,y+1,w,2,'#b99e87');
  poly([[x-w,y],[x-w+2,y-h+2],[x,y-h],[x+w-2,y-h+1],[x+w,y-1],[x+2,y+1]],'#988e94');
  poly([[x-w+2,y-h+2],[x,y-h],[x+w-2,y-h+1],[x+1,y-2],[x-w+1,y-1]],'#d5bdad');
}
