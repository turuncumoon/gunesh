const blooms=[
  {name:'Papatya',color:'#fff4ca',days:1},
  {name:'Gelincik',color:'#f18b90',days:2},
  {name:'Menekşe',color:'#b995db',days:2}
];
function bouquetName(stems){return stems.map(k=>blooms[k].name).join(' · ')}
function flowerStand(note=''){
  const b=farm.florist,actions=[];
  blooms.forEach((f,i)=>{
    const ready=b.ready[i],grown=ready>0&&ready<=farm.day;
    actions.push([f.name+(grown?' topla':ready?' · '+ready+'. gün':' ek'),!!ready&&!grown,()=>{
      if(!b.ready[i])b.ready[i]=farm.day+f.days;
      else if(b.ready[i]<=farm.day){b.stems[i]+=3;b.ready[i]=0}
      save();flowerStand()
    }])
  });
  if(b.tied){
    const price=9+3*new Set(b.tied).size;
    actions.push(['Buketi sat · '+price+' akçe',false,()=>{
      if(!b.tied)return;farm.coins+=price;b.tied=null;save();flowerStand('Buket satıldı.')
    }],['Evdeki vazoya koy',false,()=>{
      if(!b.tied)return;b.vase=b.tied;b.tied=null;save();flowerStand('Buket evindeki pencerenin önünde.')
    }])
  }else actions.push(['Buket hazırla',b.stems.reduce((a,n)=>a+n,0)<3,()=>arrangeFlowers([])]);
  const stock=blooms.map((f,i)=>f.name+' '+b.stems[i]).join(' · ');
  modal('Çiçek tezgâhı',(note?note+' ':'')+(b.tied?'Bağlı buket: '+bouquetName(b.tied)+'. ':'')+'Kesilmiş dallar: '+stock+'. Her ekim üç dal verir.',actions)
}
function arrangeFlowers(picks){
  const b=farm.florist;
  const remaining=b.stems.slice();picks.forEach(i=>remaining[i]--);
  const actions=picks.length===3?[['Buketi bağla',false,()=>{
    if(b.tied||remaining.some(n=>n<0))return;
    picks.forEach(i=>b.stems[i]--);b.tied=picks.slice();save();flowerStand('Üç dalı kurdeleyle bağladın.')
  }]]:blooms.map((f,i)=>[f.name+' · '+remaining[i],remaining[i]<1,()=>arrangeFlowers([...picks,i])]);
  if(picks.length)actions.push(['Son dalı çıkar',false,()=>arrangeFlowers(picks.slice(0,-1))]);
  actions.push(['Tezgâha dön',false,()=>flowerStand()]);
  modal('Buket hazırla',picks.length+'/3 dal. '+(picks.length?bouquetName(picks):'İlk çiçeğini seç.'),actions)
}
function paintFlowerStand(){
  rect(142,207,42,4,'#c29577');
  blooms.forEach((f,i)=>{
    const x=145+i*14,day=farm.florist.ready[i];
    rect(x,199,9,8,'#d89d81');rect(x-1,198,11,3,'#ebb798');
    if(day){for(let j=0;j<3;j++){const xx=x+2+j*2,yy=196-j%2*2;
      rect(xx,yy,1,5,'#659761');if(day<=farm.day)flowers(xx,yy,f.color)
    }}
  })
}
function drawFlowerVase(){
  const stems=farm.florist.vase;if(!stems)return;
  for(let i=0;i<3;i++){const x=145+i*4,y=105-i%2*5;
    poly([[151,117],[x,y],[x+1,y],[153,117]],'#6e9468');flowers(x,y,blooms[stems[i]].color)}
  oval(152,117,6,4,'#739fa8');rect(148,112,8,4,'#93bec0');rect(149,116,2,3,'#badad1')
}
