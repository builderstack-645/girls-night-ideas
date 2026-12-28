'use strict';
(function(){
 const input=document.getElementById('start-time'),reset=document.getElementById('reset-time'),summary=document.getElementById('time-summary');
 if(!input||!reset||!summary)return;
 const rows=[...document.querySelectorAll('.timeline li[data-start][data-end]')].map(r=>({row:r,a:Number(r.dataset.start),b:Number(r.dataset.end)}));
 if(rows.length!==5||rows[0].a!==0||rows.at(-1).b!==120||rows.some((r,i)=>!Number.isInteger(r.a)||!Number.isInteger(r.b)||r.a<0||r.b<=r.a||(i>0&&rows[i-1].b!==r.a)))return;
 function parse(value){if(typeof value!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))return null;const [h,m]=value.split(':').map(Number);return h*60+m}
 function clock(minutes){const day=Math.floor(minutes/1440),value=minutes%1440,h=Math.floor(value/60),m=value%60;return {label:(h%12||12)+':'+String(m).padStart(2,'0')+' '+(h<12?'AM':'PM')+(day?' (next day)':''),machine:String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')}}
 function setTime(el,minute){const value=clock(minute);el.textContent=value.label;el.setAttribute('datetime',value.machine)}
 function render(){
  const start=parse(input.value);
  if(start===null){summary.textContent='Choose a valid start time. Previous schedule retained.';input.setAttribute('aria-invalid','true');return;}
  input.removeAttribute('aria-invalid');
  for(const {row,a,b} of rows){setTime(row.querySelector('.clock-start'),start+a);setTime(row.querySelector('.clock-end'),start+b)}
  summary.textContent=clock(start).label+' – '+clock(start+120).label+' · 120 minutes';
 }
 input.disabled=false;reset.disabled=false;input.addEventListener('input',render);input.addEventListener('change',render);reset.addEventListener('click',()=>{input.value='19:00';render()});render();
})();
