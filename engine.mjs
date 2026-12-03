export const SIZE=5;
export const SEED=12;
export const ROCKS=Object.freeze([2,8,16,23]);
export const DEW=Object.freeze([0,9,22]);
export const START_DROPS=7;
export const newPlot=()=>({mask:1<<SEED,drops:START_DROPS,size:1});
const up=id=>id-SIZE,down=id=>id+SIZE;
export const neighbors=id=>[up(id),down(id),id%SIZE?id-1:-1,id%SIZE<SIZE-1?id+1:-1].filter(n=>n>=0&&n<SIZE*SIZE);
export const has=(s,i)=>!!(s.mask&(1<<i));
export function plantable(s,i){
 return Number.isInteger(i)&&i>=0&&i<SIZE*SIZE&&s.drops>0&&!ROCKS.includes(i)&&!has(s,i)&&neighbors(i).some(n=>has(s,n));
}
export function grow(s,i){
 if(!plantable(s,i)) return s;
 return {mask:s.mask|(1<<i),drops:s.drops-1+(DEW.includes(i)?2:0),size:s.size+1};
}
export const options=s=>Array.from({length:SIZE*SIZE},(_,i)=>i).filter(i=>plantable(s,i));
