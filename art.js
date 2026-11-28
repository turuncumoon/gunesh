const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const layer=document.createElement('canvas');layer.width=720;layer.height=360;
let g=layer.getContext('2d'),seed=741;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,w,h,c){for(let i=-h;i<=h;i++){let s=Math.round(w*Math.sqrt(1-i*i/(h*h)));rect(x-s,y+i,s*2,1,c)}}
function poly(points,c){g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
function dots(x,y,w,h,n,colors){for(let i=0;i<n;i++)rect(x+rnd()*w,y+rnd()*h,1+Math.floor(rnd()*3),1,colors[i%colors.length])}
function hill(y,amp,c,phase){let p=[[0,360]];for(let x=0;x<=720;x+=3)p.push([x,Math.round(y+amp*(Math.sin(x/62+phase)+.6*Math.sin(x/34)+.24*Math.cos(x/13)))]);poly([...p,[720,360]],c)}
const sky=g.createLinearGradient(0,0,0,131);sky.addColorStop(0,'#72cfe5');sky.addColorStop(1,'#ffe4bf');rect(0,0,720,360,sky);oval(490,36,18,18,'#ffedb0');
for(let i=0;i<21;i++){let x=rnd()*720,y=12+rnd()*60;for(let k=0;k<4;k++)oval(x+k*7,y-k%2*2,9+k,2+k%3,'#fff0cf')}
hill(79,13,'#aaadcf',3);hill(91,10,'#859fc0',1);rect(0,101,720,60,'#45c6c9');dots(0,103,720,48,1800,['#b7dfc9','#92d3c9','#51b9c3']);for(let x of [200,430,587]){let y=109+x%7;poly([[x,y],[x+7,y-12],[x+7,y]],'#fff3d8');rect(x-2,y+1,13,2,'#96775b')}
hill(140,8,'#62a896',2);hill(153,9,'#83c891',3);hill(164,7,'#add878',1);
dots(0,175,720,185,9400,['#9ccc70','#bee68a','#c4e990','#97c66a']);function path(points){poly(points,'#e9bb87')}
path([[0,252],[163,219],[219,219],[284,237],[466,232],[544,209],[720,192],[720,212],[550,229],[466,249],[277,255],[218,239],[172,237],[0,278]]);path([[187,232],[209,231],[253,360],[212,360]]);
for(let i=0;i<2700;i++){let x=rnd()*720|0,y=192+rnd()*168|0;if(g.getImageData(x,y,1,1).data[0]===233)rect(x,y,2,1,i%2?'#d4b885':'#ae956a')}
function cypress(x,y,s){rect(x-1,y-5,3,8,'#685c41');for(let i=0;i<s;i++){let w=Math.max(1,Math.sin(Math.PI*i/s)*s*.14);rect(x-w,y-s+i,w*2+1,1,'#476b50');rect(x-w,y-s+i,w,1,'#688657')}}
for(let i=0;i<65;i++)cypress(rnd()*720,140+rnd()*17,8+rnd()*20);
function fence(x,y,n){for(let k=0;k<n;k++){let a=x+16*k;rect(a,y-7,16,3,'#9c7048');rect(a,y-2,16,2,'#836344');rect(a,y-10,4,13,'#745739');rect(a,y-11,3,12,'#c69b62')}}
fence(239,178,17);fence(12,318,9);fence(530,328,11);
function olive(x,y,s){g.save();g.translate(x,y);g.scale(s,s);oval(5,0,24,5,'#82945a');poly([[-5,1],[-3,-14],[-13,-28],[-9,-28],[0,-18],[9,-31],[12,-28],[3,-12],[3,0]],'#705c45');rect(-3,-9,2,9,'#a88a61');for(let i=0;i<34;i++){let a=rnd()*6.28,r=Math.sqrt(rnd());let xx=Math.cos(a)*23*r,yy=-32+Math.sin(a)*13*r;oval(xx,yy,9,7,'#387b60');oval(xx-1,yy-2,8,6,['#569563','#6eaa62','#89bb6d'][i%3]);dots(xx-6,yy-5,11,6,11,['#a8b77c','#5c965e','#b7c489'])}g.restore()}
function house(x,y){g.save();g.translate(x,y);oval(5,1,53,9,'#8c9761');rect(-42,-52,87,53,'#b5a485');rect(-41,-51,76,51,'#f1dcb1');dots(-40,-47,74,43,140,['#e4cda5','#f6e8c8']);for(let i=0;i<9;i++)rect(-40+i*9,-2,8,2,'#b8a286');rect(-13,-31,16,31,'#416f73');rect(-11,-28,12,27,'#588a89');rect(-3,-14,2,2,'#f8d58f');for(let a of [-32,14]){rect(a-3,-39,20,20,'#f7e8bb');rect(a,-37,14,15,'#314e55');rect(a+6,-37,2,15,'#9bbaa1');rect(a-4,-37,4,15,'#588687');rect(a+14,-37,4,15,'#588687');rect(a-4,-21,23,3,'#ae805d')}
rect(14,-81,8,21,'#dcc59d');rect(12,-82,12,4,'#9f654b');poly([[-49,-52],[-30,-73],[32,-73],[51,-53],[50,-48],[-48,-48]],'#9b5646');for(let i=0;i<5;i++){let x0=-32-i*4,w=66+i*8;rect(x0,-72+i*4,w,4,['#f38770','#df7164'][i%2]);for(let j=0;j<w-3;j+=6)rect(x0+j,-72+i*4,2,3,'#e6a06d')}
for(let i=0;i<115;i++){let a=rnd()*23;let b=rnd()*15;rect(23+a*.7-b*.4,-47+b+a*.75,3,3,['#677951','#a44d70','#ff74a4','#ff9fb9'][i%4])}rect(-17,0,24,3,'#d9c6a2');g.restore()}
house(148,217);
function stall(x,y){g.save();g.translate(x,y);oval(2,2,35,5,'#8d9a60');rect(-26,-35,4,37,'#805d3f');rect(24,-35,4,37,'#805d3f');rect(-28,-14,59,13,'#a27650');for(let j=0;j<7;j++)rect(-27+j*8,-12,6,10,'#bd8e5d');for(let j=0;j<10;j++){let c=j%2?'#f3dcab':'#e16a77';poly([[-30+j*6,-41],[-24+j*6,-41],[-21+j*6,-29],[-27+j*6,-29]],c);rect(-27+j*6,-29,6,4,c)}for(let i=0;i<38;i++)oval(-24+rnd()*48,-15-rnd()*3,2,2,i%3?'#c85a42':'#e2ac46');g.restore()}
stall(563,212);for(let [x,y,s] of [[33,196,1],[77,163,.7],[228,164,.72],[627,182,.85],[681,211,1.25],[65,290,1.15],[643,297,1.28],[7,356,1.35],[707,359,1.5]])olive(x,y,s);
for(let i=0;i<140;i++){let x=rnd()*720,y=250+rnd()*110;if(x>170&&x<530)continue;rect(x,y,1,3,'#658455');rect(x-1,y-1,3,2,['#fff0b1','#d38a81','#ecd685'][i%3])}
// Garden details are painted once onto the terrain layer.
function blossomTree(x,y){
  oval(x+5,y,26,5,'#8dbe70');poly([[x-4,y],[x-3,y-18],[x-15,y-30],[x-12,y-32],[x,y-21],[x+13,y-36],[x+16,y-34],[x+4,y-15],[x+3,y]],'#946953');
  const clusters=[[-17,-32,14],[-2,-28,17],[14,-33,15],[-10,-44,16],[7,-45,18],[0,-51,12]];
  for(const [dx,dy,r] of clusters){oval(x+dx,y+dy,r,r-4,'#d57998');oval(x+dx-1,y+dy-3,r-1,r-5,'#ef92ad');oval(x+dx-3,y+dy-5,r-3,r-7,'#ffb5c1');dots(x+dx-r/2,y+dy-8,r,8,16,['#ffe1d6','#ffccd2','#ed8ca8'])}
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
function farmer(x,y,t,moving,dir){
  const stride=moving?Math.sin(t*12):0, blink=t%4.8>4.61;
  oval(x+1,y,10,2,'#849868');g.save();g.translate(Math.round(x),Math.round(y));
  if(dir==='left')g.scale(-1,1);
  for(const side of [-1,1]){const foot=Math.round(stride*side*2);rect(side*4-2,-7+foot,4,5,'#4c7485');oval(side*4,-2+foot,3,2,'#78534f')}
  g.translate(0,Math.abs(stride)>.72?-1:0);
  oval(0,-11,7,6,'#489c9c');rect(-5,-14,10,6,'#6dbabb');rect(-3,-11,6,4,'#38868c');
  for(const side of [-1,1]){oval(side*7,-13,3,4,'#fff2c5');oval(side*8,-10+Math.round(stride*side),2,2,'#f6bc9f');rect(side*4,-15,2,3,'#ffd67a')}
  oval(0,-23,10,9,'#875c52');
  if(dir!=='up'){oval(1,-22,9,7,'#ffceab');rect(-8,-27,3,7,'#aa7259');rect(-6,-28,7,3,'#ac7356');
    for(const side of [-1,1]){const ex=side*4+(dir==='down'?0:1);oval(ex+side,-20,2,1,'#f49d99');rect(ex,-24+(blink?1:0),2,blink?1:3,'#503d48');if(!blink)rect(ex,-24,1,1,'#fff9e4')}
    rect(0,-19,3,1,'#a26560');rect(-5,-16,10,2,'#ec887d');rect(2,-15,3,3,'#de726c')
  }else{oval(0,-21,8,5,'#a26d56');rect(-5,-16,10,2,'#e88d80')}
  oval(-1,-31,9,6,'#dca365');oval(-2,-32,8,5,'#ffdb8e');rect(-9,-30,17,3,'#e98a83');
  oval(-1,-28,13,3,'#bc8c60');oval(-1,-29,13,2,'#ffe3a2');
  for(const [dx,dy] of [[0,-2],[-2,0],[2,0],[0,2]])oval(7+dx,-30+dy,2,2,'#fff3e3');rect(6,-31,3,3,'#f1ae49');g.restore()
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
  for(let i=0;i<2;i++){let a=t*.45+i*2.7;chicken(547+20*i+Math.sin(a)*11,280+i*7+Math.sin(a*.7)*3,t+i,Math.cos(a)>0?1:-1,i===1)}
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
function drawCat(t){
  const x=193+Math.round(Math.sin(t*.32)*9), y=234;
  g.save();g.translate(x,y);if(Math.cos(t*.32)<0)g.scale(-1,1);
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
