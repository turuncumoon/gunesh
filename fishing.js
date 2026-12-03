const fishSpecies=[
  {name:'Sardalya',price:3,color:'#83b5cd'},
  {name:'Kefal',price:5,color:'#a4c190'},
  {name:'Çipura',price:8,color:'#e3bd77'},
  {name:'Mercan',price:12,color:'#e996a4'}
];
let castTimer,escapeTimer,bite=false,lineOut=false,bayCatch=null;
function basketCount(){return Object.values(farm.fishBasket).reduce((sum,n)=>sum+n,0)}
function fishValue(){return fishSpecies.reduce((sum,f)=>sum+(farm.fishBasket[f.name]||0)*f.price,0)}
function clearCast(){clearTimeout(castTimer);clearTimeout(escapeTimer);lineOut=false;bite=false}
let castAt=0,catchAt=0,aimX=411,aimY=250;
let schoolCatch=false;
function fishSchool(t){return {x:318+73*Math.sin(t*.13),y:261+11*Math.cos(t*.22)}}
function dailyCreel(){
  if(farm.creel?.day!==farm.day)farm.creel={day:farm.day,count:0,school:false,paid:false};
  return farm.creel
}
function openPier(){
  travel('pier');player.x=335;player.y=222;player.dir='right';bayCatch=null;
  showPier('Tahtalara dokunarak yürü. Deniz halkasına olta at, şamandıra batınca çek.');
  refreshPierLog()
}
function refreshPierLog(){
  $('pierList').replaceChildren();
  const d=dailyCreel(),status=document.createElement('li');
  status.textContent=d.paid?'Günün av ödülü alındı · 25 akçe':'Günün avı · '+Math.min(d.count,3)+'/3 balık · sürü avı '+(d.school?'1':'0')+'/1 · ödül 25 akçe';
  $('pierList').append(status);
  for(const f of fishSpecies){const r=farm.fishBook[f.name],li=document.createElement('li');
    li.textContent=r?f.name+' · '+r.total+' av · rekor '+r.best+' cm':'Henüz keşfedilmedi';$('pierList').append(li)}
}
function showPier(note){clearCast();$('trailAction').textContent='Olta at';say(note)}
function fishAction(x,y){
  if(trail!=='pier')return;
  if(lineOut){reel();return}
  if(x>=110&&x<=351&&y>=205&&y<=229){
    target={x:Math.max(118,Math.min(345,x)),y:Math.max(211,Math.min(222,y))};job=null;return
  }
  if(!Number.isFinite(x)){x=player.x+Math.min(75,view.w*.29);y=255}
  if(y<146||x<170||Math.hypot(x-player.x,y-player.y)>165){say('Biraz daha yaklaş veya oltayı yakındaki denize at.');return}
  target=null;job=null;moving=false;keys.clear();
  aimX=x;aimY=y;player.dir=x<player.x?'left':'right';
  const school=fishSchool(last/1000);
  schoolCatch=Math.hypot((x-school.x)/22,(y-school.y)/10)<=1;startCast()
}
function startCast(){
  clearCast();lineOut=true;bayCatch=null;castAt=performance.now();
  $('trailAction').textContent='Misinayı çek';say(schoolCatch?'Olta sürünün içinde! Şamandırayı izle.':'Olta suda. Şamandıranın batmasını bekle.');
  castTimer=setTimeout(()=>{
    if(trail!=='pier'||!lineOut)return;
    bite=true;say('Şamandıra battı! Şimdi çek!');
    escapeTimer=setTimeout(()=>{if(trail==='pier')showPier('Balık yemi bıraktı. Bir daha dene.')},3200)
  },schoolCatch?1000+Math.random()*700:1500+Math.random()*2000)
}
function reel(){
  if(!lineOut)return;
  if(!bite){showPier('Biraz erken çektin. Şamandıra batana kadar bekle.');return}
  const roll=Math.random();
  const fish=schoolCatch?fishSpecies[roll<.55?2:3]:fishSpecies[roll<.40?0:roll<.70?1:roll<(rainy()?.85:.94)?2:3];
  const length=10+fish.price+Math.floor(Math.random()*18);
  const previous=farm.fishBook[fish.name]||{total:0,best:0};
  farm.fishBook[fish.name]={total:previous.total+1,best:Math.max(previous.best,length)};
  farm.fishBasket[fish.name]=(farm.fishBasket[fish.name]||0)+1;
  const d=dailyCreel();d.count++;d.school||=schoolCatch;
  const earned=!d.paid&&d.count>=3&&d.school;
  if(earned){d.paid=true;farm.coins+=25}
  bayCatch=fish;catchAt=performance.now();save();refreshPierLog();
  showPier(length+' cm '+fish.name+' yakaladın! '+(previous.total===0?'Defterine yeni bir tür eklendi.':length>previous.best?'Bu türde yeni boy rekorun!':'Balık sepetine eklendi.')+(earned?' Günün av ödülü: +25 akçe!':''))
}
function mapDock(t){
  for(let i=0;i<8;i++){const x=391+i*2,y=114+i*3;rect(x,y,16,3,i%2?'#c99268':'#e6b77f');rect(x,y+2,16,1,'#a47e60')}
  for(const [x,y] of [[390,114],[405,114],[405,135],[420,135]]){rect(x,y-3,3,8,'#99785f');rect(x,y-3,3,2,'#f3ce96')}
  const y=118+Math.round(Math.sin(t*2));oval(428,y,9,3,'#a57966');oval(428,y-1,8,2,'#ffe1ac');rect(427,y-12,1,11,'#9c7465');poly([[426,y-12],[420,y-3],[426,y-3]],'#f49188')
}
function littleFish(x,y,color,dir){
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(dir,1);
  poly([[-4,0],[-10,-5],[-10,4]],color);oval(0,0,7,4,color);rect(-3,2,5,1,'#fce9bb');rect(3,-2,2,2,'#405260');rect(3,-2,1,1,'#fff5de');g.restore()
}
function pierBackground(){
  if(scenery.has('pier'))return scenery.get('pier');
  const art=document.createElement('canvas');art.width=720;art.height=360;
  const prior=g;g=art.getContext('2d');
  coastBackdrop(false);
  const bank=[[0,156],[107,169],[162,203],[170,235],[145,283],[67,322],[0,340]];
  for(const [offset,color] of [[30,'#77c5ba'],[18,'#98d7bf'],[8,'#bce5cb'],[3,'#fff0cc']]){
    poly(bank.map(([x,y])=>[x+(x?offset:0),y+offset*.55]),color)
  }
  coastBoat(387,169);
  poly([[0,156],[107,169],[162,203],[170,235],[145,283],[67,322],[0,340]],'#f6ddb4');
  poly([[0,150],[93,165],[144,191],[103,203],[38,218],[0,216]],'#9cbd88');
  for(let i=0;i<25;i++)flowers(i*13%104,181+i%17,'#ffd6c1');
  for(const [x,y] of [[14,234],[48,221],[87,247],[19,298],[112,265]]){
    duneTuft(x,y);beachStone(x+9,y+2,4,3)
  }
  for(let i=0;i<95;i++){const x=(i*73)%108,y=225+(i*37)%54;rect(x,y,2,1,'#dcb88e')}
  for(const x of [161,216,276,335]){rect(x+4,230,6,30,'#689ea1');rect(x,223,6,26,'#947257');rect(x,223,2,24,'#bf926e')}
  rect(112,220,239,9,'#976e59');
  for(let x=110;x<350;x+=9){rect(x,208,8,16,'#d9aa7a');rect(x,208,8,2,'#efd09e');rect(x+2,217,5,1,'#c6956d')}
  for(let x=114;x<347;x+=9){rect(x,211,1,1,'#956f58');rect(x,221,1,1,'#956f58');rect(x+1,214+x%4,3,1,'#e7bd90')}
  g.strokeStyle='#936c57';g.lineWidth=1;
  for(let x=131;x<300;x+=56){g.beginPath();g.moveTo(x+2,200);g.quadraticCurveTo(x+30,210,x+58,200);g.stroke()}
  for(const x of [131,187,243,299]){rect(x,197,5,15,'#876651');rect(x,197,2,13,'#bb926c');rect(x-1,196,7,2,'#eed0a6');rect(x,200,5,2,'#e3c6a1')}
  g=prior;scenery.set('pier',art);return art
}
function drawPier(t){
  g.drawImage(pierBackground(),0,0);
  for(let i=0;i<15;i++)coastWave(194+i*73%514,153+i*41%194,9+i%12,t);
  const school=fishSchool(t);
  g.strokeStyle='#d9f1dd';g.lineWidth=1;g.beginPath();g.ellipse(school.x,school.y,21+Math.sin(t*3),9,0,0,Math.PI*2);g.stroke();
  for(let i=0;i<4;i++){const a=t*1.2+i*1.57;littleFish(school.x+Math.sin(a)*12,school.y+Math.cos(a)*4,'#528897',Math.cos(a)>0?1:-1)}
  const x=player.x,y=player.y,age=Math.max(0,t-castAt/1000);
  const angle=lineOut?(age<.2?-1.15-age*5:age<.48?-2.15+(age-.2)*5.4:-.64):-.99;
  const facing=player.dir==='left'?-1:1;
  const handX=x+8*facing,handY=y-15,tipX=handX+facing*Math.cos(angle)*36,tipY=handY+Math.sin(angle)*36;
  farmer(x,y,t,moving,player.dir);rect(handX-2,handY-1,4,3,'#f5c3a2');
  g.strokeStyle='#815d53';g.lineWidth=2;g.beginPath();g.moveTo(handX-2,handY+2);g.lineTo(tipX,tipY);g.stroke();g.lineWidth=1;
  const flight=lineOut?Math.max(0,Math.min(1,(age-.25)/.55)):0;
  const bx=tipX+(aimX-tipX)*flight,by=tipY+10+(aimY-tipY-10)*flight-24*Math.sin(flight*Math.PI)+(bite?5:0)+Math.sin(t*3)*flight;
  g.strokeStyle='#fff3d3';g.beginPath();g.moveTo(tipX,tipY);g.quadraticCurveTo((tipX+bx)/2,tipY+6,bx,by);g.stroke();
  if(flight===1){g.strokeStyle='#c9e7dd';g.beginPath();g.ellipse(bx,by+2,5+2*Math.sin(t*3),2,0,0,Math.PI*2);g.stroke()}
  oval(bx,by,3,bite?2:4,'#485b70');oval(bx,by,2,bite?1:3,'#fff3d6');rect(bx-2,by-1,4,2,'#ec756e');
  if(bite){rect(bx-1,by-16,2,6,'#ffedaa');rect(bx-1,by-8,2,2,'#ffedaa')}
  if(bayCatch&&t*1000-catchAt<2200)littleFish(x+20,y-21+Math.sin(t*9)*2,bayCatch.color,1)
}
