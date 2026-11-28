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
function openPier(){bayCatch=null;showPier('Oltanı at. Şamandıra battığında misinayı çek.')}
function showPier(note){
  clearCast();
  modal('Koy iskelesi',note,[['Olta at',false,startCast],['Balık defteri',false,openBook],['Ada seferi',false,boatPanel]]);
}
function openBook(){
  clearCast();
  const entries=fishSpecies.map(f=>{
    const record=farm.fishBook[f.name];
    return record?f.name+' · '+record.total+' av · en büyük '+record.best+' cm · '+f.price+' akçe':'Henüz keşfedilmedi';
  });
  modal('Balık defteri',Object.keys(farm.fishBook).length+' / 4 tür keşfedildi.',[['İskeleye dön',false,openPier]]);
  const list=document.createElement('ul');
  for(const entry of entries){const li=document.createElement('li');li.textContent=entry;list.append(li)}
  $('detail').after(list);list.id='bookEntries';
}
function startCast(){
  clearCast();lineOut=true;bayCatch=null;
  modal('Koy iskelesi','Şamandıra suyun üstünde. Bir balık bekle…',[['Misinayı çek',false,reel]]);
  castTimer=setTimeout(()=>{
    if(!$('panel').open||!lineOut)return;
    bite=true;$('detail').textContent='Şamandıra battı! Şimdi çek!';$('actions').firstChild.focus();
    escapeTimer=setTimeout(()=>{if($('panel').open)showPier('Balık yemi bırakıp uzaklaştı. Tekrar deneyebilirsin.')},3200)
  },1200+Math.random()*2000)
}
function reel(){
  if(!lineOut)return;
  if(!bite){showPier('Biraz erken çektin. Şamandıra batana kadar bekle.');return}
  const roll=Math.random();
  const fish=fishSpecies[roll<.40?0:roll<.70?1:roll<(rainy()?.85:.94)?2:3];
  const length=10+fish.price+Math.floor(Math.random()*18);
  const previous=farm.fishBook[fish.name]||{total:0,best:0};
  farm.fishBook[fish.name]={total:previous.total+1,best:Math.max(previous.best,length)};
  farm.fishBasket[fish.name]=(farm.fishBasket[fish.name]||0)+1;
  bayCatch=fish;save();
  showPier(length+' cm '+fish.name+' yakaladın! '+(previous.total===0?'Defterine yeni bir tür eklendi.':length>previous.best?'Bu türde yeni boy rekorun!':'Balık sepetine eklendi.'))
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
function drawBay(t){
  g=$('bay').getContext('2d');
  rect(0,0,300,110,'#ffe5c0');oval(245,14,11,11,'#fff4cf');
  poly([[0,32],[32,19],[53,23],[77,14],[104,29],[155,20],[173,31],[232,21],[300,30],[300,40],[0,40]],'#b5b7cb');
  rect(0,34,300,76,'#77ced0');rect(0,48,300,27,'#66bdc7');rect(0,75,300,36,'#5ea6b5');
  for(let i=0;i<27;i++)rect((i*43+t*4)%307-4,37+i*13%63,3+i%5,1,'#a3ded5');
  for(let i=0;i<9;i++){const x=i*39;oval(x,110,20,4,'#83b6a9');for(let j=0;j<3;j++)poly([[x+j*3,108],[x+j*3-2,100-j*2],[x+j*3+2,103],[x+j*3+2,109]],'#519a8e')}
  for(let i=0;i<3;i++){const a=t*.27+i*2;littleFish(160+Math.sin(a)*87,67+i*11+Math.sin(t+i)*2,fishSpecies[i].color,Math.cos(a)>0?1:-1)}
  rect(0,48,90,6,'#aa7c62');for(let i=0;i<10;i++)rect(i*9,46,8,4,'#eab786');rect(16,53,5,24,'#ab836b');rect(75,53,5,23,'#ab836b');
  farmer(66,47,t,false,'right');
  poly([[71,33],[92,11],[96,9],[74,35]],'#82675c');
  const bob= lineOut?(bite?62:42)+Math.sin(t*(bite?12:3))*2:27;
  const x=lineOut?145:106;
  g.strokeStyle='#ffefd3';g.lineWidth=1;g.beginPath();g.moveTo(94,10);g.quadraticCurveTo(x,18,x,bob);g.stroke();
  oval(x,bob,3,3,'#fff1d6');rect(x-2,bob-2,4,2,'#ed8277');
  if(bayCatch)littleFish(x+1,bob+7,bayCatch.color,1);
  if(bite){rect(x-1,bob-16,2,5,'#fff4b9');rect(x-1,bob-10,2,2,'#fff4b9')}
  g=ctx
}
