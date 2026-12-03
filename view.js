const $=id=>document.getElementById(id);
const columns='ABCDE';
let plant=newPlot(),past=[],last=-1;
const points=Array.from({length:25},(_,i)=>{
 const b=document.createElement('button');b.className='tile';b.type='button';
 b.addEventListener('click',()=>{
   const grown=grow(plant,i);
   if(grown===plant){say(plant.drops?'Grow into outlined soil beside a leaf.':'No water left. Undo or reset to try another route.');return;}
   past.push({plant,last}); plant=grown; last=i; render();
   say(DEW.includes(i)?'Dew collected. '+plant.drops+' water left.':plant.size+' leaves. '+plant.drops+' water left.');
   if(!options(plant).length)say(plant.size===14?'Full canopy: all 14 leaves.':'Canopy finished at '+plant.size+' leaves. Undo or reset to try for more.');
 });
 return b;
});
$('board').append(...points);
const say=s=>{$('status').textContent=s};
function render(){
 const {size,drops}=plant;
 $('water').textContent=drops; $('size').textContent=size;
 $('bar').style.width=(size/14*100)+'%';
 $('undo').disabled=!past.length;
 for(const [i,b] of points.entries()){
   const leaf=has(plant,i),rock=ROCKS.includes(i),dew=DEW.includes(i),ok=plantable(plant,i);
   const type=leaf?(i===SEED?'seed leaf':'leaf'):rock?'stone':dew?'dew':'soil';
   b.className='tile '+(leaf?'leaf':type)+(ok?' grow':'')+(last===i?' latest':'');
   b.textContent=leaf?(i===SEED?'✦':'❋'):rock?'◆':dew?'✧':'·';
   b.setAttribute('aria-label',columns[i%SIZE]+(Math.floor(i/SIZE)+1)+', '+type+(ok?', can grow here':''));
   b.setAttribute('aria-disabled',String(!ok));
 }
}
$('undo').addEventListener('click',()=>{if(past.length){({plant,last}=past.pop());render();say('Last growth undone. '+plant.drops+' water left.');if($('undo').disabled)points[options(plant)[0]]?.focus();}});
$('reset').addEventListener('click',()=>{plant=newPlot();past=[];last=-1;render();say('New seed ready.');points[options(plant)[0]]?.focus();});
render();
