const shoreSpots=[{x:231,y:263,name:'Yassı kaya'},{x:392,y:309,name:'Kum dili'},{x:518,y:243,name:'Gelgit havuzu'}];
const finds=[
  ['Pembe yelpaze','#f7adb1'],['Turkuaz deniz camı','#85d9cb'],['Mor sarmal','#c7a0d8'],
  ['Altın tarak kabuğu','#f7c775'],['Lacivert çini parçası','#889fcf'],['Beyaz sedef','#fff0cf']
];
function boatPanel(){
  const s=farm.island,repeat=s.day===farm.day,first=s.day===0;
  const ready=repeat||(farm.voyage.lit===farm.day&&(first||farm.voyage.juice>0));
  const note=repeat?'Bugünkü sefer açık. Adaya tekrar binebilirsin.':first?
    'Kaptan ilk yolculuğu ikram ediyor. Bugün deniz fenerini yakarak yolu aç.':
    'Bugünün fenerini yak ve bağdan bir şişe şıra getir. Dönüş ve aynı gün tekrar biniş ücretsiz.';
  modal('Sedef Adası seferi',note,[
    [repeat?'Adaya dön':first?'Ücretsiz ilk sefer':'Denize açıl · 1 şişe şıra',!ready,()=>{
      if(!repeat){if(!first)farm.voyage.juice--;s.day=farm.day;s.spots=[];save()}
      $('panel').close();travel('island')
    }],['Ada defteri',false,islandBook],
    ['Fenere git',false,()=>{$('panel').close();travel('light')}]
  ])
}
function islandBook(){
  const s=farm.island;
  const log=finds.map(([name],i)=>s.album.includes(i)?name:'?').join(' · ');
  const actions=[];
  if(trail==='island'){
    shoreSpots.forEach((p,i)=>actions.push([p.name,s.spots.includes(i),()=>{$('panel').close();approachShore(i)}]))
  }else actions.push(['Sefer bilgisi',false,boatPanel]);
  modal('Ada defteri',s.album.length+'/6 keşif. '+log+'. '+(s.reward?'Sedef koleksiyonun evde sergileniyor.':'Altı parçayı bulunca evine bir sergi rafı eklenir.'),actions)
}
function approachShore(i){
  const p=shoreSpots[i];target={x:p.x,y:p.y+6};job=()=>{
    const s=farm.island;if(s.spots.includes(i)){say('Bu noktayı bugün aradın.');return}
    // Prefer an unseen piece, then rotate the daily find after the album is full.
    const start=(farm.day+i*2)%finds.length;
    let item=start;
    for(let k=0;k<finds.length;k++){const j=(start+k)%finds.length;if(!s.album.includes(j)){item=j;break}}
    s.spots.push(i);if(!s.album.includes(item))s.album.push(item);
    const complete=!s.reward&&s.album.length===finds.length;
    if(complete)s.reward=true;
    farm.coins+=3;save();say(finds[item][0]+' buldun! +3 akçe. '+(complete?'Sedef rafın evinde hazır.':s.album.length+'/6 keşif.'))
  }
}
function searchShore(x,y){
  const i=shoreSpots.findIndex(p=>Math.hypot(x-p.x,y-p.y)<18);
  if(i<0)return false;
  approachShore(i);return true
}
function shellIcon(x,y,color){
  oval(x,y,6,3,color);oval(x,y-2,4,3,color);rect(x-1,y+2,3,2,'#f2dfbb');
  rect(x-3,y-2,1,3,'#ffefcd');rect(x,y-4,1,4,'#ffefcd');rect(x+3,y-2,1,3,'#ffefcd')
}
function displayShells(){
  rect(417,113,70,5,'#9a705b');finds.forEach((f,i)=>shellIcon(423+i*11,109,f[1]))
}
function islandScenery(){
  if(scenery.has('island'))return scenery.get('island');
  const art=document.createElement('canvas');art.width=720;art.height=360;
  const prior=g;g=art.getContext('2d');
  const skyTint=g.createLinearGradient(0,0,0,150);skyTint.addColorStop(0,'#a6cde1');skyTint.addColorStop(1,'#ffdec3');rect(0,0,720,360,skyTint);
  oval(505,65,18,18,'#fff0c7');hill(120,11,'#aaaac1',4);hill(135,8,'#87a7ac',1);
  rect(0,143,720,217,'#67bfc2');for(let i=0;i<600;i++)rect(i*97%720,149+i*23%95,2+i%7,1,'#b0dad0');
  const coast=[];for(let x=0;x<=720;x+=4)coast.push([x,222+Math.round(10*Math.sin(x/83)+5*Math.cos(x/25))]);
  for(const [offset,color] of [[-6,'#c2e5d6'],[-2,'#ffeed2'],[2,'#ebc79b']])poly([...coast.map(([x,y])=>[x,y+offset]),[720,360],[0,360]],color);
  for(let i=0;i<1800;i++)rect(i*113%720,242+i*31%118,1+i%2,1,['#edc190','#f5d9ae','#dbb58e'][i%3]);
  for(const x of [60,125,596,660]){const y=195+x%12;poly([[x-24,y+16],[x-18,y],[x-4,y-13],[x+14,y-9],[x+26,y+15]],'#8b94a2');poly([[x-18,y],[x-4,y-13],[x+14,y-9],[x+4,y+2]],'#c7bfba')}
  oval(518,243,24,7,'#bbac96');oval(518,242,20,5,'#81c3be');oval(230,265,16,4,'#b19e9a');oval(227,263,12,3,'#d3c2ad');
  for(let i=0;i<25;i++)flowers((i*43)%720,337+i%14,['#efacbc','#fff0bd','#d4b1d3'][i%3]);
  for(let i=0;i<6;i++){const x=333+i*4,y=215+i*3;rect(x,y,18,4,'#ba8c67');rect(x,y,17,1,'#ead1a0')}
  g=prior;scenery.set('island',art);return art
}
function drawIsland(t){
  g.drawImage(islandScenery(),0,0);
  const y=211+Math.round(Math.sin(t*2));oval(325,y,14,4,'#8e695c');oval(325,y-2,12,2,'#ffdf9f');rect(325,y-21,1,19,'#97745b');poly([[324,y-19],[312,y-5],[324,y-5]],'#f29597');
  shoreSpots.forEach((p,i)=>{if(farm.island.spots.includes(i))return;
    const lift=Math.round(Math.sin(t*3+i)*2);rect(p.x-3,p.y-8+lift,7,1,'#fff9d2');rect(p.x,p.y-11+lift,1,7,'#fff9d2')
  });
  farmer(player.x,player.y,t,moving,player.dir)
}
