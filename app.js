const $=s=>document.querySelector(s),W=n=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width=1000';
const norm=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');
console.log('%cЛЕТА','color:#b01212;font-size:40px');
console.log('Ты открыл консоль. Подсказка: статья удалена 03.02.1998 в 04:50. Игра смотрит на твои часы. Переведи дату и время в системе раньше этого момента и нажми «Архив прессы».');
async function dec(blob,ans){const b=Uint8Array.from(atob(blob),c=>c.charCodeAt(0)),km=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(ans)),'PBKDF2',false,['deriveKey']),
 k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b.slice(0,16),iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 try{return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(16,28)},k,b.slice(28))))}catch(e){return null}}
let P=[D.s0],A=[];
const save=()=>{try{localStorage.lete2=JSON.stringify(A)}catch(e){}};
function draw(){
 const l=P[P.length-1];
 $('#docs').innerHTML=P.map(x=>x.doc||x.end).map(d=>'<div class="s">'+d+'</div>').join('');
 document.querySelectorAll('img[data-f]').forEach(i=>{i.src=W(i.dataset.f);i.onerror=()=>{i.onerror=null;i.removeAttribute('src');i.className='dead'}});
 $('#f').style.display=l.q?'block':'none';$('#q').textContent=l.q||'';
 const b=$('#art');if(b)b.onclick=async()=>{const d=new Date(),k=x=>x[0]*1e8+x[1]*1e6+x[2]*1e4+x[3]*100+x[4];
  if(k([d.getFullYear(),d.getMonth()+1,d.getDate(),d.getHours(),d.getMinutes()])>=k([1998,2,3,4,50])){$('#artbox').innerHTML='<p class="d">Страница удалена 03.02.1998 в 04:50.</p>';return}
  const j=await dec(D.art,A[3]);$('#artbox').innerHTML=j?'<div class="s">'+j.html+'</div>':'<p class="d">Нет доступа.</p>'}}
async function step(a){const n=A.length;if(n>=D.b.length)return false;const j=await dec(D.b[n],a);if(!j)return false;P.push(j);A.push(norm(a));save();return true}
async function ans(){if(await step($('#a').value)){$('#a').value='';$('#m').textContent='';draw()}else $('#m').textContent='Не то. Попытка записана.'}
$('#go').onclick=ans;$('#a').onkeydown=e=>{if(e.key==='Enter')ans()};
(async()=>{try{for(const a of JSON.parse(localStorage.lete2||'[]'))if(!await step(a))break}catch(e){}draw()})();
