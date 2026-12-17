const follower={x:0,y:0,scene:null,facing:1,walking:false};
function chooseCompanion(id){
  if((farm.companion!==id&&!petData(id).bond)||(id==='cat'&&farm.deliveries<3))return;
  farm.companion=farm.companion===id?null:id;follower.scene=null;
  save();$('panel').close();say(petData(id).name+(farm.companion?' gezmeye hazır!':' çiftlikteki yerine döndü.'))
}
function whistleMenu(){
  modal('Hayvan çağır','Islıkla yanına çağırmak istediğin dostunu seç.',Object.keys(animalNames).map(id=>{
    const locked=id==='cat'&&farm.deliveries<3;
    return [petData(id).name+(locked?' · 3 teslimatta gelir':''),locked,()=>whistle(id)]
  }))
}
function whistle(id){
  if(id==='cat'&&farm.deliveries<3)return;
  const scene=trail||(indoors?'house':'farm');
  const alreadyHere=farm.companion===id&&follower.scene===scene;
  const start=scene==='farm'?animalPosition(id,last/1000):{x:player.x<360?player.x+65:player.x-65,y:player.y};
  farm.companion=id;
  if(!alreadyHere){
    follower.scene=null;updateFollower(0);
    follower.x=Math.max(10,Math.min(710,start.x));follower.y=start.y;
    updateFollower(0)
  }
  save();$('panel').close();say(petData(id).name+(alreadyHere?' zaten yanında.':' ıslığını duydu, yanına geliyor!'))
}
function walkBook(id){
  const visited=farm.walks[id]||[];
  const places=visited.map(place=>trails[place]?.name).filter(Boolean);
  modal(petData(id).name+' · Gezi defteri',places.length?
    'Birlikte gezdiğiniz yerler: '+places.join(', ')+'.':
    'Birlikte çiftlikten çıktığınızda ilk gezi buraya kaydedilir.',[['Hayvanıma dön',false,()=>petPanel(id)]])
}
function updateFollower(dt){
  const id=farm.companion;if(!id)return;
  const scene=trail||(indoors?'house':'farm');
  if(follower.scene!==scene){
    follower.scene=scene;follower.x=player.x-13;follower.y=player.y+2;
    if(trail){
      const visits=farm.walks[id]??=[];
      if(!visits.includes(trail)){visits.push(trail);save()}
    }
  }
  const dx=player.x-follower.x,dy=player.y-follower.y,dist=Math.hypot(dx,dy);
  follower.walking=dist>19;
  if(follower.walking){
    const amount=Math.min(dist-18,dt*115);
    follower.x+=amount*dx/dist;follower.y+=amount*dy/dist;
    if(Math.abs(dx)>2)follower.facing=Math.sign(dx)
  }
  if(trail==='pier'){
    follower.x=Math.max(112,Math.min(348,follower.x));follower.y=Math.max(210,Math.min(224,follower.y))
  }
}
function paintFollower(t){
  const id=farm.companion;if(!id)return;
  const happy=selectedAnimal===id&&t*1000<playUntil;
  const bob=follower.walking?Math.abs(Math.sin(t*11))*1.6:0;
  const p={x:follower.x,y:follower.y-bob};
  if(id==='cat')drawCat(t,p,follower.facing);
  else{
    chicken(p.x,p.y-(happy?Math.abs(Math.sin(t*8))*3:0),t,follower.facing,id==='gold');
    if(happy){rect(p.x-2,p.y-19,2,2,'#df7392');rect(p.x+1,p.y-19,2,2,'#df7392');rect(p.x-1,p.y-17,3,2,'#ed849f')}
  }
}
