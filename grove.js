const oilPrices=[9,12,10,14,11,13,8];
const groveTabs=['Bahçe','Yağhane','Kooperatif'];
function oilPrice(day){return oilPrices[(day-1)%oilPrices.length]}
function settledBatch(batch){return batch&&farm.day>=batch.day}
function openGrove(section=0,note=''){
  const s=farm.grove;
  const actions=[];
  function action(label,allowed,run){
    actions.push([label,!allowed,()=>{
      if(!allowed)return;
      const message=run();save();openGrove(section,message)
    }])
  }
  let info='';
  if(section===0){
    const ripe=s.trees.filter(t=>t.day<=farm.day);
    const yieldCount=ripe.reduce((sum,t)=>sum+(t.pruned?6:4),0);
    info=s.trees.length+' / 4 ağaç · '+ripe.length+' ağaç hasada hazır. ';
    info+=ripe.length?'Olgun ağaçları topladıktan iki gece sonra yeniden ürün alırsın.':'Sıradaki hasat '+Math.min(...s.trees.map(t=>t.day))+'. gün.';
    action('Zeytin topla · '+yieldCount,ripe.length>0,()=>{
      s.olives+=yieldCount;s.harvested+=yieldCount;for(const t of ripe){t.day=farm.day+2;t.pruned=false}return yieldCount+' zeytin sepette.'
    });
    action('Fidan dik · 15 akçe',s.trees.length<4&&farm.coins>=15,()=>{
      farm.coins-=15;s.trees.push({day:farm.day+3,pruned:false});return 'Fidan üç gece sonra ilk ürününü verecek.'
    });
    const growing=s.trees.filter(t=>t.day>farm.day&&!t.pruned);
    action('Büyüyen ağaçları buda',growing.length>0,()=>{
      growing.forEach(t=>t.pruned=true);return 'Budanan her ağacın sıradaki verimi 4 yerine 6 zeytin.'
    })
  }else if(section===1){
    info='Taş baskı bir gece, salamura iki gece sürer. ';
    const press=s.press,jar=s.jar;
    if(press)info+='Yağ '+press.day+'. gün hazır. ';
    if(jar)info+='Salamura '+jar.day+'. gün hazır.';
    for(const [n,bottles] of [[4,1],[8,2]]){
      if(bottles===2&&!s.large)continue;
      action(n+' zeytin sık · '+bottles+' şişe',!press&&s.olives>=n,()=>{
        s.olives-=n;s.press={day:farm.day+1,n:bottles};return 'Taş baskı başladı.'
      })
    }
    action('Yağı şişele',settledBatch(press),()=>{
      farm.oil+=press.n;s.bottled+=press.n;s.press=null;return 'Zeytinyağı kilere kaldırıldı.'
    });
    action('Salamura kur · 3 zeytin',!jar&&s.olives>=3,()=>{
      s.olives-=3;s.jar={day:farm.day+2};return 'Zeytinler küpe basıldı.'
    });
    action('Salamurayı kavanozla',settledBatch(jar),()=>{
      farm.brine++;s.jar=null;return 'Bir kavanoz salamura hazır.'
    });
    if(!s.large)action('Çift hazneli pres · 30 akçe',farm.coins>=30,()=>{
      farm.coins-=30;s.large=true;return 'Artık sekiz zeytini tek gecede sıkabilirsin.'
    })
  }else{
    const week=Math.ceil(farm.day/7),done=s.contract===week;
    info='Yağın şişesi bugün '+oilPrice(farm.day)+', yarın '+oilPrice(farm.day+1)+' akçe. Haftalık teslimat: 2 yağ + 1 salamura karşılığında 42 akçe.';
    action('Bir şişe yağ sat · '+oilPrice(farm.day)+' akçe',farm.oil>0,()=>{
      farm.oil--;farm.coins+=oilPrice(farm.day);return 'Bir şişe yağ satıldı.'
    });
    action(done?'Bu haftanın teslimatı tamam':'Kooperatife teslim et',!done&&farm.oil>=2&&farm.brine>=1,()=>{
      farm.oil-=2;farm.brine--;farm.coins+=42;s.contract=week;return 'Kooperatif teslimatın için 42 akçe ödedi.'
    });
    const badges=[['Hasatçı',s.harvested,16,10],['Yağ ustası',s.bottled,5,18]];
    for(const [label,count,goal,prize] of badges){
      const claimed=s.badges.includes(label);
      action(label+' · '+Math.min(count,goal)+'/'+goal+(claimed?' ✓':' · '+prize+' akçe'),!claimed&&count>=goal,()=>{
        s.badges.push(label);farm.coins+=prize;return label+' rozetini kazandın!'
      })
    }
  }
  const status=s.olives+' zeytin · '+farm.oil+' şişe yağ · '+farm.brine+' salamura';
  modal('Zeytinlik',(note?note+' ':'')+status+'. '+info,actions);
  const nav=$('groveNav');nav.hidden=false;nav.replaceChildren();
  groveTabs.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',String(i===section));b.onclick=()=>openGrove(i);nav.append(b)});
  drawOliveScene(section)
}
function drawOliveScene(section){
  g=$('oliveScene').getContext('2d');
  rect(0,0,240,73,'#ffdfb6');oval(203,13,8,8,'#fff5c9');
  poly([[0,35],[40,19],[85,35],[128,15],[173,34],[205,25],[240,30],[240,47],[0,47]],'#aab9b1');
  rect(0,38,240,8,'#87cdcd');rect(0,46,240,27,'#bbd994');
  for(let i=0;i<4;i++){let x=22+i*29;const tree=farm.grove.trees[i];if(!tree)continue;
    rect(x,37,3,22,'#9c7b60');oval(x+1,35,13,11,'#81ae78');oval(x-6,34,9,7,'#a1ca89');oval(x+5,29,8,6,'#b4d69b');
    if(tree.day<=farm.day)for(let j=0;j<7;j++)oval(x-8+j*3,32+(j*7)%10,1,2,'#70597a')
  }
  rect(145,28,70,32,'#fff0ce');poly([[139,29],[150,17],[209,17],[221,29]],'#d7816f');
  rect(156,40,13,20,'#699c94');oval(188,48,11,11,'#ac9b89');oval(188,48,7,7,'#c6b7a0');rect(187,35,3,16,'#947b68');
  for(let i=0;i<8;i++)flowers(9+i*30,65-i%3,['#ffaca8','#fff0b4','#d5a8cf'][i%3]);
  if(section===2){bunting(134,12,13)}g=ctx
}
