const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const layer=document.createElement('canvas');layer.width=720;layer.height=360;
let g=layer.getContext('2d'),seed=741;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,w,h,c){for(let i=-h;i<=h;i++){let s=Math.round(w*Math.sqrt(1-i*i/(h*h)));rect(x-s,y+i,s*2,1,c)}}
function poly(points,c){g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
function dots(x,y,w,h,n,colors){for(let i=0;i<n;i++)rect(x+rnd()*w,y+rnd()*h,1+Math.floor(rnd()*3),1,colors[i%colors.length])}
function hill(y,amp,c,phase){let p=[[0,360]];for(let x=0;x<=720;x+=3)p.push([x,Math.round(y+amp*(Math.sin(x/62+phase)+.6*Math.sin(x/34)+.24*Math.cos(x/13)))]);poly([...p,[720,360]],c)}
const sky=g.createLinearGradient(0,0,0,124);
sky.addColorStop(0,'#9daee0');sky.addColorStop(.55,'#f3c5bf');sky.addColorStop(1,'#ffe7ba');
rect(0,0,720,360,sky);
oval(488,49,29,29,'#ffe6ba66');oval(488,49,19,19,'#ffefc9');
for(let i=0;i<13;i++){
  const x=rnd()*720,y=13+rnd()*49;
  oval(x,y+3,23,3,'#ddb6c0');oval(x-5,y,15,4,'#ffdfc8');
  oval(x+3,y-2,9,5,'#ffe8d2');oval(x+14,y+1,13,2,'#ffe6ce')
}
hill(73,12,'#c5b3cf',.5);hill(83,12,'#aca5c4',3);hill(96,10,'#899cb2',1);
const water=g.createLinearGradient(0,101,0,153);water.addColorStop(0,'#abbfc1');water.addColorStop(.3,'#95cdc5');water.addColorStop(1,'#55a9ac');
rect(0,101,720,59,water);
for(let i=0;i<360;i++){
  const x=rnd()*720,y=102+rnd()*53;
  rect(x,y,2+rnd()*5|0,1,i%2?'#c7dfce':'#89c2c0')
}
for(let y=102;y<145;y+=2){const spread=5+(y-100)*.8;
  for(let j=0;j<4;j++)rect(488+(rnd()-.5)*spread*2,y,2+Math.floor(rnd()*7),1,'#ffe2abbd')}
for(const x of [200,430,587]){const y=109+x%7;poly([[x,y],[x+7,y-12],[x+7,y]],'#fff3d8');rect(x-2,y+1,13,2,'#96775b')}
// The far shore uses muted values so the village reads behind the playable field.
for(const [cx,cy,n] of [[89,98,9],[314,100,14],[613,99,8]]){
  for(let i=0;i<n;i++){
    const x=cx+(i%7)*5+Math.floor(i/7)*3,y=cy-(i<7?0:4)-i%3;
    rect(x,y-4,5,5,'#d9cfbf');rect(x+3,y-3,2,4,'#b7afad');
    poly([[x-1,y-4],[x+2,y-7],[x+6,y-4]],'#ad8f89');rect(x+1,y-2,1,2,'#92959a')
  }
}
hill(140,8,'#77a695',2);hill(153,9,'#94b68e',3);hill(164,7,'#b4ca8b',1);
dots(0,175,720,185,3800,['#abc383','#c7d999','#c2d49a','#a4bc82']);
for(let i=0;i<810;i++){const x=rnd()*720,y=172+rnd()*188;rect(x,y,4,1,'#9db979');rect(x+1,y-1,1,2,'#92af77');rect(x+3,y-2,1,2,'#c6d99b')}
function path(points){poly(points,'#e9bb87')}
path([[0,252],[163,219],[219,219],[284,237],[466,232],[544,209],[720,192],[720,212],[550,229],[466,249],[277,255],[218,239],[172,237],[0,278]]);path([[187,232],[209,231],[253,360],[212,360]]);
const pathPixels=g.getImageData(0,192,720,168).data;
for(let i=0;i<2700;i++){
  const x=rnd()*720|0,y=rnd()*168|0;
  if(pathPixels[(y*720+x)*4]===233){rect(x,y+192,3,1,i%2?'#e3b482':'#d3a780');if(i%7===0)rect(x,y+191,2,1,'#f3d1a2')}
}
function cypress(x,y,s){rect(x-1,y-5,3,8,'#685c41');for(let i=0;i<s;i++){let w=Math.max(1,Math.sin(Math.PI*i/s)*s*.14);rect(x-w,y-s+i,w*2+1,1,'#476b50');rect(x-w,y-s+i,w,1,'#688657')}}
for(let i=0;i<65;i++)cypress(rnd()*720,140+rnd()*17,8+rnd()*20);
function fence(x,y,n){for(let k=0;k<n;k++){let a=x+16*k;rect(a,y-7,16,3,'#9c7048');rect(a,y-2,16,2,'#836344');rect(a,y-10,4,13,'#745739');rect(a,y-11,3,12,'#c69b62')}}
fence(239,178,17);fence(12,318,9);fence(530,328,11);
function olive(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  oval(-8,3,24,5,'#52635635');oval(-2,1,10,3,'#56645066');
  poly([[-7,1],[-3,-12],[-6,-20],[-15,-28],[-12,-30],[-2,-23],[1,-16],[9,-29],[13,-29],[7,-17],[3,-10],[4,1]],'#736653');
  poly([[-3,0],[-1,-11],[-3,-19],[0,-16],[2,-10],[1,0]],'#a59772');
  const clusters=[[-15,-25,12],[-2,-25,14],[13,-28,13],[-20,-34,11],[-8,-38,14],[7,-38,14],[19,-36,9],[-1,-45,11]];
  for(const [dx,dy,r] of clusters){
    oval(dx,dy,r,8,'#467463');oval(dx+1,dy-2,r-1,7,'#66937a');
    oval(dx+3,dy-4,r-4,4,'#8eae88');
    for(let j=0;j<10;j++){const lx=dx-r+4+rnd()*(r*2-8),ly=dy-4+rnd()*7;
      rect(lx,ly,3,1,j%3?'#aac297':'#537d69');rect(lx+2,ly-1,2,1,'#97b895')}
    if(dx%2)rect(dx-2,dy+4,2,2,'#58536b')
  }g.restore()
}
function house(x,y){g.save();g.translate(x,y);oval(5,1,53,9,'#8c9761');rect(-42,-52,87,53,'#b5a485');rect(-41,-51,76,51,'#f1dcb1');dots(-40,-47,74,43,140,['#e4cda5','#f6e8c8']);for(let i=0;i<9;i++)rect(-40+i*9,-2,8,2,'#b8a286');rect(-13,-31,16,31,'#416f73');rect(-11,-28,12,27,'#588a89');rect(-3,-14,2,2,'#f8d58f');for(let a of [-32,14]){rect(a-3,-39,20,20,'#f7e8bb');rect(a,-37,14,15,'#314e55');rect(a+6,-37,2,15,'#9bbaa1');rect(a-4,-37,4,15,'#588687');rect(a+14,-37,4,15,'#588687');rect(a-4,-21,23,3,'#ae805d')}
rect(14,-81,8,21,'#dcc59d');rect(12,-82,12,4,'#9f654b');poly([[-49,-52],[-30,-73],[32,-73],[51,-53],[50,-48],[-48,-48]],'#9b5646');for(let i=0;i<5;i++){let x0=-32-i*4,w=66+i*8;rect(x0,-72+i*4,w,4,['#f38770','#df7164'][i%2]);for(let j=0;j<w-3;j+=6)rect(x0+j,-72+i*4,2,3,'#e6a06d')}
for(let i=0;i<115;i++){let a=rnd()*23;let b=rnd()*15;rect(23+a*.7-b*.4,-47+b+a*.75,3,3,['#677951','#a44d70','#ff74a4','#ff9fb9'][i%4])}rect(-17,0,24,3,'#d9c6a2');g.restore()}
poly([[100,216],[188,216],[171,228],[83,226]],'#63576430');
house(148,217);
rect(107,169,83,3,'#936a5c80');
for(let r=0;r<4;r++)for(let c=0;c<11+r;c++){
  const x=119-r*3+c*5,y=146+r*5;
  rect(x,y,3,1,'#ffbe90');rect(x-1,y+1,1,2,'#bc695d')
}
rect(135,186,18,2,'#ad8268');rect(134,215,20,2,'#c8ad91');rect(132,218,24,2,'#eed6b7');

// Glazed shutters, sunlit limestone corners and a curved tile rim.
for(let row=0;row<6;row++){
  rect(107,174+row*7,4+row%2*3,3,'#e5c7a9');rect(181,174+row*7,3,2,'#bc9c88')
}
for(const x of [116,162]){
  for(let j=0;j<4;j++){rect(x-4,182+j*3,3,1,'#81b3ad');rect(x+14,182+j*3,3,1,'#81b3ad')}
  poly([[x+1,181],[x+6,181],[x+1,189]],'#89b6b966')
}
rect(136,188,1,27,'#8fb5a6');rect(137,190,11,1,'#709fa0');rect(137,205,11,1,'#709fa0');
for(let x=100;x<197;x+=6){oval(x,167,3,2,'#bc6c64');rect(x-2,166,3,1,'#ffc292')}

function stall(x,y){g.save();g.translate(x,y);oval(2,2,35,5,'#8d9a60');rect(-26,-35,4,37,'#805d3f');rect(24,-35,4,37,'#805d3f');rect(-28,-14,59,13,'#a27650');for(let j=0;j<7;j++)rect(-27+j*8,-12,6,10,'#bd8e5d');for(let j=0;j<10;j++){let c=j%2?'#f3dcab':'#e16a77';poly([[-30+j*6,-41],[-24+j*6,-41],[-21+j*6,-29],[-27+j*6,-29]],c);rect(-27+j*6,-29,6,4,c)}for(let i=0;i<38;i++)oval(-24+rnd()*48,-15-rnd()*3,2,2,i%3?'#c85a42':'#e2ac46');g.restore()}
stall(563,212);for(let [x,y,s] of [[33,196,1],[77,163,.7],[228,164,.72],[627,182,.85],[681,211,1.25],[65,290,1.15],[643,297,1.28],[7,356,1.35],[707,359,1.5]])olive(x,y,s);
for(let i=0;i<140;i++){let x=rnd()*720,y=250+rnd()*110;if(x>170&&x<530)continue;rect(x,y,1,3,'#658455');rect(x-1,y-1,3,2,['#fff0b1','#d38a81','#ecd685'][i%3])}
// Garden details are painted once onto the terrain layer.
function blossomTree(x,y){
  oval(x+5,y,26,5,'#8dbe70');poly([[x-4,y],[x-3,y-18],[x-15,y-30],[x-12,y-32],[x,y-21],[x+13,y-36],[x+16,y-34],[x+4,y-15],[x+3,y]],'#946953');
  const clusters=[[-18,-29,11],[-5,-25,11],[9,-27,12],[19,-35,9],[-20,-39,9],[-9,-38,12],[4,-36,11],[12,-44,10],[-5,-47,11],[3,-51,8]];
  for(const [dx,dy,r] of clusters){
    oval(x+dx,y+dy,r,r-3,'#c87994');oval(x+dx+1,y+dy-2,r-1,r-4,'#ec9db2');
    for(let k=0;k<8;k++){
      const theta=rnd()*6.28,rad=Math.sqrt(rnd())*(r-3);
      const xx=x+dx+Math.cos(theta)*rad,yy=y+dy+Math.sin(theta)*rad*.7;
      rect(xx,yy,3,2,k%3?'#ffc9ca':'#d88ca4');rect(xx+1,yy-1,2,1,'#ffdbd0')
    }
  }
}
function flowers(x,y,c){rect(x,y-3,1,5,'#597f54');rect(x-2,y,2,1,'#689c58');rect(x-2,y-4,5,2,c);rect(x-1,y-5,3,4,c);rect(x,y-4,1,1,'#ffdd69')}
for(const [x,y] of [[25,242],[225,201],[507,206],[680,261]])blossomTree(x,y);
for(const [bx,by] of [[94,227],[189,216],[56,304],[482,187],[609,237],[491,317],[253,187],[18,338]])for(let i=0;i<27;i++){const x=bx+rnd()*22,y=by+rnd()*9;flowers(x,y,['#ff859e','#fff1be','#b291dc','#ffb654'][i%4])}
function bunting(x,y,n){for(let i=0;i<n;i++){let xx=x+i*7,yy=y+Math.round(4*Math.sin(Math.PI*i/n));rect(xx,yy,7,1,'#936f5c');poly([[xx+1,yy+1],[xx+6,yy+1],[xx+3,yy+7]],['#fb8285','#ffce65','#6fcac1','#b09bdb'][i%4])}rect(x-2,y-2,2,20,'#a58060');rect(x+n*7,y-2,2,20,'#a58060')}
bunting(245,158,14);bunting(502,161,10);
function coopArt(x,y){
  oval(x+2,y+1,26,4,'#8db566');rect(x-18,y-25,37,25,'#deb07a');rect(x-16,y-24,31,23,'#ffe3a1');
  for(let i=0;i<4;i++)rect(x-15,y-19+i*5,29,1,'#edc68a');
  rect(x-5,y-13,11,13,'#865c50');oval(x,y-13,5,4,'#865c50');
  poly([[x-23,y-25],[x-14,y-36],[x+12,y-36],[x+22,y-25]],'#d96a70');rect(x-22,y-26,44,3,'#b85661');rect(x-13,y-35,26,2,'#ffa796');
  rect(x+8,y-19,6,6,'#6faca7');rect(x-6,y,14,3,'#c08960')
}
coopArt(565,273);
for(let i=0;i<10;i++){let x=300+i*6,y=99;rect(x,y-3-i%3,5,5,'#fff0da');poly([[x-1,y-3-i%3],[x+2,y-6-i%3],[x+5,y-3-i%3]],'#db8b85')}
// Window boxes, a striped sunshade and a stone border tie the garden to the cottage.
for(const wx of [123,168]){
  rect(wx-6,198,15,4,'#be7567');rect(wx-7,197,17,2,'#eea087');
  for(let k=0;k<7;k++)flowers(wx-5+k*2,197-(k%3),['#ffa3b1','#fcce75','#fff5cf'][k%3])
}
for(let i=0;i<5;i++){const xx=120+i*6;oval(xx,290+(i%2),3,2,'#af9e96');oval(xx,289+(i%2),3,1,'#e3cdb3')}
for(const [cx,cy] of [[50,315],[198,286],[503,249],[615,302]]){
  for(let k=0;k<9;k++){const fx=cx+(k*7)%18,fy=cy+(k*11)%8;
    rect(fx,fy-3,1,5,'#719d62');for(const [dx,dy] of [[-2,0],[2,0],[0,-2],[0,2]])oval(fx+dx,fy-5+dy,2,2,k%2?'#fff3c3':'#ffc0c3');rect(fx-1,fy-6,3,3,'#edaa62')}
}
g=ctx;
const palette={o:'#493b36',h:'#95613e',b:'#d69e52',a:'#ffe09a',s:'#efb988',l:'#ffce9a',k:'#64443c',r:'#c56f52',w:'#f2deb1',t:'#387e86',u:'#59989a',d:'#375561',p:'#a27954'};
function sprite(rows,x,y,scale,colors){rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(colors[ch])rect(x+i*scale,y+j*scale,scale,scale,colors[ch])}))}
function farmer(x,y,t,moving,dir,outfit=farm.outfit){
  const fabric=fabrics[outfit.color];
  const step=moving?Math.sin(t*12):0, sway=Math.round(step), back=dir==='up';
  g.save();g.translate(Math.round(x),Math.round(y));
  if(dir==='left')g.scale(-1,1);
  oval(-3,2,11,2,'#5b506335');oval(0,1,6,2,'#58495d63');
  for(const side of [-1,1]){
    const leg=side*4, lift=Math.round(step*side*2);
    rect(leg-1,-9+lift,3,7,'#edb99c');
    rect(leg-2,-4+lift,4,2,'#653f62');rect(leg-2,-2+lift,1,3,'#54364d');
    rect(leg,-2+lift,4,2,'#995578');rect(leg+2,-1+lift,3,2,'#784360')
  }
  g.translate(0,Math.abs(step)>.72?-1:0);
  oval(0,-25,10,10,'#c18947');oval(sway-1,-17,10,12,'#d89c54');
  oval(-3+sway,-19,6,11,'#f4c869');
  for(const side of [-1,1]){oval(side*7,-16,3,3,fabric.fold);oval(side*8,-12+Math.round(side*step),2,3,'#f5c8a6')}
  oval(0,-15,6,5,fabric.body);
  poly([[-5,-14],[5,-14],[10+sway,-6],[6,-5],[-2,-4],[-10+sway,-6]],fabric.shade);
  poly([[-3,-13],[2,-13],[6+sway,-6],[-4+sway,-6]],fabric.fold);
  // Layered skirt, embroidered hem and a violet sash.
  poly([[-4,-13],[-1,-13],[-3+sway,-6],[-7+sway,-6]],fabric.light);
  poly([[2,-12],[4,-12],[8+sway,-6],[5+sway,-6]],fabric.body);
  hemArt(sway,outfit.hem);
  rect(-5,-15,10,2,fabric.shade);rect(-5,-14,10,1,fabric.light);rect(2,-12,2,4,'#e1bee7');
  poly([[4,-14],[7,-14],[8+sway,-10],[5+sway,-11]],'#e8bdde');
  for(const side of [-1,1]){rect(side*6,-16,2,1,'#f0d3ed');rect(side*6,-6,1,1,'#fff1c9')}
  rect(-2,-14,3,2,'#ffdb98');
  if(back){oval(sway,-22,9,13,'#efbe66');oval(sway-3,-23,4,11,'#ffe4a1');rect(4+sway,-25,1,13,'#d69b50')}
  else{
    oval(1,-24,8,7,'#ffceab');oval(-7+sway,-22,3,11,'#efbc61');oval(8+sway,-21,2,9,'#e8b15b');
    oval(-1,-31,8,4,'#fad47b');poly([[-8,-31],[3,-32],[0,-28],[-5,-25],[-8,-24]],'#ffe29a');
    for(const side of [-1,1]){const ex=side*3+(dir==='down'?0:2);rect(ex,-27,3,1,'#b47f56');rect(ex,-25,3,1,'#54384e');
      if(t%4.8<=4.61){rect(ex,-24,3,2,'#fff1dd');rect(ex+1,-24,2,2,'#547177');rect(ex+1,-24,1,1,'#fff9eb')}
      rect(ex+side,-21,2,1,'#f19c99')}
    rect(1,-22,1,1,'#e9a38f');rect(0,-20,3,1,'#b46c77');rect(1,-19,1,1,'#ffd5ba');rect(-5,-29,3,1,'#fff1b2');rect(-8+sway,-20,1,5,'#ffdc89')
  }
  oval(7,-30,2,2,'#ab7dc0');oval(10,-31,2,2,'#d2a6dc');rect(8,-31,2,2,'#fff0b7');rect(10,-29,1,4,'#c593cb');g.restore()
}
function chicken(x,y,t,facing,cream){
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(facing,1);
  oval(1,1,8,2,'#8db268');let hop=Math.round(Math.abs(Math.sin(t*3)));
  rect(-2,-1,1,2,'#bb7950');rect(3,-1+hop,1,2,'#bb7950');
  g.translate(0,-hop);oval(0,-4,7,5,cream?'#eab56b':'#e4c6ac');
  oval(-1,-6,6,4,cream?'#ffe0a0':'#fff3df');oval(4,-10,4,4,cream?'#ffeab6':'#fff9e8');
  rect(2,-15,2,3,'#e45e69');rect(5,-15,2,3,'#f4777b');rect(7,-10,3,2,'#edaa47');
  rect(5,-11,1,2,'#523f41');rect(4,-8,2,1,'#ff9b99');rect(-8,-9,3,5,'#fff0ce');
  oval(-2,-5,3,2,cream?'#efc27e':'#efdac3');g.restore()
}
function gardenLife(t){
  for(let i=0;i<2;i++){let id=i?'gold':'white';if(id===farm.companion)continue;let a=t*.45+i*2.7,p=animalPosition(id,t),happy=selectedAnimal===id&&t*1000<playUntil;chicken(p.x,p.y-(happy?Math.abs(Math.sin(t*8))*4:0),t+i,Math.cos(a)>0?1:-1,i===1);if(happy){rect(p.x-2,p.y-21,2,2,'#de7295');rect(p.x+1,p.y-21,2,2,'#de7295');rect(p.x-1,p.y-19,3,2,'#f288a1')}}
  for(let i=0;i<9;i++){let x=65+(i*71)%590+Math.sin(t*.7+i)*8,y=188+(i*37)%115+Math.sin(t*1.5+i)*3;
    const w=Math.sin(t*9+i)>0?3:1;rect(x-w,y-2,w,3,i%2?'#ff95b0':'#ffd668');rect(x+1,y-3,w,3,i%2?'#d480c1':'#ffa963');rect(x,y,1,2,'#836d63')}
}
function drawBoard(){
  rect(466,211,3,16,'#895d4b');rect(487,211,3,16,'#895d4b');
  rect(462,198,32,19,'#885b4e');rect(464,200,28,14,'#d99e69');
  poly([[460,199],[464,193],[490,193],[496,199]],'#bd6570');
  for(let i=0;i<2;i++){rect(467+i*12,202-i,8,9,'#fff2c8');rect(468+i*12,204-i,5,1,'#c39574');rect(470+i*12,201-i,2,2,'#cc6576')}
}
function drawMill(t){
  const x=365,y=137;poly([[x-7,y],[x-4,y-18],[x+3,y-18],[x+7,y]],'#fff0d5');poly([[x-6,y-18],[x,y-25],[x+6,y-18]],'#bb6570');rect(x-1,y-5,3,5,'#818794');
  g.save();g.translate(x,y-16);g.rotate(t*(weather(farm.day).type==='wind'?1.5:.45));for(let i=0;i<4;i++){rect(0,-12,1,12,'#a7816d');rect(1,-12,3,8,'#fff3d3');g.rotate(Math.PI/2)}g.restore()
}
function drawCat(t,p=animalPosition('cat',t),facing=Math.cos(t*.32)){
  const x=p.x,y=p.y;
  if(t>0&&t*1000<playUntil&&selectedAnimal==='cat'&&yarnPlay){const bx=x+12+Math.sin(t*8)*4;oval(bx,y-2,3,3,'#b58bd3');rect(bx-2,y-3,3,1,'#ecd0df');rect(bx+3,y,5,1,'#ab83bc')}
  g.save();g.translate(x,y);if(facing<0)g.scale(-1,1);
  oval(0,1,8,2,'#ac986a');rect(-8,-8,2,6,'#c77846');rect(-10,-10,3,3,'#ed9954');
  oval(-1,-3,6,4,'#e69a56');rect(-5,0,2,2,'#9d6547');rect(2,0,2,2,'#9d6547');
  rect(0,-12,2,4,'#d8854c');rect(6,-13,2,4,'#d8854c');oval(4,-8,6,5,'#ffbd7c');rect(1,-12,1,2,'#d58359');rect(4,-13,1,2,'#d58359');oval(4,-5,3,2,'#ffe2b1');rect(0,-6,2,1,'#ee9690');rect(8,-6,2,1,'#ee9690');
  rect(1,-9,2,t%5>4.7?1:2,'#56424a');rect(6,-9,2,t%5>4.7?1:2,'#56424a');rect(4,-5,2,1,'#cb7980');if(t*1000<catHappyUntil){rect(1,-18,2,2,'#df6388');rect(4,-18,2,2,'#df6388');rect(2,-16,3,2,'#ef7196');rect(3,-14,1,1,'#ef7196')}g.restore()
}
function drawWeather(t,type){
  if(type==='rain'){
    rect(0,0,720,360,'rgba(93,107,163,.19)');
    for(let i=0;i<110;i++){const x=(i*103+740-(t*24)%740)%740-8,y=(i*73+t*112)%366-5;rect(x,y,1,3,'#c1e0ed');rect(x-1,y+3,1,2,'#c1e0ed')}
  }else if(type==='wind'){
    for(let i=0;i<17;i++){const x=(i*89+t*33)%730-5,y=171+(i*47)%165+Math.sin(t*2+i)*6;rect(x,y,3,2,'#ffa8ba');rect(x+2,y-1,2,1,'#ffe2d8')}
  }
}
function honeyBee(x,y,t){
  const wing=Math.sin(t*22)>0?1:0;
  oval(x-1,y-3-wing,2,2,'#e4f8fa');oval(x+2,y-3,2,2,'#c9e9f5');
  oval(x,y,4,3,'#ad7755');oval(x,y-1,4,2,'#ffd36a');rect(x-2,y-2,1,4,'#9c6b50');rect(x+2,y-1,1,1,'#55424c')
}
function apiary(t){
  const x=101,y=274;
  oval(x+3,y,18,4,'#98b774');rect(x-11,y-4,3,5,'#947353');rect(x+9,y-4,3,5,'#947353');
  for(let i=0;i<4;i++){const w=14-i*2;oval(x,y-7-i*5,w,5,'#c9914e');oval(x,y-9-i*5,w,4,i%2?'#ffdc83':'#ffcb6e')}
  oval(x,y-9,4,3,'#7d594a');rect(x-6,y-6,13,2,'#eab164');
  for(let i=0;i<8;i++){const xx=122+i%4*7, yy=278+Math.floor(i/4)*7;oval(xx,yy,4,1,'#90ad67');
    if(farm.lavender<0)continue;
    for(let j=-1;j<=1;j++){const tip=xx+j*2, height=3+farm.lavender*2;rect(tip,yy-height,1,height,'#588d6d');
      if(farm.lavender>=2){oval(tip,yy-height,1,2,'#a787cd');if(farm.lavender===3){rect(tip-1,yy-height-2,2,2,'#d3ade9');rect(tip+1,yy-height+1,1,2,'#b38bce')}}}
  }
  if(!rainy())for(let i=0;i<3;i++){const a=t*.9+i*2;honeyBee(115+Math.cos(a)*17,252+i*4+Math.sin(2*a)*4,t+i)}
  if(farm.comb>0){oval(106,242,5,6,'#fff8df');oval(106,242,2,3,'#f3b650')}
}

