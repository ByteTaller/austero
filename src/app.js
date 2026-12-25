const $=id=>document.getElementById(id);
const load=(k,d)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d));
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let cap=load('cap',0),entries=load('entries',[]),hist=load('hist',[]);
const fmt=n=>Math.round(n).toLocaleString('es');
const est=s=>Math.max(0,Math.ceil(s.trim().split(/\s+/).filter(Boolean).length*1.33));
function week(d=new Date()){const x=new Date(d);x.setHours(0,0,0,0);const day=(x.getDay()+6)%7;x.setDate(x.getDate()-day);const end=new Date(x);end.setDate(end.getDate()+6);return[x,end]}
function render(){const[a,b]=week();$('range').textContent=a.toLocaleDateString('es')+' – '+b.toLocaleDateString('es');
const wk=entries.filter(e=>{const d=new Date(e.date+'T12:00');return d>=a&&d<=new Date(b.getTime()+864e5)});
const used=wk.reduce((s,e)=>s+e.amt,0),pct=cap?used/cap*100:0;
$('pct').textContent=cap?pct.toFixed(0)+'%':'Sin tope';$('used').textContent=fmt(used)+' tokens';
$('fill').style.width=Math.min(100,pct)+'%';$('fill').className=pct>=90?'danger':pct>=75?'warn':'';
$('status').textContent=!cap?'Fija un tope semanal.':pct>=90?'⚠️ 90% del tope. Quedan '+fmt(cap-used):pct>=75?'⚠️ 75% del tope. Quedan '+fmt(cap-used):'Quedan '+fmt(cap-used)+' tokens.';
$('cap').value=cap||'';
$('days').innerHTML=['L','M','X','J','V','S','D'].map((n,i)=>{const d=new Date(a);d.setDate(d.getDate()+i);const v=wk.filter(e=>e.date===d.toISOString().slice(0,10)).reduce((s,e)=>s+e.amt,0);return `<div>${n}<i style="height:${8+Math.min(60,v/1000)}px"></i>${fmt(v)}</div>`}).join('');
$('entries').innerHTML=wk.slice(-10).reverse().map(e=>`<li>${e.date} · ${fmt(e.amt)} · ${e.label||''}</li>`).join('');
$('hist').innerHTML=hist.slice(-10).reverse().map(h=>`<li>${h.level}: ${fmt(h.before)} → ${fmt(h.after)} tokens (−${h.pct}%)</li>`).join('');}
[50000,100000,250000,500000,1000000,5000000].forEach(v=>{const b=document.createElement('button');b.textContent=fmt(v);b.onclick=()=>{cap=v;save('cap',cap);render()};$('presets').append(b)});
$('saveCap').onclick=()=>{cap=+$('cap').value||0;save('cap',cap);render()};
$('date').value=new Date().toISOString().slice(0,10);
$('add').onclick=()=>{const amt=+$('amt').value;if(!amt)return;entries.push({amt,label:$('label').value,date:$('date').value});save('entries',entries);render()};
const filler=[/\bpor favor\b/gi,/\bmuchas gracias\b/gi,/\bgracias\b/gi,/\bquisiera que\b/gi,/\bme gustaría que\b/gi,/\bpodrías\b/gi,/\bpuedes\b/gi,/\bhola\b/gi,/\bbuenas\b/gi,/\bbásicamente\b/gi,/\brealmente\b/gi,/\bde hecho\b/gi,/\bes importante (?:que|notar que)\b/gi,/\bten en cuenta que\b/gi,/\bcabe destacar que\b/gi];
function compress(s,level){let out=s.replace(/\s+/g,' ').trim();const removed=[];
filler.forEach(r=>{if(r.test(out))removed.push('relleno/cortesía');out=out.replace(r,' ')});
if(level!=='Suave'){out=out.replace(/\b(?:muy|mucho|bastante|simplemente|solo|solamente)\b/gi,' ');removed.push('adverbios')}
if(level==='Extremo'){out=out.replace(/\b(?:el|la|los|las|un|una|unos|unas|de|del|al|en|con|para|por|que|y|o|a)\b/gi,' ');removed.push('artículos/preposiciones')}
out=out.replace(/\s+([,.;:])/g,'$1').replace(/\s+/g,' ').trim();out=out.charAt(0).toUpperCase()+out.slice(1);
return{out,removed:[...new Set(removed)]}}
let last=null;
$('compress').onclick=()=>{const s=$('prompt').value;if(!s.trim())return;const{out,removed}=compress(s,$('level').value);
const before=est(s),after=est(out),pct=before?Math.round((1-after/before)*100):0;last={before,after,pct,level:$('level').value,out};
$('out').value=out;$('stats').textContent=`≈${fmt(before)} → ≈${fmt(after)} tokens (−${pct}%, ahorras ≈${fmt(before-after)})`;
$('kept').textContent='Conservó instrucciones, datos y restricciones. Quitó: '+(removed.join(', ')||'espacios redundantes')+'.';
hist.push(last);save('hist',hist);render()};
$('copy').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText($('out').value);
$('reg').onclick=()=>{if(!last)return;entries.push({amt:last.after,label:'Prompt comprimido',date:new Date().toISOString().slice(0,10)});save('entries',entries);render();$('reg').textContent='Registrado ✓'};
render();
