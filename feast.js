const feastThemes=[
  {title:'Pazar kahvaltısı',favorite:'omlet'},
  {title:'Balıkçı buluşması',favorite:'bugulama'},
  {title:'Reçel günü',favorite:'recel'},
  {title:'Bostan kahvaltısı',favorite:'menemen'}
];
const ornaments=['çiçek arabası','fener kemeri','mozaik çeşme'];
function resetFeastWeek(){
  const week=1+Math.floor((farm.day-1)/7);
  if(farm.feastWeek!==week){farm.feastWeek=week;farm.shared=[]}
}
function openFeast(note=''){
  resetFeastWeek();
  const theme=feastThemes[(farm.feastWeek-1)%feastThemes.length];
  const favorite=recipes.find(r=>r.id===theme.favorite);
  const n=farm.shared.length;
  const lastDay=farm.feastWeek*7;
  const info=n===3?'Sofra tamamlandı! Yeni sofra '+(lastDay+1)+'. gün kurulacak.':
    'Son gün: '+lastDay+'. Üç porsiyon paylaş. Haftanın gözdesi '+favorite.name+' için porsiyon başına 4 akçe kazanırsın.';
  const reward=ornaments[farm.feasts];
  const prize=n===3?'':(' Sofra ödülü: 25 akçe'+(reward?' ve '+reward:'')+'.');
  const actions=n===3?[]:recipes.map(r=>[r.name+' · '+(farm.dishes[r.id]||0)+' hazır',!(farm.dishes[r.id]>0),()=>shareDish(r)]);
  actions.push(['Mutfağa git',false,()=>openKitchen()]);
  modal('Köy sofrası',(note?note+' ':'')+theme.title+' · '+n+'/3 porsiyon. '+info+prize,actions);
  const target=$('picnic');g=target.getContext('2d');
  rect(0,0,260,84,'#ffd9bf');oval(214,15,10,10,'#fff2b8');hillMini();
  rect(0,49,260,35,'#accc87');
  for(let i=0;i<27;i++)flowers(i*13%260,55+i*11%26,['#fff2b8','#ffb8bd','#bea2e5'][i%3]);
  bunting(12,10,33);
  g.save();g.translate(130,69);g.scale(2,2);picnicTable();g.restore();g=ctx
}
function hillMini(){
  poly([[0,37],[39,20],[74,37],[112,25],[143,41],[185,26],[219,33],[260,19],[260,55],[0,55]],'#a4b4b9');
  rect(0,42,260,8,'#86cece');
}
function shareDish(recipe){
  resetFeastWeek();
  if(farm.shared.length>=3||!(farm.dishes[recipe.id]>0))return openFeast();
  farm.dishes[recipe.id]--;farm.shared.push(recipe.id);
  const favorite=feastThemes[(farm.feastWeek-1)%feastThemes.length].favorite;
  let note=recipe.name+' sofraya geldi.';
  if(recipe.id===favorite){farm.coins+=4;note+=' 4 akçe kazandın.'}
  if(farm.shared.length===3){
    const decor=ornaments[farm.feasts];farm.feasts++;farm.coins+=25;
    note+=' Komşular 25 akçe verdi.'+(decor?' Çiftliğine '+decor+' eklendi.':'')
  }
  save();openFeast(note)
}
function picnicTable(){
  const cloth=['#dc8992','#fff0ca'];
  for(let i=0;i<farm.shared.length;i++){
    const x=-14+i*14,skin=['#f6c6a5','#dfaa87','#efbb9d'][i];
    oval(x,-17,4,5,skin);oval(x,-21,5,2,['#84655a','#978095','#9b7462'][i]);rect(x-2,-17,1,1,'#644e50');rect(x+1,-17,1,1,'#644e50');
    oval(x,-11,5,3,['#68a9a5','#d69bb7','#ecb773'][i])
  }
  rect(-23,-5,3,7,'#916f55');rect(20,-5,3,7,'#916f55');rect(-25,-12,50,8,'#e9b8a5');
  for(let i=0;i<10;i++)for(let j=0;j<2;j++)rect(-25+i*5,-12+j*4,5,4,cloth[(i+j)%2]);
  for(let i=0;i<3;i++){const x=-14+i*14;oval(x,-12,5,2,'#fff4db');if(i<farm.shared.length)oval(x,-13,3,2,{recel:'#c85e87',omlet:'#efbb54',menemen:'#d17459',salata:'#81965d',bugulama:'#92aeb6'}[farm.shared[i]])}
}
function drawFeastMap(t){
  g.save();g.translate(351,208);picnicTable();g.restore();
  if(farm.feasts>=1){for(let i=0;i<2;i++)oval(84+14*i,224,3,3,'#8b675a');rect(80,216,24,6,'#ce9770');for(let i=0;i<11;i++)flowers(81+i*2,217-i%3,['#ffbac5','#f9df90','#d7aee3'][i%3])}
  if(farm.feasts>=2){rect(202,221,3,17,'#947357');rect(242,221,3,17,'#947357');for(let i=0;i<8;i++){let y=216+Math.abs(i-3.5);rect(202+i*5,y,6,2,'#917559');if(i%2===0){rect(204+i*5,y+2,1,3,'#796c5d');oval(204+i*5,y+7,3,4,i%4?'#ffc76c':'#efa3a2')}}}
  if(farm.feasts>=3){oval(493,260,13,5,'#9b8fa6');oval(493,258,12,4,'#a7def0');rect(490,247,6,11,'#f2d6b3');oval(493,247,7,3,'#91b9c5');for(let i=0;i<4;i++)rect(490+i*2,244+Math.sin(t*4+i)*2,1,3,'#a9e5ed')}
}