function paintHouseInterior(){
  g.save();g.scale(2,2);
  rect(0,0,360,180,'#fae6ca');
  for(let x=0;x<360;x+=12){rect(x,0,3,74,'#f4d7b9');for(let y=8;y<64;y+=16)rect(x+6,y,2,2,'#ecc4ad')}
  rect(0,68,360,7,'#b18368');rect(0,75,360,105,'#d7a77d');
  for(let row=0;row<11;row++){const y=75+row*10;rect(0,y,360,1,'#c08c69');for(let x=row%2*24;x<360;x+=50){rect(x,y,1,10,'#c08c69');rect(x+7,y+6,14,1,'#dfb38b')}}
  // Slanted window light falls between the floorboards and the furniture.
  for(const x of [40,70])for(const y of [85,111])
    poly([[x+(y-85)*.6,y],[x+26+(y-85)*.6,y],[x+41+(y-85)*.6,y+22],[x+15+(y-85)*.6,y+22]],'#ffdfaa72');
  for(let row=0;row<10;row++)for(let col=0;col<7;col++){
    const x=col*52+(row%2)*19, y=81+row*10;
    rect(x,y,8+(col*row)%13,1,'#bb87664d');rect(x+3,y+1,5,1,'#ffe5b544')
  }
  rect(0,0,360,8,'#855d50');rect(0,6,360,2,'#b78264');rect(0,8,360,2,'#cfac91');
  for(let x=0;x<360;x+=54){rect(x,1,20,1,'#ac8066');rect(x+5,3,28,1,'#946951')}
  // Blue shutters and a little view across the bay.
  rect(40,15,68,44,'#ad785c');rect(43,18,62,37,'#a4dce0');oval(89,27,5,5,'#ffebaa');
  poly([[43,41],[60,32],[73,39],[92,30],[105,36],[105,48],[43,48]],'#91ac9c');rect(43,45,62,10,'#74c4c2');
  rect(73,18,3,38,'#fff3ce');rect(43,37,62,2,'#fff3ce');rect(36,57,76,4,'#b78062');
  for(const x of [27,109]){rect(x,18,10,37,'#6ea7a0');for(let i=0;i<6;i++)rect(x+1,21+i*5,8,2,'#50928c')}
  rect(142,32,60,4,'#986c53');for(let i=0;i<7;i++){const h=8+(i*3)%9;rect(146+i*7,32-h,5,h,['#c3869f','#7caca1','#dcb06d'][i%3])}
  rect(20,76,58,5,'#ad7558');rect(23,80,4,16,'#98684e');rect(71,80,4,16,'#98684e');
  rect(35,69,9,8,'#cf896d');for(let i=0;i<5;i++)flowers(36+i*2,69-i%3,['#ef94ab','#ffd59b'][i%2]);
  oval(58,74,7,2,'#fff3d1');oval(58,72,4,3,'#a9c9ba');
  rect(250,57,73,42,'#a87762');rect(253,60,67,34,'#fff0d4');rect(257,63,21,10,'#ffe6c7');
  rect(251,75,71,22,'#bd8fb9');for(let i=0;i<7;i++){rect(252+i*10,76,5,20,'#d7afce');rect(254+i*10,82,2,2,'#ffdeb9')}
  rect(250,97,73,4,'#a77660');rect(251,99,3,5,'#925f52');rect(318,99,3,5,'#925f52');
  rect(100,110,140,42,'#ba7b78');rect(103,113,134,36,'#e8b99b');rect(107,116,126,30,'#79a7a3');
  for(let i=0;i<7;i++){let x=115+i*18;poly([[x,131],[x+6,124],[x+12,131],[x+6,138]],'#f6d7a2');rect(x+5,129,3,4,'#cb9291')}
  for(let x=100;x<240;x+=4){rect(x,108,1,3,'#ecd1a7');rect(x,152,1,3,'#ecd1a7')}
  // Gathered linen curtains, lace hems and a painted sill.
  rect(34,12,81,2,'#8d6854');
  for(const side of [-1,1]){
    g.save();g.translate(side===1?39:109,14);g.scale(side,1);
    poly([[0,0],[18,0],[15,11],[9,23],[12,39],[2,42]],'#fff3dccc');
    poly([[3,0],[7,0],[6,19],[8,23],[6,39],[3,39]],'#f1d5bca8');
    rect(3,22,8,2,'#cb9299');rect(7,24,2,5,'#cb9299');
    for(let i=0;i<5;i++)rect(2+i*2,40-i%2,1,2,'#fff7df');g.restore()
  }
  // The hearth is faced with hand-painted blue floral tiles.
  oval(169,98,34,4,'#a7826b');rect(145,53,44,42,'#dfc7ac');
  poly([[143,54],[151,44],[157,36],[176,36],[183,45],[191,54]],'#f2dec1');
  rect(139,53,55,4,'#ac7a61');rect(140,52,54,2,'#e9ba91');
  for(let x=145;x<189;x+=7)for(let y=58;y<91;y+=7){
    rect(x,y,6,6,'#fff0cd');rect(x+2,y+1,2,4,'#73a6ac');rect(x+1,y+2,4,2,'#87babe');rect(x+2,y+2,2,2,'#456e88')
  }
  oval(167,78,13,12,'#b8977d');rect(154,77,26,16,'#b8977d');
  oval(167,79,11,10,'#5a4850');rect(156,78,22,14,'#5a4850');
  rect(155,90,24,3,'#825e54');rect(141,94,52,3,'#cda588');rect(140,97,55,2,'#eac8a8');
  // Framed coastal miniature and a hanging nazar bead.
  rect(212,19,25,25,'#af8364');rect(214,21,21,21,'#f9e6be');rect(216,23,17,16,'#a8d5d2');
  poly([[216,34],[222,29],[227,33],[233,29],[233,39],[216,39]],'#719d96');rect(216,36,17,3,'#67b6bb');
  rect(122,19,1,8,'#9e825e');oval(122,30,4,5,'#526b9c');oval(122,30,3,3,'#deede2');oval(122,30,1,2,'#457b99');
  // Bedside reading light, headboard and embroidered quilt.
  rect(246,58,80,4,'#bf8e72');for(const x of [250,322]){rect(x,53,3,45,'#ae7e63');oval(x+1,53,3,3,'#deac83')}
  for(let i=0;i<5;i++){const x=255+i*13;
    poly([[x,85],[x+4,80],[x+9,85],[x+4,90]],'#ead3c9');
    poly([[x+2,85],[x+4,82],[x+7,85],[x+4,88]],'#a37399');rect(x+4,84,1,2,'#f7dd93')}
  rect(255,93,65,2,'#f2d6d6');rect(232,84,16,4,'#a27a63');rect(233,88,3,12,'#aa8068');rect(244,88,3,12,'#aa8068');
  oval(240,83,4,1,'#b88d62');rect(239,74,2,9,'#aa825e');poly([[236,67],[243,67],[247,76],[232,76]],'#f6ca91');rect(233,76,13,1,'#dca16f');
  // Fig plant in a white-and-cobalt ceramic pot.
  oval(341,99,10,2,'#ac8c74');poly([[333,84],[349,84],[346,98],[336,98]],'#f1ddbb');
  rect(332,83,18,3,'#648b9f');rect(335,90,12,2,'#739fa7');rect(340,65,2,19,'#858361');
  for(const [dx,dy] of [[-5,11],[5,7],[-4,3],[3,-2],[-1,-7]]){
    oval(341+dx,68+dy,5,3,'#6c9275');rect(339+dx,67+dy,4,1,'#a5bf8c')
  }
  // Narrow woven borders and individual knots around the kilim.
  for(let i=0;i<32;i++){const x=106+i*4;for(const y of [114,146]){rect(x,y,2,2,i%2?'#a75f62':'#f6ddae')}}
  for(const y of [119,141])for(let x=110;x<231;x+=6){rect(x,y,3,1,'#c6d5b0');rect(x+1,y+1,1,1,'#f7d39e')}
  g.restore()
}

