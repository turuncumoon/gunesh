function goFromJournal(place,open){
  $('panel').close();
  if(indoors)switchRoom(false);
  if(trail&&trail!==place)travel(null);
  if(place&&trail!==place)travel(place);
  open()
}
function findField(i,toolId){
  select(toolId);
  const [x,y]=pos(i);target={x:x+13,y:y+17};job=null;
  say(toolId===3?'Hasat hazır. Geldiğinde boşluk tuşuna bas veya kareye dokun.':'Sulama seçildi. Geldiğinde boşluk tuşuna bas veya kareye dokun.')
}
function journalJobs(){
  const rows=[];
  function add(label,place,open){rows.push([label,false,()=>goFromJournal(place,open)])}
  for(const [action,label] of [[2,'Sulama turu'],[3,'Hasat turu']]){
    const count=farm.tiles.filter(tile=>fieldTask(tile)===action).length;
    if(count)rows.push([label+' · '+count+' kare',false,()=>startFieldRound(action)])
  }
  for(const c of crops){
    const ripe=farm.tiles.map((p,i)=>p.stage>=c.days&&cropFor(p.crop).id===c.id?i:-1).filter(i=>i>=0);
    if(ripe.length)add(c.name+' · '+ripe.length+' kare hasat',null,()=>findField(ripe[0],3))
  }
  const dry=farm.tiles.findIndex(p=>p.stage>=0&&p.stage<cropFor(p.crop).days&&!p.wet);
  if(dry>=0&&!rainy())add('Bostan · sulama bekleyen fideler',null,()=>findField(dry,2));
  if(farm.nest)add('Kümes · '+farm.nest+' yumurta',null,coop);
  if(farm.comb)add('Arılık · '+farm.comb+' kavanoz bal',null,hive);
  if(farm.grove.trees.some(tree=>tree.day<=farm.day))add('Zeytinlik · hasat zamanı',null,()=>openGrove(0));
  if(settledBatch(farm.grove.press)||settledBatch(farm.grove.jar))add('Yağhane · üretim hazır',null,()=>openGrove(1));
  const ripeTree=farm.orchard.beds.findIndex(b=>b&&b.ready<=farm.day);
  if(ripeTree>=0)add('Karavan Bahçesi · olgun meyve','orchard',()=>bedPanel(ripeTree));
  if(farm.florist.ready.some(day=>day>0&&day<=farm.day))add('Çiçek tezgâhı · kesime hazır','orchard',()=>flowerStand());
  if(farm.voyage.press&&farm.voyage.press<=farm.day)add('Bağ terasları · şıra hazır','vines',()=>vineStand());
  if(farm.pottery.kiln&&farm.pottery.kiln.ready<=farm.day)add('Seramik atölyesi · fırını aç',null,()=>workshop());
  return rows
}
function openJournal(notice=''){
  const notes=farm.journalNotes,jobs=journalJobs();
  const today=notes[farm.day]?' Bugüne notun: '+notes[farm.day]+'.':'';
  modal('Çiftlik günlüğü','Gün '+farm.day+' · '+weather(farm.day).label+'. Yarın '+weather(farm.day+1).forecast+'.'+today+' '+(notice|| (jobs.length?'Bir işe dokunarak yerine git.':'Bekleyen bakım veya hazır ürün yok.')),jobs);
  $('panel').setAttribute('data-journal','');$('journalMemo').hidden=false;$('memoText').value=notes[farm.day+1]||''
}
function saveJournalNote(e){
  e.preventDefault();
  const value=$('memoText').value.trim().slice(0,140),notes=farm.journalNotes;
  if(value)notes[farm.day+1]=value;else delete notes[farm.day+1];
  for(const day of Object.keys(notes))if(+day<farm.day)delete notes[day];
  save();openJournal(value?'Yarın için notun kaydedildi.':'Yarının notu kaldırıldı.')
}
