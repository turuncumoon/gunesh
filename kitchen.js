const recipes=[
  {id:'menemen',name:'Menemen',needs:{fruit:2,eggs:1},price:17},
  {id:'recel',name:'Ballı çilek reçeli',needs:{berries:2,honey:1},price:22},
  {id:'bugulama',name:'Domatesli balık buğulama',needs:{fish:1,fruit:1},price:24},
  {id:'omlet',name:'Köy omleti',needs:{eggs:2},price:8},
  {id:'salata',name:'Zeytinli köy salatası',needs:{fruit:1,oil:1,brine:1},price:35}
];
const ingredientNames={oil:'şişe yağ',brine:'salamura',fruit:'domates',eggs:'yumurta',berries:'çilek',honey:'bal',fish:'balık'};
function dishCount(){return Object.values(farm.dishes).reduce((sum,n)=>sum+n,0)}
function dishValue(){return recipes.reduce((sum,r)=>sum+(farm.dishes[r.id]||0)*r.price,0)}
function availableIngredient(key){return key==='fish'?basketCount():farm[key]}
function hasIngredients(recipe){return Object.entries(recipe.needs).every(([key,n])=>availableIngredient(key)>=n)}
function fishForPot(){return fishSpecies.find(f=>(farm.fishBasket[f.name]||0)>0)}
function openKitchen(note=''){
  const tried=recipes.filter(r=>farm.recipeBook[r.id]).length;
  modal('Köy mutfağı',(note?note+' ':'')+'Tarif defterin · '+tried+'/'+recipes.length+' tarif denendi. Bir tarif seç.',recipes.map(r=>[
    r.name+(hasIngredients(r)?' · hazır':''),false,()=>recipePage(r)
  ]));
  drawCounter(null)
}
function recipePage(r){
  const ingredients=Object.entries(r.needs).map(([key,n])=>{
    const have=availableIngredient(key),missing=Math.max(0,n-have);
    return n+' '+ingredientNames[key]+(missing?' ('+missing+' eksik)':' ✓')
  }).join(' · ');
  const fish=r.needs.fish&&fishForPot();
  modal('Köy mutfağı',r.name+' — '+ingredients+'. '+(fish?'Kullanılacak balık: '+fish.name+'. ':'')+'Pazarda '+r.price+' akçe. Bugüne kadar '+(farm.recipeBook[r.id]||0)+' kez pişirdin.',[
    ['Bir porsiyon pişir',!hasIngredients(r),()=>cook(r)],['Tarif defteri',false,()=>openKitchen()]
  ]);
  drawCounter(r.id)
}
function cook(r){
  if(!hasIngredients(r))return recipePage(r);
  for(const [key,n] of Object.entries(r.needs)){
    if(key==='fish')farm.fishBasket[fishForPot().name]-=n;
    else farm[key]-=n
  }
  farm.dishes[r.id]=(farm.dishes[r.id]||0)+1;farm.recipeBook[r.id]=(farm.recipeBook[r.id]||0)+1;
  save();openKitchen(r.name+' hazır! Pazar sepetine bir porsiyon eklendi.')
}
function drawCounter(dish){
  g=$('counter').getContext('2d');
  rect(0,0,240,76,'#ffdfbb');
  for(let y=0;y<52;y+=10)for(let x=0;x<240;x+=12){rect(x,y,11,9,(x/12+y/10)%2?'#ffead2':'#ffe2c7');rect(x+4,y+3,3,3,'#edc2ae')}
  rect(12,5,69,39,'#bc8567');rect(15,8,63,32,'#abe0df');oval(64,17,6,6,'#fff2ac');
  poly([[15,34],[31,24],[51,32],[68,25],[78,33],[78,40],[15,40]],'#84b59c');
  rect(44,7,3,34,'#fff1d5');rect(14,24,65,2,'#fff1d5');rect(10,41,74,4,'#c99373');
  for(let x=12;x<82;x+=7){rect(x,4,7,4,x%2?'#ed9290':'#fff3dd');oval(x+3,8,4,3,x%2?'#ed9290':'#fff3dd')}
  rect(150,24,80,3,'#a77a60');
  for(let i=0;i<5;i++){let x=154+i*15;rect(x,12,9,12,'#fff2ce');rect(x+1,15,7,7,['#df8c79','#abd1a2','#daa1b4','#e8ba6f','#87b9c0'][i]);rect(x-1,11,11,3,'#b77b61')}
  rect(0,52,240,24,'#d9a37e');rect(0,54,240,2,'#f3c19a');rect(0,71,240,2,'#be8c72');
  oval(119,61,27,4,'#b3846d');rect(138,48,17,4,'#76595a');oval(116,53,26,10,'#6b6570');oval(116,51,24,8,'#927c78');
  oval(116,50,21,6,dish==='recel'?'#bc6284':dish==='omlet'?'#ffc96e':dish==='bugulama'?'#e6bd92':'#eb946b');
  if(dish==='bugulama')littleFish(116,49,'#92bcc3',1);
  else for(let i=0;i<8;i++)oval(101+i*4,49+(i*7)%4,2,1,i%2?'#f6c384':'#9ca974');
  for(let i=0;i<3;i++){rect(107+i*8,37-i%2*3,2,5,'#fff5db');rect(109+i*8,34-i%2*3,2,3,'#fff5db')}
  for(let i=0;i<3;i++){oval(24+i*7,55-i%2*3,5,4,'#e88978');rect(22+i*7,50-i%2*3,4,2,'#799766')}
  oval(205,59,13,3,'#b7856a');rect(198,47,13,11,'#f4c26b');rect(197,45,15,3,'#cd8a71');rect(201,50,7,5,'#fff0cc');g=ctx
}
