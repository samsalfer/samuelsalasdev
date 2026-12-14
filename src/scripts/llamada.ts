// Cada llamada se convierte en una tarea dentro de la pantalla.
const root=document.querySelector<HTMLElement>('.demo')!;
const $=<T extends Element>(s:string)=>root.querySelector<T>(s)!;
const rows=[...root.querySelectorAll<SVGGElement>('.row')];
const lines=root.querySelectorAll('.bubble text');
const pause=$<HTMLButtonElement>('#pause');
const calls=[
  {say:['¿Podéis venir a','arreglar la caldera?'],task:'Arreglar caldera',who:'Marta'},
  {say:['¿Me cambiáis la cita','al jueves?'],task:'Cambiar cita',who:'Luis'},
  {say:['Hay que llevar a un','paciente a Rayos'],task:'Traslado a Rayos',who:'Ana'},
  {say:['¿Cómo va','mi pedido?'],task:'Pedido 143',who:'Pablo'}
];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const times=[2600,900,1500,2000,2200];
let call=0,phase=0,playing=!still,visible=false,timer=0;
let order=rows.map((_,i)=>i); // filas de arriba abajo

const place=()=>order.forEach((r,slot)=>rows[r].style.setProperty('--slot',String(slot)));
function paint(){
  const c=calls[call],row=rows[order[0]];
  root.dataset.phase=String(phase);
  const put=(state:string,text:string)=>{row.dataset.state=state;row.querySelector('.who')!.textContent=text;};
  if(phase===0)c.say.forEach((t,i)=>lines[i].textContent=t);
  if(phase===2){
    // La fila que sobra vuelve arriba, sin animar, y entra como nueva
    const next=order.pop()!,el=rows[next];
    el.style.transition='none';
    el.style.setProperty('--slot','-1');
    el.querySelector('text')!.textContent=c.task;
    el.dataset.state='new';el.querySelector('.who')!.textContent='Nueva';
    el.getBoundingClientRect();
    el.style.transition='';
    order.unshift(next);place();
  }
  if(phase===3)put('busy',c.who);
  if(phase===4)put('done','Hecha ✓');
  const [title,text]=[
    ['Suena el teléfono','Alguien deja lo que está haciendo'],
    ['Entra en tu sistema','Sin apuntarlo en un papel'],
    ['Entra en tu sistema','Sin apuntarlo en un papel'],
    ['La tiene '+c.who,'Nadie llama para preguntar'],
    ['Hecha','Queda anotado quién y cuándo']
  ][phase];
  $('#status').textContent=title;$('#who').textContent=text;
}
function schedule(){
  clearTimeout(timer);
  if(playing&&visible)timer=window.setTimeout(advance,times[phase]);
}
function advance(){
  phase=(phase+1)%times.length;
  if(!phase)call=(call+1)%calls.length;
  paint();schedule();
}
function setPlaying(on:boolean){
  playing=on;root.classList.toggle('paused',!on);
  pause.textContent=on?'❚❚':'▶';
  pause.setAttribute('aria-label',on?'Pausar la animación':'Reproducir la animación');
  schedule();
}
function ring(){
  if(still){advance();return;}
  // Cierra la tarea en curso antes de atender otra llamada
  if(phase===2||phase===3){phase=4;paint();}
  if(phase===4)call=(call+1)%calls.length;
  phase=0;paint();setPlaying(true);
}
pause.onclick=()=>setPlaying(!playing);
$<HTMLButtonElement>('#ring').onclick=ring;
$<SVGGElement>('.phone').onclick=ring;
if(still)$('#ring').textContent='Siguiente paso';
new IntersectionObserver(e=>{visible=e[e.length-1].isIntersecting;schedule();}).observe(root);
place();paint();setPlaying(playing);
