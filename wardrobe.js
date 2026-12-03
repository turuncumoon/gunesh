const fabrics=[
  {name:'Leylak',shade:'#744b90',body:'#9463ae',fold:'#b98bdc',light:'#dab2ee'},
  {name:'Deniz köpüğü',shade:'#346f77',body:'#4d9996',fold:'#74b7aa',light:'#b5dcc2'},
  {name:'Gül kurusu',shade:'#944f68',body:'#bd7181',fold:'#d998a0',light:'#f4c1bc'}
];
const hems=['İnci','Papatya','Dalga'];
function hemArt(x,pattern){
  for(let j=-6;j<=6;j+=4){
    if(pattern===1){rect(x+j,-9,1,3,'#fff3d6');rect(x+j-1,-8,3,1,'#fff3d6');rect(x+j,-8,1,1,'#f6b864')}
    else if(pattern===2){rect(x+j,-8,2,1,'#f6efe0');rect(x+j+2,-7,2,1,'#d6edf0')}
    else{rect(x+j,-6,2,1,'#e8c5dd');rect(x+j,-7,1,1,'#f6d8a6')}
  }
}
function wardrobe(color=farm.outfit.color,hem=farm.outfit.hem,dir='down'){
  const choice={color,hem};
  modal('Gardırop',fabrics[color].name+' elbise · '+hems[hem]+' işlemesi',[
    ['Kumaşı değiştir',false,()=>wardrobe((color+1)%fabrics.length,hem,dir)],
    ['İşlemeyi değiştir',false,()=>wardrobe(color,(hem+1)%hems.length,dir)],
    ['Aynada dön',false,()=>{const sides=['down','right','up','left'];wardrobe(color,hem,sides[(sides.indexOf(dir)+1)%4])}],
    ['Giy',false,()=>{farm.outfit=choice;save();$('panel').close();say('Üzerinde '+fabrics[color].name.toLocaleLowerCase('tr')+' elbisen var.')}]
  ]);
  const prior=g;g=$('mirror').getContext('2d');rect(0,0,96,56,'#efd8c1');
  oval(48,28,30,27,'#b58e78');oval(48,28,28,25,'#c8ddd5');
  farmer(48,47,0,false,dir,choice);g=prior
}
function paintWardrobe(){
  rect(8,120,35,68,'#9a705f');rect(10,121,31,64,'#c39a7e');
  rect(12,125,12,53,'#b08c79');rect(27,125,11,53,'#b08c79');
  rect(14,127,8,46,'#bdd3c9');rect(20,150,2,3,'#ffe0a1');rect(28,150,2,3,'#ffe0a1');
  rect(6,117,39,5,'#ab806b');rect(10,188,3,4,'#836457');rect(37,188,3,4,'#836457')
}
