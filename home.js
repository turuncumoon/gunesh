const roomPainting=new Image();
const rugStyles=[
  {name:'Ege madalyonu',colors:['#ac765f','#e1ba84','#899d80','#674f51']},
  {name:'Lavanta yıldızı',colors:['#705777','#dcaec6','#edcf9f','#514157']},
  {name:'Koy dalgası',colors:['#44797c','#a5c6ad','#e9c78e','#345b62']}
];
const rugArea={x:202,y:222,w:276,h:88};
const wovenRugs=[];
function onHomeRug(x,y){
  return x>=rugArea.x&&x<=rugArea.x+rugArea.w&&y>=rugArea.y&&y<=rugArea.y+rugArea.h
}
function weaveRug(style){
  if(wovenRugs[style])return wovenRugs[style];
  const cloth=document.createElement('canvas');cloth.width=440;cloth.height=150;
  const c=cloth.getContext('2d'),[base,petal,gold,ink]=rugStyles[style].colors;
  function bar(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function diamond(x,y,w,h,color){
    c.fillStyle=color;c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y);c.lineTo(x,y+h);c.lineTo(x-w,y);c.closePath();c.fill()
  }
  bar(0,0,440,150,ink);bar(3,3,434,144,gold);bar(6,6,428,138,base);
  for(const y of [13,137])for(let x=12;x<435;x+=13){diamond(x,y,5,4,petal);bar(x-1,y-1,2,2,ink)}
  bar(10,22,420,106,gold);bar(13,25,414,100,ink);bar(16,28,408,94,base);
  for(let x=52;x<420;x+=84){
    if(style===1){
      diamond(x,75,40,34,ink);diamond(x,75,32,28,petal);
      for(const [dx,dy] of [[-15,0],[15,0],[0,-13],[0,13]])diamond(x+dx,75+dy,12,12,gold);
      diamond(x,75,12,11,base);diamond(x,75,5,5,gold)
    }else{
      for(let i=0;i<7;i++){
        const y=71-Math.round(12*Math.sin(i*Math.PI/6));
        bar(x-39+i*12,y,13,7,ink);bar(x-39+i*12,y+7,13,4,gold);
        bar(x-39+i*12,148-y,13,5,petal)
      }
      diamond(x,96,6,4,gold)
    }
  }
  for(let y=0;y<150;y+=2)bar(0,y,440,1,'#fff2c619');
  for(let x=1;x<440;x+=3)bar(x,0,1,150,'#422e4021');
  wovenRugs[style]=cloth;return cloth
}
function selectedRug(){return rugStyles[farm.rugStyle]?farm.rugStyle:0}
function drawHomeRug(){
  const style=selectedRug();if(!style)return;
  const {x,y,w,h}=rugArea;
  g.drawImage(weaveRug(style),x,y,w,h)
}
function rugChest(style=selectedRug()){
  const chosen=selectedRug(),name=rugStyles[style].name;
  modal('Kilim sandığı',name+(chosen===style?' · Şu anda serili.':' · Oda için önizleme.'),[
    ...rugStyles.map((r,i)=>[r.name,i===style,()=>rugChest(i)]),
    ['Kilimi ser',chosen===style,()=>{farm.rugStyle=style;save();$('panel').close();say(name+' kilimi serildi.')}]
  ]);
  const c=$('rugPreview').getContext('2d'),{x,y,w,h}=rugArea;
  if(style)c.drawImage(weaveRug(style),0,0,440,150);
  else{
    const source=roomPainting.naturalWidth?roomPainting:interiorBackdrop;
    if(source){const scale=(source.naturalWidth||source.width)/720;c.drawImage(source,x*scale,y*scale,w*scale,h*scale,0,0,440,150)}
    else c.drawImage(weaveRug(0),0,0)
  }
}

