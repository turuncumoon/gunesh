const plot={x:282,y:253,w:28,h:21,cols:7,rows:4},storeKey='incirli-koy-v1';
let farm={pepperSeeds:6,cucumberSeeds:6,aubergineSeeds:6,peppers:0,cucumbers:0,aubergines:0,orchard:{beds:Array(8).fill(null),used:[false,false,false,false],basket:[0,0,0,0]},island:{day:0,spots:[],album:[],reward:false},voyage:{nextGrape:1,grapes:0,juice:0,press:0,lit:0,step:0},pets:{},oil:0,brine:0,grove:{trees:[{day:1,pruned:false}],olives:0,harvested:0,bottled:0,large:false,press:null,jar:null,contract:0,badges:[]},feastWeek:0,shared:[],feasts:0,dishes:{},recipeBook:{},fishBasket:{},fishBook:{},lavender:-1,flowerWet:false,comb:0,honey:0,deliveries:0,deliveryDay:0,berrySeeds:8,berries:0,eggs:0,fed:false,nest:0,day:1,coins:12,seeds:12,fruit:0,ditch:false,tiles:Array.from({length:28},()=>({stage:-2,wet:false}))};
try{const old=JSON.parse(localStorage.getItem(storeKey));if(old?.tiles?.length===28)farm={...farm,...old}}catch{}
const player={x:267,y:248,dir:'down'},keys=new Set(),names=['Çapa','Domates','Sulama','Hasat','Çilek',...vegetables.map(v=>v.name)];
const icons=[['.......pp.','......pp..','.....pp...','....pp....','..ddp.....','.uudd.....','..uu......'],['..........','..bbbbbb..','..arrrrb..','..arrkrb..','..arlrrb..','..aaaabb..','..bbbbbb..'],['....dd....','...d..d...','u..uuuut..','.u.uuuut..','..uuuuut..','...ttttt..','....ddd...'],['......dd..','.....d.u..','......uu..','......du..','.....du...','...ppd....','..pp......']];
icons.push(['...uu.....','..uutu....','..rrrrr...','.rarrarr..','.rrarrrr..','..rrarr...','...rrr....','....r.....']);
vegetables.forEach(()=>icons.push(icons[1]));
let indoors=false;
let catHappyUntil=0;
let tool=0,target=null,job=null,hover=-1,last=0,moving=false,actionUntil=0,saveWarn=false;
const $=id=>document.getElementById(id),buttons=[];
names.forEach((name,i)=>{let icon=document.createElement('canvas');icon.width=10;icon.height=9;g=icon.getContext('2d');sprite(icons[i],0,1,1,palette);g=ctx;let btn=document.createElement('button'),im=new Image;im.src=icon.toDataURL();im.alt='';btn.append(im,name);btn.onclick=()=>select(i);$(seedTools[i]?'seeds':'tools').append(btn);buttons.push(btn)});
function select(i){tool=i;$('seeds').previousElementSibling.textContent=seedTools[i]?'Tohumlar · '+names[i]:'Tohumlar';buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
function hud(){resetFeastWeek();$('feast').textContent='Köy sofrası · '+farm.shared.length+'/3';$('weather').textContent=weather(farm.day).label+' · İlkbahar';$('orders').textContent='Siparişler'+(farm.deliveryDay===farm.day?' ✓':'');$('day').textContent='Gün '+farm.day;$('coins').textContent=farm.coins+' akçe';$('bag').textContent=farm.fruit+' domates · '+farm.berries+' çilek · '+farm.eggs+' yumurta'+(farm.honey?' · '+farm.honey+' bal':'')+(basketCount()?' · '+basketCount()+' balık':'')+(dishCount()?' · '+dishCount()+' yemek':'');const extras=[...vegetables.map(v=>[v.name,farm[v.stock]]),...varieties.map((v,k)=>[v.name,farm.orchard.basket[k]])];for(const [name,n] of extras)if(n)$('bag').textContent+=' · '+n+' '+name;seedTools.forEach((crop,i)=>{if(crop)buttons[i].lastChild.textContent=crop.name+' ('+farm[crop.seed]+')'});for(const id of Object.keys(animalNames)){$('pet-'+id).textContent=petData(id).name;$('pet-'+id).disabled=id==='cat'&&farm.deliveries<3}}
function save(){plotsDirty=true;hud();try{localStorage.setItem(storeKey,JSON.stringify(farm))}catch{if(!saveWarn){saveWarn=true;say('Tarayıcı kaydı kapalı. Oyun bu oturumda devam eder.')}}}
function say(s){$('msg').textContent=s}
function work(i,a){let tile=farm.tiles[i];if(!tile)return;actionUntil=performance.now()+340;
if(a===0){if(tile.stage!==-2)return say('Bu toprak zaten çapalandı.');tile.stage=-1;say('Toprak hazır. Tohumu seçip bu kareye ek.')}
if(seedTools[a]){if(tile.stage!==-1)return say(tile.stage===-2?'Önce toprağı çapala.':'Bu kare ekili.');const crop=seedTools[a],stock=crop.seed;if(!farm[stock])return say('Pazardan yeni tohum alabilirsin.');farm[stock]--;tile.crop=crop.id;tile.stage=0;tile.wet=rainy();say(crop.name+(rainy()?' ekildi. Yağmur toprağı suladı.':' ekildi. Şimdi sula.'))}
const ripe=cropFor(tile.crop).days;if(a===2){if(tile.stage<0)return say('Önce bu kareye bir tohum ek.');if(tile.stage>=ripe)return say('Ürün olgun. Hasat aletini seç.');if(farm.ditch){farm.tiles.slice(Math.floor(i/7)*7,Math.floor(i/7)*7+7).forEach(p=>{if(p.stage>=0)p.wet=true})}else tile.wet=true;say('Sulandı. Hasada kalan sulanmış gece: '+(ripe-tile.stage)+'.')}
if(a===3){if(tile.stage<ripe)return say('Ürün olgunlaştığında hasat edebilirsin.');tile.stage=-1;tile.wet=false;farm[cropFor(tile.crop).stock]+=2;say('İki '+cropFor(tile.crop).name.toLocaleLowerCase('tr')+' topladın! Pazarda satabilirsin.')}save()}
function modal(title,detail,actions){$('petForm').hidden=true;$('groveNav').hidden=true;$('oliveScene').hidden=title!=='Zeytinlik';$('picnic').hidden=title!=='Köy sofrası';$('counter').hidden=title!=='Köy mutfağı';$('bookEntries')?.remove();$('bay').hidden=title!=='Koy iskelesi';target=null;job=null;keys.clear();drawPortrait(title);$('title').textContent=title;$('detail').textContent=detail;$('actions').replaceChildren();for(let [label,disabled,fn] of actions){let b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.onclick=fn;$('actions').append(b)}if(!$('panel').open)$('panel').showModal()}
function market(){
  const items=crops.map(c=>[c.name+' tohumu',c.seed,c.buy]);
  let actions=items.map(([name,stock,price])=>[name+' · '+price+' akçe',farm.coins<price,()=>{farm.coins-=price;farm[stock]++;save();market()}]);
  const value=fruitValue()+vegetables.reduce((sum,v)=>sum+farm[v.stock]*v.sell,0)+dishValue()+fishValue()+farm.fruit*4+farm.berries*3+farm.eggs*2+farm.honey*7;
  actions.push(['Sepeti sat · '+value+' akçe',!value,()=>{farm.coins+=value;farm.orchard.basket.fill(0);vegetables.forEach(v=>farm[v.stock]=0);farm.dishes={};farm.fishBasket={};farm.fruit=farm.berries=farm.eggs=farm.honey=0;save();market()}]);
  if(!farm.ditch)actions.push(['Sulama oluğu · 24 akçe',farm.coins<24,()=>{farm.coins-=24;farm.ditch=true;save();market()}]);
  actions.push(['Yağ fiyatı · '+oilPrice(farm.day)+' akçe',false,()=>openGrove(2)]);
  modal('Köy pazarı',farm.coins+' akçen var. Bir domates 4, bir çilek 3, bir yumurta 2, bir kavanoz bal 7 akçe eder.',actions)
}
function coop(){
  modal('Kümes',farm.nest+' yumurta yuvada. '+(farm.fed?'Tavuklar bugün yemlerini yedi.':'Tavukları beslersen sabah iki yumurta bulursun.'),[
    [petData('white').name,false,()=>petPanel('white')],
    [petData('gold').name,false,()=>petPanel('gold')],
    ['Yem ver',farm.fed,()=>{farm.fed=true;save();coop()}],
    ['Yumurtaları topla',!farm.nest,()=>{farm.eggs+=farm.nest;farm.nest=0;save();coop()}]
  ])
}
$('coop').onclick=coop;
const animalNames={white:'Limon',gold:'Lokum',cat:'Tarçın'};
let selectedAnimal=null,playUntil=0,yarnPlay=false;
function petData(id){return farm.pets[id]??={name:animalNames[id],bond:0,lastDay:0}}
function animalPosition(id,t){
  if(id==='cat')return {x:193+Math.round(Math.sin(t*.32)*9),y:234};
  const i=id==='white'?0:1,a=t*.45+i*2.7;
  return {x:547+20*i+Math.sin(a)*11,y:280+i*7+Math.sin(a*.7)*3}
}
function animalAt(x,y,t){
  let found=null,best=13;
  for(const id of Object.keys(animalNames)){
    if(id==='cat'&&farm.deliveries<3)continue;
    const p=animalPosition(id,t),d=Math.hypot(x-p.x,y-(p.y-6));
    if(d<best){best=d;found=id}
  }
  return found
}
function animals(){
  modal('Hayvanlarım','Bir dostunu seç.',Object.keys(animalNames).map(id=>[
    petData(id).name+(id==='cat'&&farm.deliveries<3?' · 3 teslimatta gelir':''),id==='cat'&&farm.deliveries<3,()=>petPanel(id)
  ]))
}
function petPanel(id,note=''){
  if(id==='cat'&&farm.deliveries<3)return animals();
  selectedAnimal=id;const pet=petData(id);
  modal(pet.name,(note?note+' ':'')+'Dostluk: '+pet.bond+'/5. '+(pet.lastDay===farm.day?'Bugün birlikte vakit geçirdiniz.':'Her gün ilk etkileşim dostluğu artırır.'),[
    ['Sev',false,()=>interact(id,false)],[id==='cat'?'Yumakla oyna':'Birlikte oyna',false,()=>interact(id,true)]
  ]);
  $('petForm').hidden=false;$('petName').value=pet.name;
  const portrait=$('portrait');g=portrait.getContext('2d');g.clearRect(0,0,48,48);g.save();g.translate(22,36);g.scale(2,2);
  if(id==='cat'){g.translate(-193,-234);drawCat(0)}else chicken(0,0,0,1,id==='gold');
  g.restore();g=ctx
}
function interact(id,play){
  const pet=petData(id);
  if(pet.lastDay!==farm.day){pet.bond=Math.min(5,pet.bond+1);pet.lastDay=farm.day}
  selectedAnimal=id;yarnPlay=play;playUntil=performance.now()+(play?3000:1600);
  if(id==='cat')catHappyUntil=playUntil;
  save();$('panel').close();
  say(pet.name+(play?(id==='cat'?' yumağın peşine takıldı!':' neşeyle zıpladı!'):(id==='cat'?' eline sokulup mırladı.':' kanatlarını çırptı.')))
}
$('eastGate').onclick=()=>travel('orchard');
for(const id of Object.keys(animalNames))$('pet-'+id).onclick=()=>petPanel(id);
$('petName').oninput=()=>$('petName').setCustomValidity('');
$('petForm').onsubmit=e=>{
  e.preventDefault();const input=$('petName'),name=input.value.trim();
  if(!name){input.setCustomValidity('Bir isim yaz.');input.reportValidity();return}
  petData(selectedAnimal).name=name;save();petPanel(selectedAnimal,'İsim kaydedildi.')
};
const skies=[
  {type:'sun',label:'☀ Güneşli',forecast:'hava güneşli'},
  {type:'wind',label:'❋ Meltem',forecast:'meltem esecek'},
  {type:'rain',label:'☂ Bahar yağmuru',forecast:'bahar yağmuru var'},
  {type:'sun',label:'☀ Güneşli',forecast:'hava güneşli'},
  {type:'rain',label:'☂ Bahar yağmuru',forecast:'bahar yağmuru var'}
];
function weather(day){return skies[(day-1)%skies.length]}
function rainy(day=farm.day){return weather(day).type==='rain'}
const requests=[
  {person:'Nermin Teyze',note:'Sabah böreğinin üstüne sürmek için taze yumurta arıyorum.',need:{eggs:2},pay:9},
  {person:'Pastacı Ece',note:'Vitrindeki minik tartlara koydan çilek yakışır.',need:{berries:2},pay:13},
  {person:'Balıkçı Cem',note:'Teknede menemen yapacağız. Sepetime biraz domates koyar mısın?',need:{fruit:2,eggs:1},pay:19},
  {person:'Fırıncı Nil',note:'Pazar kahvaltısı için reçel ve omlet hazırlıyorum.',need:{berries:2,eggs:2},pay:20}
];
const goods={eggs:'yumurta',berries:'çilek',fruit:'domates'};
function orders(){
  const done=farm.deliveryDay===farm.day;
  const request=requests[(farm.deliveries-(done?1:0))%requests.length];
  const items=Object.entries(request.need);
  const have=items.every(([key,count])=>farm[key]>=count);
  const progress=farm.deliveries>=3?petData('cat').name+' artık çiftliğinde.':'Tarçın’ın çiftliğe yerleşmesi için '+(3-farm.deliveries)+' teslimat kaldı.';
  const inventory=items.map(([key,count])=>goods[key]+' '+farm[key]+'/'+count).join(' · ');
  modal(done?'Teslimat tamamlandı':request.person+' sipariş verdi',done?'Yeni sipariş yarın panoda olacak. '+progress:request.note+' '+inventory+'. '+progress,done?[]:[
    ['Teslim et · '+request.pay+' akçe',!have,()=>{
      if(farm.deliveryDay===farm.day||!items.every(([key,n])=>farm[key]>=n))return;
      for(const [key,n] of items)farm[key]-=n;
      farm.coins+=request.pay;farm.deliveryDay=farm.day;farm.deliveries++;save();orders()
    }]
  ])
}
$('orders').onclick=orders;
function drawPortrait(title){
  const portrait=$('portrait');g=portrait.getContext('2d');g.clearRect(0,0,48,48);g.save();
  if(title==='Lavanta bahçesi'){g.translate(23,23);g.scale(3,3);honeyBee(0,0,0)}
  else if(title==='Kümes'){g.translate(22,34);g.scale(2,2);chicken(0,0,0,1,true)}
  else farmer(24,43,1,false,'down');
  g.restore();g=ctx
}
function advanceGarden(){
  if(farm.lavender===3){farm.comb=Math.min(3,farm.comb+1)}
  else if(farm.lavender>=0&&(farm.flowerWet||rainy()))farm.lavender++;
  farm.flowerWet=false
}
function hive(){
  const growing=farm.lavender>=0&&farm.lavender<3;
  const damp=farm.flowerWet||rainy();
  const description=farm.lavender<0?'Kovanın yanına ücretsiz lavanta fidelerini dik.':growing?
    'Lavanta '+farm.lavender+'/3 büyüdü. '+(damp?'Toprak nemli, gece büyüyecek.':'Fidelerin bugün su bekliyor.'):
    'Lavanta çiçek açtı! Arılar her gece bir kavanoz bal hazırlıyor. Kovanda '+farm.comb+'/3 kavanoz var.';
  const actions=[];
  if(farm.lavender<0)actions.push(['Lavanta dik',false,()=>{farm.lavender=0;save();hive()}]);
  if(growing)actions.push(['Lavanta sula',damp,()=>{farm.flowerWet=true;save();hive()}]);
  if(farm.lavender===3)actions.push(['Balı sepete al',!farm.comb,()=>{farm.honey+=farm.comb;farm.comb=0;save();hive()}]);
  modal('Lavanta bahçesi',description,actions)
}
$('hive').onclick=hive;
function sleep(){modal('Günü bitir','Yarın '+weather(farm.day+1).forecast+'. Sulanmış fideler bir aşama büyüyecek.',[['Sabaha geç',false,()=>{advanceGarden();farm.day++;farm.voyage.step=0;if(farm.fed){farm.nest+=2;farm.fed=false}farm.tiles.forEach(t=>{if((t.wet||rainy(farm.day-1))&&t.stage>=0)t.stage=Math.min(cropFor(t.crop).days,t.stage+1);t.wet=rainy()&&t.stage>=0});player.x=indoors?543:163;player.y=indoors?218:229;$('panel').close();say('Günaydın! '+(farm.tiles.some(t=>t.stage===(cropFor(t.crop).days))?'Olgun ürünlerin hasada hazır.':'Bostanını kontrol et.'));save()}]])}
$('market').onclick=market;$('sleep').onclick=sleep;
function switchRoom(inside){
  indoors=inside;target=null;job=null;keys.clear();moving=false;hover=-1;
  player.x=inside?360:142;player.y=inside?285:226;player.dir=inside?'up':'down';
  document.body.classList.toggle('indoors',inside);$('leaveHouse').hidden=!inside;
  canvas.setAttribute('aria-label',inside?'Çiftlik evinin içi':'Çiftlik haritası');
  say(inside?'Evindesin. Dinlenmek için yatağa dokun.':'Çiftliğine döndün.');
  canvas.focus({preventScroll:true})
}
$('leaveHouse').onclick=()=>switchRoom(false);
function pos(i){return [plot.x+i%7*28,plot.y+Math.floor(i/7)*21]}
function tileAt(x,y){let c=Math.floor((x-plot.x)/28),r=Math.floor((y-plot.y)/21);return c>=0&&c<7&&r>=0&&r<4?r*7+c:-1}
// Keep the landscape and pointer in the same world coordinates at every screen size.
const view={x:0,y:0,w:720,h:360};
function resizeView(){
  const bounds=canvas.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const ratio=bounds.width/bounds.height;
  view.w=Math.min(576,300*ratio);
  view.h=view.w/ratio;
  canvas.width=Math.max(1,Math.round(view.w*2));
  canvas.height=Math.max(1,Math.round(view.h*2));
}
resizeView();
new ResizeObserver(resizeView).observe(canvas);
function setCamera(){
  view.x=Math.max(0,Math.min(720-view.w,Math.round(player.x-view.w*.5)));
  view.y=Math.max(0,Math.min(360-view.h,Math.round(player.y-view.h*.64)));
  const sx=canvas.width/view.w,sy=canvas.height/view.h;
  ctx.imageSmoothingEnabled=false;
  ctx.setTransform(sx,0,0,sy,-view.x*sx,-view.y*sy)
}
function point(e){
  const b=canvas.getBoundingClientRect();
  return {x:view.x+(e.clientX-b.left)*view.w/b.width,y:view.y+(e.clientY-b.top)*view.h/b.height}
}
canvas.onpointermove=e=>{let {x,y}=point(e);hover=tileAt(x,y)};canvas.onpointerleave=()=>hover=-1;
canvas.onpointerdown=e=>{let {x,y}=point(e);canvas.focus({preventScroll:true});
  if(trail){
    if(trail==='orchard'&&orchardTap(x,y))return;
    if(trail==='island'&&searchShore(x,y))return;
    const station=trails[trail];
    if(Math.abs(x-station.x)<44&&y>=75&&y<=station.y)visitStation();
    else if(y>=220){target={x:Math.max(8,Math.min(712,x)),y:Math.min(356,y)};job=null}
    return
  }
  if(indoors){
    if(x>=500&&x<=646&&y>=116&&y<=207){target={x:555,y:218};job=sleep}
    else if(y>=213){target={x:Math.max(16,Math.min(704,x)),y:Math.min(347,y)};job=null}
    return
  }
  const animal=animalAt(x,y,last/1000);
  if(animal){const p=animalPosition(animal,last/1000);target={x:p.x,y:p.y+3};job=()=>petPanel(animal);return}
  let i=tileAt(x,y);if(i>=0){let [px,py]=pos(i);target={x:px+13,y:py+17};let a=tool;job=()=>work(i,a)}else if(x>610&&x<677&&y>245&&y<305){target={x:638,y:296};job=()=>openGrove()}else if(x>323&&x<379&&y>184&&y<216){target={x:350,y:221};job=()=>openFeast()}else if(x>386&&x<439&&y>100&&y<144){openPier()}else if(x>83&&x<154&&y>240&&y<292){target={x:113,y:285};job=hive}else if(x>458&&x<498&&y>190&&y<231){target={x:479,y:231};job=orders}else if(x>=133&&x<=155&&y>=185&&y<=221){target={x:142,y:226};job=()=>switchRoom(true)}else if(x>527&&x<602&&y>166&&y<218){target={x:563,y:220};job=market}else if(x>529&&x<599&&y>233&&y<301){target={x:555,y:284};job=coop}else if(y>=225){target={x:Math.max(8,Math.min(712,x)),y:Math.min(356,y)};job=null}else{target=null;job=null;say('Bostana, eve veya pazar tezgâhına dokun.')}};
const moves=['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright'];
onkeydown=e=>{if($('panel').open)return;let k=e.key.toLowerCase();if(moves.includes(k)){e.preventDefault();keys.add(k);target=null;job=null}else if(trail){if(k==='Escape')travel(null);else if(k===' '&&e.target===canvas){e.preventDefault();visitStation()}}else if(indoors){if(k==='Escape')switchRoom(false)}else if('12345678'.includes(k)&&k.length===1)select(+k-1);else if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();if(e.repeat)return;let nearest=-1,d=33;farm.tiles.forEach((_,i)=>{let [x,y]=pos(i),n=Math.hypot(x+14-player.x,y+12-player.y);if(n<d){d=n;nearest=i}});if(nearest>=0)work(nearest,tool);else say('Önce bostana yaklaş.')}};onkeyup=e=>keys.delete(e.key.toLowerCase());onblur=()=>keys.clear();
function update(dt){let dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),dy=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));if(target){dx=target.x-player.x;dy=target.y-player.y;if(Math.hypot(dx,dy)<2){target=null;dx=dy=0;let f=job;job=null;f?.()}}let n=Math.hypot(dx,dy);moving=n>0;if(!n)return;let speed=target?Math.min(92*dt,n):92*dt;player.x=Math.max(indoors?16:8,Math.min(indoors?704:712,player.x+dx/n*speed));player.y=Math.max(indoors?213:220,Math.min(indoors?347:356,player.y+dy/n*speed));player.dir=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up'}
function drawPlot(i){let [x,y]=pos(i),p=farm.tiles[i];rect(x,y,28,21,'#8b7548');rect(x+1,y+1,26,19,p.stage===-2?'#b39861':p.wet?'#785439':'#aa7650');for(let j=0;j<3;j++){rect(x+4,y+4+j*5,19,2,p.stage===-2?'#a88e5c':p.wet?'#654932':'#916441');rect(x+5,y+4+j*5,14,1,p.stage===-2?'#c0a774':p.wet?'#8d6740':'#c08d5a')}if(farm.ditch)rect(x,y+19,28,2,'#6d9280');if(p.stage>=0){for(let offset of [7,18]){let xx=x+offset,yy=y+14-(offset%3);rect(xx,yy-4-p.stage*2,2,4+p.stage*2,'#4e7047');for(let k=0;k<=p.stage;k++){oval(xx-2,yy-3-k*2,3,2,k%2?'#628745':'#779a4d');oval(xx+3,yy-5-k*2,3,2,'#517c4b')}if(cropFor(p.crop).color&&p.stage===cropFor(p.crop).days){oval(xx,yy-4,2,4,cropFor(p.crop).color);rect(xx,yy-8,2,2,'#64864c')}else if(p.crop==='berry'&&p.stage===2){oval(xx,yy-3,4,3,'#ea5470');rect(xx-2,yy-4,1,1,'#ffe5a0');rect(xx+1,yy-2,1,1,'#ffe5a0');rect(xx-1,yy-6,3,1,'#478356')}else if(!cropFor(p.crop).color&&p.stage===3){oval(xx-2,yy-5,3,3,'#bc503b');rect(xx-3,yy-6,1,1,'#ffc186');oval(xx+3,yy-8,2,2,'#dd7045')}}}}
let plotsDirty=true;
const plotImage=document.createElement('canvas');
plotImage.width=plot.w*plot.cols;plotImage.height=plot.h*plot.rows;
function paintPlots(){
  if(plotsDirty){
    g=plotImage.getContext('2d');g.setTransform(1,0,0,1,-plot.x,-plot.y);
    farm.tiles.forEach((_,i)=>drawPlot(i));g=ctx;plotsDirty=false
  }
  g.drawImage(plotImage,plot.x,plot.y);
  if(hover>=0){const [x,y]=pos(hover);g.strokeStyle='#fff2bd';g.strokeRect(x+.5,y+.5,26,19)}
}
$('toVines').onclick=()=>travel('vines');$('toLight').onclick=()=>travel('light');
$('backFarm').onclick=()=>travel(null);$('trailAction').onclick=visitStation;
function frame(ms){let dt=Math.min((ms-last)/1000,.04);last=ms;update(dt);setCamera();if(trail){paintTrail(ms/1000);requestAnimationFrame(frame);return}if(indoors){drawHouseInterior(ms/1000);if(farm.island.reward)displayShells();farmer(player.x,player.y,ms/1000,moving,player.dir);requestAnimationFrame(frame);return}g.drawImage(layer,0,0);paintPlots();let t=ms/1000;for(let i=0;i<28;i++){let x=(i*83+t*(2+i%3))%720,y=104+(i*7)%17;rect(x,y,3+i%6,1,'#bfe3cc')}for(let i=0;i<3;i++){let x=(100+i*18+t*5)%720,y=48+i%2*6+Math.sin(t+i)*2;rect(x-3,y-1,3,1,'#718783');rect(x,y,2,1,'#718783');rect(x+2,y-1,3,1,'#718783')}drawFeastMap(t);mapDock(t);if($('panel').open&&!$('bay').hidden)drawBay(t);apiary(t);drawMill(t);drawBoard();gardenLife(t);if(farm.deliveries>=3)drawCat(t);if(farm.nest)oval(577,277,3,4,'#fff4d1');farmer(player.x,player.y,t,moving,player.dir);if(ms<actionUntil)sprite(icons[tool],player.x+4,player.y-13,1,palette);drawWeather(t,weather(farm.day).type);requestAnimationFrame(frame)}
if(rainy())farm.tiles.forEach(tile=>{if(tile.stage>=0)tile.wet=true});
$('grove').onclick=()=>openGrove();$('feast').onclick=()=>openFeast();$('kitchen').onclick=()=>openKitchen();$('pier').onclick=openPier;$('panel').addEventListener('close',clearCast);
hud();select(0);requestAnimationFrame(frame);