let interiorBackdrop;
function drawHouseInterior(t){
  const painted=roomPainting.complete&&roomPainting.naturalWidth>0;
  if(!painted&&!interiorBackdrop){
    interiorBackdrop=document.createElement('canvas');interiorBackdrop.width=720;interiorBackdrop.height=360;
    g=interiorBackdrop.getContext('2d');paintHouseInterior();g=ctx
  }
  if(painted){
    g.imageSmoothingEnabled=true;g.drawImage(roomPainting,0,0,720,360);g.imageSmoothingEnabled=false
  }else{g.drawImage(interiorBackdrop,0,0);paintWardrobe()}
  drawHomeRug();
  g.save();g.scale(2,2);
  const glow=g.createRadialGradient(167,86,1,167,86,25);
  glow.addColorStop(0,'rgba(255,185,94,.31)');glow.addColorStop(1,'rgba(255,185,94,0)');rect(141,61,52,49,glow);
  for(let i=0;i<3;i++){const x=159+i*5,h=5+Math.round(2*Math.sin(t*4+i*2));
    poly([[x,89],[x+1,85],[x+4,89-h],[x+6,86],[x+5,89]],'#f19962');
    rect(x+2,86,2,3,'#ffdb8c')}
  for(let i=0;i<7;i++){const x=44+i*9+Math.sin(t*.5+i)*2,y=60+(i*11+t*2)%46;rect(x,y,1,1,'#fff3c8aa')}
  g.restore()
}