// Only the silhouettes in front of a walking sprite need a second paint pass.
const floorPlushes=[
  {left:58,right:199,foot:333,points:[[59,299],[62,268],[77,246],[70,242],[83,237],[78,223],[68,214],[66,199],[73,186],[86,183],[95,188],[111,182],[137,180],[148,174],[158,173],[168,182],[168,194],[162,202],[164,219],[157,237],[164,245],[177,252],[189,270],[188,278],[197,286],[195,306],[184,319],[174,324],[152,324],[140,319],[130,328],[118,334],[102,334],[92,326],[87,317],[73,315],[63,310]]},
  {left:486,right:632,foot:327,points:[[487,289],[494,279],[490,273],[495,264],[503,261],[513,264],[516,241],[528,225],[543,217],[563,215],[583,220],[596,232],[605,252],[606,270],[616,268],[625,274],[631,284],[628,297],[620,303],[615,315],[604,321],[588,321],[579,316],[570,326],[552,328],[541,323],[535,315],[522,324],[510,323],[501,312],[493,309],[487,302]]}
];
function drawPlushForeground(){
  if(!roomPainting.naturalWidth)return;
  for(const toy of floorPlushes){
    const behind=p=>p.x+14>=toy.left&&p.x-14<=toy.right&&p.y<=toy.foot;
    if(!behind(player)&&!(farm.companion&&behind(follower)))continue;
    // Avoid painting over a second character standing in front of the same toy.
    const inFront=p=>p.x+14>=toy.left&&p.x-14<=toy.right&&p.y>toy.foot;
    if(inFront(player)||(farm.companion&&inFront(follower)))continue;
    g.save();g.beginPath();
    toy.points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    g.closePath();g.clip();g.imageSmoothingEnabled=true;
    g.drawImage(roomPainting,0,0,720,360);g.restore()
  }
}

const plushFriends=[
  {id:'bear',name:'Tarçın',kind:'Ayıcık',x:127,y:256,rx:67,ry:77,face:[79,172,90],action:'Sarıl',effect:'♥',ink:'#f094a7',note:'Yeşil fularının üstünde minik kalpler belirdi.'},
  {id:'rabbit',name:'Pamuk',kind:'Tavşan',x:608,y:139,rx:35,ry:42,face:[574,90,68],action:'Ninni söyle',effect:'♪',ink:'#c6afea',note:'Uzun kulaklarının çevresinde ninninin notaları süzülüyor.'},
  {id:'octopus',name:'Mercan',kind:'Ahtapot',x:558,y:273,rx:72,ry:55,face:[516,210,84],action:'Gıdıkla',effect:'○',ink:'#91dedf',note:'Kıvrık kollarının arasından renkli baloncuklar yükseliyor.'}
];
let plushRipple=null;
function plushAt(x,y){
  return plushFriends.find(p=>((x-p.x)/p.rx)**2+((y-p.y)/p.ry)**2<=1)
}
function plushPanel(p){
  const name=farm.plushNames?.[p.id]||p.name;
  modal(name,p.kind+' peluş · '+p.action.toLocaleLowerCase('tr')+' ya da ona bir isim seç.',[
    [p.action,false,()=>{
      $('panel').close();plushRipple={p,start:performance.now()};say(name+' · '+p.note)
    }]
  ]);
  const form=$('toyForm'),input=$('toyName');form.hidden=false;input.value=name;
  form.onsubmit=e=>{
    e.preventDefault();const value=input.value.trim();
    if(!value){input.focus();return}
    farm.plushNames??={};farm.plushNames[p.id]=value.slice(0,24);
    save();$('panel').close();say(p.kind+' peluşun yeni adı '+farm.plushNames[p.id]+'.')
  };
  if(roomPainting.naturalWidth){
    const [x,y,w]=p.face,scale=roomPainting.naturalWidth/720;
    $('portrait').getContext('2d').drawImage(roomPainting,x*scale,y*scale,w*scale,w*scale,0,0,48,48)
  }
}
function drawPlushReaction(ms){
  if(!plushRipple)return;
  const u=(ms-plushRipple.start)/1700;
  if(u>=1){plushRipple=null;return}
  const {p}=plushRipple;
  g.save();g.textAlign='center';g.font='bold 12px Georgia';g.lineWidth=2;
  for(let i=0;i<5;i++){
    const phase=u*1.3-i*.07;
    if(phase<0||phase>1)continue;
    g.globalAlpha=Math.min(1,phase*12,(1-phase)*5);
    const x=p.x+(i-2)*9+Math.sin(phase*5+i)*4,y=p.y-p.ry*.45-phase*26;
    g.strokeStyle='#655466';g.fillStyle=p.ink;
    g.strokeText(p.effect,x,y);g.fillText(p.effect,x,y)
  }
  g.restore()
}
