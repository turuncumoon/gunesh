const vegetables=[
  {id:'pepper',name:'Biber',seed:'pepperSeeds',stock:'peppers',days:3,buy:3,sell:5,color:'#e57b49'},
  {id:'cucumber',name:'Salatalık',seed:'cucumberSeeds',stock:'cucumbers',days:2,buy:2,sell:3,color:'#649858'},
  {id:'aubergine',name:'Patlıcan',seed:'aubergineSeeds',stock:'aubergines',days:4,buy:4,sell:7,color:'#89608f'},
  {id:'carrot',name:'Havuç',seed:'carrotSeeds',stock:'carrots',days:2,buy:2,sell:4,color:'#ed974b'},
  {id:'radish',name:'Turp',seed:'radishSeeds',stock:'radishes',days:2,buy:2,sell:3,color:'#dd6984'},
  {id:'squash',name:'Kabak',seed:'squashSeeds',stock:'squashes',days:3,buy:3,sell:5,color:'#84aa66'},
  {id:'corn',name:'Mısır',seed:'cornSeeds',stock:'corn',days:4,buy:4,sell:7,color:'#e7b64d'}
];
const crops=[
  {id:'tomato',name:'Domates',seed:'seeds',stock:'fruit',days:3,buy:2,sell:4},
  {id:'berry',name:'Çilek',seed:'berrySeeds',stock:'berries',days:2,buy:3,sell:3},...vegetables
];
const seedTools=[null,crops[0],null,null,...crops.slice(1)];
function cropFor(id){return crops.find(c=>c.id===id)||crops[0]}
const varieties=[
  {name:'İncir',days:3,color:'#aa739f',leaf:'#82ad75',price:5},
  {name:'Limon',days:2,color:'#ffdb6d',leaf:'#82ae69',price:4},
  {name:'Nar',days:4,color:'#ed7a81',leaf:'#78a47d',price:7},
  {name:'Şeftali',days:3,color:'#ffa98c',leaf:'#97b37a',price:6},
  {name:'Mandalina',days:3,color:'#ff9b43',leaf:'#67996d',price:6},
  {name:'Armut',days:3,color:'#d8ce6a',leaf:'#85ab74',price:5},
  {name:'Kayısı',days:2,color:'#f6b176',leaf:'#93b576',price:4},
  {name:'Kiraz',days:4,color:'#bf3956',leaf:'#71a17b',price:8}
];
function bedPosition(i){if(i>=8)return {x:i%2?616:90,y:i<10?254:318};return {x:203+i%4*100,y:254+Math.floor(i/4)*64}}
function fruitValue(){return farm.orchard.basket.reduce((sum,n,i)=>sum+n*varieties[i].price,0)}
function orchardList(){
  modal('Karavan bahçesi','Bir dikim yeri seç. Her türün ilk fidanı hediye, sonraki fidanları 8 akçe.',farm.orchard.beds.map((bed,i)=>[
    (i+1)+'. yer · '+(bed?varieties[bed.kind].name:'Boş'),false,()=>bedPanel(i)
  ]).concat([['Çiçek tezgâhı',false,()=>flowerStand()]]))
}
function bedPanel(i){
  const o=farm.orchard,bed=o.beds[i];
  if(!bed){
    modal('Fidan dik · '+(i+1)+'. yer','Türü seçtiğinde fidan bu alana dikilir.',varieties.map((v,k)=>{
      const free=!o.used[k];
      return [v.name+' · '+(free?'hediye':'8 akçe')+' · '+v.days+' gece',!free&&farm.coins<8,()=>{
        if(o.beds[i]||(!free&&farm.coins<8))return;
        if(!free)farm.coins-=8;o.used[k]=true;o.beds[i]={kind:k,planted:farm.day,ready:farm.day+v.days};save();bedPanel(i)
      }]
    }));return
  }
  const v=varieties[bed.kind],ripe=bed.ready<=farm.day;
  modal(v.name+' ağacı',ripe?'Meyveler olgunlaştı.':bed.ready+'. gün meyveler toplanabilir.',[
    ['Üç meyve topla',!ripe,()=>{if(bed.ready>farm.day)return;o.basket[bed.kind]+=3;bed.ready=farm.day+v.days;save();bedPanel(i)}],
    ['Dikim yerleri',false,orchardList]
  ])
}
function orchardTap(x,y){
  if(x>=139&&x<=187&&y>=187&&y<=222){target={x:164,y:225};job=()=>flowerStand();return true}
  const i=farm.orchard.beds.findIndex((bed,i)=>{const p=bedPosition(i);return Math.abs(x-p.x)<=28&&y>=p.y-(bed?36:13)&&y<=p.y+9});
  if(i<0)return false;
  const p=bedPosition(i);target={x:p.x+15,y:p.y+4};job=()=>bedPanel(i);return true
}
function paintCaravan(){
  const x=95,y=203;g.save();g.translate(x,y);
  oval(2,2,50,7,'#8aa879');rect(-39,-34,79,31,'#fff0cc');rect(-34,-39,68,7,'#fae0b7');rect(-41,-19,82,16,'#8ccac0');rect(-41,-19,82,3,'#edac9b');rect(-38,-4,77,3,'#927e74');
  for(const n of [-26,24]){oval(n,0,6,6,'#675e65');oval(n,0,3,3,'#ddd6c2')}
  rect(-29,-31,20,12,'#6da9b4');rect(-28,-31,2,12,'#ffdfbb');rect(-19,-31,2,12,'#fff2cd');
  rect(11,-32,15,27,'#e3ae95');rect(13,-29,11,9,'#95c3c0');rect(22,-15,2,2,'#85685a');
  for(let i=0;i<7;i++)rect(-38+i*7,-35,7,5,i%2?'#ffe5ba':'#e39c94');
  g.restore();bunting(143,179,8);rect(149,210,38,4,'#bd916a');rect(152,214,3,8,'#ac805d');rect(181,214,3,8,'#ac805d')
}
function orchardScene(t){
  if(!scenery.has('orchard')){
    const layer=document.createElement('canvas');layer.width=720;layer.height=360;
    const prev=g;g=layer.getContext('2d');
    const sky=g.createLinearGradient(0,0,0,175);sky.addColorStop(0,'#abd7e5');sky.addColorStop(1,'#ffe5c3');rect(0,0,720,360,sky);
    oval(505,54,15,15,'#fff2bf');hill(110,12,'#adbac7',2);hill(138,12,'#87ac9f',4);hill(166,9,'#9fc58a',1);hill(189,7,'#b8d598',3);
    for(let i=0;i<1500;i++)rect(i*83%720,201+i*31%159,2,1,'#a5c18a');
    poly([[0,227],[170,219],[720,218],[720,226],[169,232],[0,243]],'#e5c8a0');
    fence(207,209,25);paintCaravan();for(let i=0;i<45;i++)flowers(i*83%720,332+i%24,['#ffc0c9','#fff0ac','#be9fcf'][i%3]);
    g=prev;scenery.set('orchard',layer)
  }
  g.drawImage(scenery.get('orchard'),0,0);paintFlowerStand();
  farm.orchard.beds.forEach((bed,i)=>{
    const {x,y}=bedPosition(i);oval(x,y,23,8,'#a3966f');oval(x,y-1,21,6,'#c6a17a');
    if(!bed){rect(x-4,y-2,9,2,'#977658');rect(x-1,y-5,2,8,'#977658');return}
    const v=varieties[bed.kind],age=farm.day-bed.planted,h=12+Math.min(age,v.days)*4;
    rect(x-2,y-h,4,h,'#916f55');oval(x,y-h,7+h/3,5+h/4,v.leaf);oval(x-4,y-h-3,6+h/6,4,'#b1cb81');
    if(farm.day>=bed.ready)for(let j=0;j<5;j++)oval(x-9+j*4,y-h+Math.sin(j*2)*4,2,3,v.color)
  });
  farmer(player.x,player.y,t,moving,player.dir)
}
