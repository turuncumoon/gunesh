const potteryShapes=['Kâse','Testi','Çini tabak'];
const potteryGlazes=[
  {name:'Ege mavisi',color:'#729bb9',ink:'#eaf0df',motif:0},
  {name:'Zeytin dalı',color:'#93ae85',ink:'#446f61',motif:1},
  {name:'Sedef dalgası',color:'#cca5bd',ink:'#fff1c9',motif:2}
];
function potName(p){return potteryShapes[p.shape]+' · '+potteryGlazes[p.glaze].name}
function workshop(note=''){
  const p=farm.pottery,k=p.kiln;
  const actions=[];
  if(!k)for(let i=0;i<potteryShapes.length;i++)
    actions.push([potteryShapes[i]+' şekillendir',p.clay<2,()=>chooseGlaze(i,0)]);
  else actions.push(['Fırını aç',farm.day<k.ready,()=>{
    if(!p.kiln||farm.day<k.ready)return;
    const piece={shape:k.shape,glaze:k.glaze};
    if(!p.collection.some(q=>q.shape===piece.shape&&q.glaze===piece.glaze))p.collection.push(piece);
    p.display=piece;p.kiln=null;save();workshop(potName(piece)+' evindeki sehpada.')
  }]);
  if(p.collection.length)actions.push(['Eserlerim · '+p.collection.length+'/9',false,potteryGallery]);
  const message=k?potName(k)+' fırında. '+k.ready+'. gün açabilirsin.':'Bir eser için 2 kil gerekir. Ada kıyısındaki her keşiften 1 kil çıkar.';
  modal('Seramik atölyesi',(note?note+' ':'')+p.clay+' kilin var. '+message,actions);
  drawWheel(k||p.display||{shape:0,glaze:0})
}
function chooseGlaze(shape,glaze){
  const p=farm.pottery;
  const actions=potteryGlazes.map((v,i)=>[v.name+(i===2&&!farm.island.album.length?' · adada bir keşif yap':''),i===glaze||(i===2&&!farm.island.album.length),()=>chooseGlaze(shape,i)]);
  actions.push(['Fırına ver · 2 kil',p.clay<2||!!p.kiln,()=>{
    if(p.clay<2||p.kiln||(glaze===2&&!farm.island.album.length))return;
    p.clay-=2;p.kiln={shape,glaze,ready:farm.day+1};save();workshop('Fırın yakıldı.')
  }],['Şekli değiştir',false,()=>workshop()]);
  const piece={shape,glaze};
  modal('Seramik atölyesi',potName(piece)+'. Deseni tezgâhta dene. Fırınlama bir gece sürer.',actions);drawWheel(piece)
}
function potteryGallery(){
  const p=farm.pottery;
  modal('Seramik atölyesi','Evde sergilemek istediğin eseri seç.',p.collection.map(piece=>[potName(piece),false,()=>{
    p.display=piece;save();workshop('Sergilenen eser değişti.')
  }]).concat([['Tezgâha dön',false,()=>workshop()]]));drawWheel(p.display||p.collection[0])
}
function ceramic(x,y,p,scale){
  const v=potteryGlazes[p.glaze];g.save();g.translate(x,y);g.scale(scale,scale);
  if(p.shape===0){
    poly([[-13,-11],[13,-11],[10,-4],[4,0],[-4,0],[-10,-4]],v.color);oval(0,-11,13,3,'#577783');oval(0,-12,11,2,'#f3dcc2')
  }else if(p.shape===1){
    oval(7,-10,5,6,v.color);oval(7,-10,3,4,'#c39677');oval(0,-7,8,8,v.color);
    rect(-4,-18,8,11,v.color);oval(0,-18,5,2,'#557582');rect(-3,-17,6,1,'#edd8bd')
  }else{oval(0,-8,12,10,v.color);oval(0,-8,9,7,'#f8e4cb');oval(0,-8,7,5,v.color)}
  for(let j=-1;j<=1;j++){
    const xx=j*4;rect(xx,-7,2,1,v.ink);
    if(v.motif===0)rect(xx+1,-8,1,3,v.ink);
    if(v.motif===1)rect(xx+1,-9,2,2,v.ink);
    if(v.motif===2)rect(xx+2,-8,2,1,v.ink)
  }
  g.restore()
}
function drawWheel(piece){
  g=$('wheel').getContext('2d');rect(0,0,220,76,'#efcfac');rect(0,49,220,27,'#c39677');
  rect(12,11,44,30,'#a77e65');rect(15,14,38,24,'#b5dcd8');rect(15,31,38,7,'#84bbc2');rect(32,14,3,24,'#fff1cf');
  rect(153,25,57,3,'#aa795e');for(let i=0;i<3;i++){rect(158+i*16,16,11,9,potteryGlazes[i].color);rect(157+i*16,14,13,3,'#ae7b65')}
  oval(108,66,39,4,'#ac8069');rect(101,54,13,10,'#a47c67');oval(108,54,26,5,'#af9583');oval(108,52,27,4,'#e3c8ac');
  ceramic(108,51,piece,2);g=ctx
}
function displayCeramic(){
  if(!farm.pottery.display)return;
  rect(71,170,45,5,'#ad8064');rect(74,175,4,13,'#976950');rect(109,175,4,13,'#976950');ceramic(93,170,farm.pottery.display,1.2)
}
