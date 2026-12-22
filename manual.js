const $ = s => document.querySelector(s);
const weeks = ['Entre bastidores','El sonido de las olas','A contrarreloj','En el aire','Las calles hablan'];
const num = n=>String(n).padStart(2,'0');
const normalize = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const dialog=$('#sheet'), search=$('#find');
let week=1,current=0,visible=[];
function filter(n){
  week=n;
  search.value='';
  render();
}
for(let n=0;n<=5;n++){
  const b=document.createElement('button');
  b.innerHTML=n?'<span>Semana </span>'+n:'Todos';
  b.ariaLabel=n?'Semana '+n:'Todos los casos';
  b.onclick=()=>filter(n);
  $('.filters').append(b);
}
function render(){
  const q=normalize(search.value).replace(/^caso\s*/,'');
  if(search.value)week=0;
  document.querySelectorAll('.filters button').forEach((b,n)=>b.setAttribute('aria-pressed',n===week));
  visible=casos.map((_,i)=>i).filter(i=>week?Math.floor(i/5)===week-1:!q||(/^\d+$/.test(q)?i+1===Number(q):normalize(casos[i][0]).includes(q)));
  $('#results').textContent=week?'Semana '+week+' · '+weeks[week-1]+'  ·  Casos '+num(5*week-4)+' a '+num(5*week):visible.length===0?'Sin resultados. Prueba con otro título o pulsa «Todos».':visible.length===1?'1 caso encontrado':visible.length+' casos';
  $('#grid').replaceChildren();
  for(const i of visible){
    const b=document.createElement('button');
    b.innerHTML='<img loading="lazy" alt="" src="img/'+(i+1)+'.webp"><span class="label">Caso '+num(i+1)+'</span><span class="name">'+casos[i][0]+'</span><span class="page">Págs. '+(9+i*4)+'–'+(12+i*4)+'<b aria-hidden="true">→</b></span>';
    b.onclick=()=>show(i);
    $('#grid').append(b);
  }
}
function show(i){
  current=i;
  const [title,skill,lead,a,b,c]=casos[i];
  $('#meta').textContent='Caso '+num(i+1)+'   ·   Págs. '+(9+i*4)+'–'+(12+i*4);
  $('#body').innerHTML='<h2 id="caseTitle">'+title+'</h2><strong>'+skill+'</strong><p>'+lead+'</p>'+
    ['Pista 1 · Para empezar','Pista 2 · Si necesita ayuda','Cómo saber si lo ha entendido'].map((h,j)=>'<details><summary>'+h+'</summary><p>'+[a,b,c][j]+'</p></details>').join('');
  $('#prev').disabled=!i;
  $('#next').disabled=i===24;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}};
$('#prev').onclick=()=>show(current-1);
$('#next').onclick=()=>show(current+1);
search.oninput=render;
render();
