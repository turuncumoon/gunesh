const trails={
  pier:{name:'Koy iskelesi',action:'Olta at',x:335,y:222},
  orchard:{name:'Karavan bahçesi',action:'Dikim yerleri',x:355,y:246},
  island:{name:'Sedef Adası',action:'Ada defteri',x:360,y:255},
  vines:{name:'Bağ terasları',action:'Bağ tezgâhı',x:341,y:247},
  light:{name:'Deniz feneri',action:'Fener merceği',x:380,y:247}
};
let trail=null,homeSpot=null;
const scenery=new Map();
function travel(id){
  if(trail==='pier')clearCast();
  document.body.classList.toggle('atPier',id==='pier');$('pierLog').open=false;
  if(id&&!trail)homeSpot={x:player.x,y:player.y};
  trail=id;target=null;job=null;keys.clear();moving=false;hover=-1;
  Object.assign(player,id?{x:id==='orchard'?185:360,y:281}:homeSpot,{dir:'down'});
  document.body.classList.toggle('travel',Boolean(id));
  $('backFarm').hidden=!id;$('trailAction').hidden=!id;
  if(id)$('trailAction').textContent=trails[id].action;
  canvas.setAttribute('aria-label',id?trails[id].name:'Çiftlik haritası');
  say(id?trails[id].name+' · '+(id==='orchard'?'Boş toprak halkasına dokun ve fidanını seç.':id==='island'?'Kumda parlayan üç noktayı ara.':id==='vines'?'Üzüm toplamak için tezgâha yaklaş.':'Gemilere yol göstermek için merceği ayarla.'):'Çiftliğine döndün.');
  canvas.focus({preventScroll:true})
}
function visitStation(){if(trail==='pier'){fishAction();return}if(trail==='orchard'){orchardList();return}if(trail==='island'){islandBook();return}const station=trails[trail];target={x:station.x,y:station.y};job=trail==='vines'?vineStand:lensPanel}
function vineStand(note=''){
  const v=farm.voyage,ripe=farm.day>=v.nextGrape;
  modal('Bağ tezgâhı',(note?note+' ':'')+v.grapes+' salkım · '+v.juice+' şişe şıra. '+(ripe?'Asmalar hasada hazır.':'Sonraki hasat '+v.nextGrape+'. gün.')+(v.press?' Şıra '+v.press+'. gün hazır.':''),[
    ['Üç salkım topla',!ripe,()=>{v.grapes+=3;v.nextGrape=farm.day+2;save();vineStand('Üzümleri topladın.')}],
    ['Şıra kur · 3 salkım',v.grapes<3||!!v.press,()=>{v.grapes-=3;v.press=farm.day+1;save();vineStand()}],
    ['Şişele',!v.press||farm.day<v.press,()=>{v.press=0;v.juice++;save();vineStand('Şıra şişelendi.')}],
    ['Şırayı sat · 16 akçe',!v.juice,()=>{v.juice--;farm.coins+=16;save();vineStand('Şıran köye gönderildi.')}]
  ])
}
const signals=['Kehribar','Turkuaz','Leylak'];
function signalCode(day){return [day%3,(day+1+Math.floor(day/3))%3,(day*2+1)%3]}
function lensPanel(note=''){
  const v=farm.voyage,code=signalCode(farm.day),done=v.lit===farm.day;
  modal('Deniz feneri',done?'Fener yanıyor. Tekne limana ulaştı. Yarın yeni bir işaret bekleniyor.':
    (note?note+' ':'')+'Kaptanın işareti: '+code.map(i=>signals[i]).join(' → ')+'. Mercekleri bu sırada yak. '+v.step+'/3.',done?[['Kaptanın teknesi',false,boatPanel]]:signals.map((name,i)=>[name,false,()=>{
      if(i!==code[v.step]){v.step=0;save();lensPanel('Sıra bozuldu. Baştan dene.');return}
      v.step++;if(v.step===3){v.step=0;v.lit=farm.day;farm.coins+=12}
      save();lensPanel()
    }]))
}
function trailBackdrop(id){
  if(scenery.has(id))return scenery.get(id);
  const background=document.createElement('canvas');background.width=720;background.height=360;
  const prior=g;g=background.getContext('2d');const coast=id==='light';
  const skyColor=g.createLinearGradient(0,0,0,170);skyColor.addColorStop(0,coast?'#766eaa':'#88c8d6');skyColor.addColorStop(1,coast?'#ffc6ad':'#ffe7bd');rect(0,0,720,360,skyColor);
  oval(526,54,18,18,coast?'#ffdcad':'#fff1be');
  for(let i=0;i<17;i++){const x=i*83%720,y=21+i*31%66;oval(x,y,15,3,'#fff1da99');oval(x+6,y-3,7,4,'#fff1da99')}
  hill(116,13,coast?'#9d90b1':'#9bbcaf',2);hill(139,11,coast?'#8484a7':'#78a899',4);
  rect(0,145,720,92,coast?'#7198b0':'#81c3be');
  for(let i=0;i<270;i++)rect(i*113%720,149+i*19%82,3+i%9,1,coast?'#a3b9c3':'#a6dace');
  hill(213,10,coast?'#a799a1':'#9bb77c',2);hill(235,9,coast?'#d6b397':'#b6c488',1);
  for(let i=0;i<1200;i++)rect(i*83%719,247+i*29%112,2,1,coast?'#e6c7ae':'#c9d498');
  if(!coast){
    for(let row=0;row<3;row++){const y=173+row*18;
      for(let i=0;i<30;i++){const x=i*25;rect(x,y,3,14,'#997654');rect(x,y+3,25,1,'#927854');oval(x+9,y,13,5,'#689663');oval(x+6,y-3,8,4,'#91b66d');oval(x+11,y+4,3,4,'#967aa1');rect(x+10,y+2,1,2,'#c39bc5')}
      rect(0,y+14,720,3,'#b4a480')}
    rect(307,220,63,17,'#a47757');rect(304,216,69,6,'#e5b982');
    for(let i=0;i<4;i++){oval(314+i*13,215,6,3,'#946d99');rect(313+i*13,211,3,2,'#7e9d63')}
    for(const x of [309,367])rect(x,193,3,24,'#9d7b5a');
    for(let i=0;i<7;i++)rect(305+i*10,189,10,7,i%2?'#fff1cb':'#b986a7')
  }else{
    oval(381,220,43,6,'#ab9292');poly([[357,218],[369,107],[390,107],[404,218]],'#ffecd0');
    poly([[364,157],[396,157],[398,175],[362,175]],'#d78079');
    rect(364,103,32,6,'#625c71');rect(368,85,23,18,'#615c70');rect(371,88,17,12,'#ffe4a3');rect(379,86,2,17,'#82767f');
    poly([[361,86],[380,70],[399,86]],'#b96c72');rect(375,197,10,21,'#786478');
    for(let i=0;i<13;i++){const x=i*53;oval(x,233+i%3*3,12,4,'#998995');oval(x-2,231+i%3*3,9,3,'#c5b1aa')}
  }
  for(let i=0;i<63;i++)flowers(i*67%720,263+i*39%94,['#fff2c8','#df9caa','#c4acda'][i%3]);
  g=prior;scenery.set(id,background);return background
}
function paintTrail(t){if(trail==='pier'){drawPier(t);return}
  if(trail==='orchard'){orchardScene(t);return}
  if(trail==='island'){drawIsland(t);return}
  g.drawImage(trailBackdrop(trail),0,0);
  if(trail==='light'){
    const end=380+Math.sin(t*.65)*315;
    poly([[378,93],[end,121],[end,144]],farm.voyage.lit===farm.day?'#ffecad77':'#fff4cf22');
    const x=40+(t*7)%610;oval(x,175,9,2,'#796978');poly([[x,173],[x,161],[x-7,173]],'#ffe4c7')
  }else{
    for(let i=0;i<6;i++){const x=301+i*18+Math.sin(t+i)*5,y=200+Math.cos(t+i)*3;rect(x,y,2,2,'#ffe59b')}
  }
  farmer(player.x,player.y,t,moving,player.dir)
}
