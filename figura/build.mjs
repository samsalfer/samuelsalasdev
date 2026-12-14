// Genera src/figures/llamada.svg: node figura/build.mjs
// Usa el kit de https://github.com/wheresryan22/anatomy (MIT, ver LICENSE-anatomy.txt)
import {writeFileSync} from 'node:fs';
import * as k from './iso-kit.mjs';

const W=560,H=372;
const PLATE={x:-132,y:-78,w:266,d:166,r:12},PH=9;
const MON={x:-46,w:176,y:-56,d:9,z0:24,z1:146},F=MON.y+MON.d;
const SCR={x:MON.x+6,w:MON.w-12,z0:MON.z0+9,z1:MON.z1-6};
const TEL={x:-120,y:0,w:74,d:78,r:7};

const P=k.fitProjection([...k.boxCorners(PLATE,-PH-5,0),[MON.x,F,MON.z1],[MON.x+MON.w,F,MON.z1]],W,H,{pad:12,azimuth:62});
const at=p=>k.iso(p,P);
const S=(p,s)=>k.solidSvg(p,s),L=(d,s)=>k.lineSvg(d,s),D=(p,s)=>k.dotsSvg(p,s);
const slab=(x,y,w,d,r,z,h,s={tone:'mid'},b=.8)=>S(k.slabOf({x,y,w,d,r},z,h,P,6,b),s);
const byDepth=a=>[...a].sort((p,q)=>k.depthOf([...p,0],P)-k.depthOf([...q,0],P));
const halo=(plan,z,h)=>`<path class="iso-halo" d="${k.haloOf(plan,z,h,P)}"/>`;

function plate(){
  const o=[halo(PLATE,-PH-5,PH)];
  for(const [x,y] of byDepth(k.corners(PLATE,20)))o.push(S(k.cylinder(x,y,7,-PH-5,5,P,24),{tone:'lo'}));
  o.push(S(k.slabOf(PLATE,-PH,PH,P,8,1.6),{tone:'mid'}));
  o.push(L(k.planOutline(k.insetPlan(PLATE,5),0,P),{tone:'lo'}));
  const c=k.corners(PLATE,11);
  o.push(L(c.map(([x,y])=>k.ring(x,y,2.2,0,P,16)).join(''),{tone:'lo'}),D(c.map(([x,y])=>at([x,y,0])),{size:.6}));
  return o.join('');
}

function cable(){
  const pts=[[-48,16],[-30,16],[-24,10],[-24,-26],[-18,-32],[20,-32]].map(([x,y])=>at([x,y,1]));
  const d=k.pathOf(pts);
  return `<path class="cable" d="${d}"/><path class="pulse" pathLength="100" d="${d}"/>`;
}

function monitor(){
  const o=[],cx=MON.x+MON.w/2;
  o.push(halo({x:cx-34,y:-76,w:68,d:50,r:6},0,3));
  o.push(slab(cx-34,-74,68,48,7,0,3.4));
  o.push(L(k.planOutline({x:cx-30,y:-70,w:60,d:40,r:5},3.4,P),{tone:'faint'}));
  o.push(slab(cx-10,-66,20,8,2,3.4,40));
  o.push(S(k.slabOf({x:MON.x,y:MON.y,w:MON.w,d:MON.d,r:2.5},MON.z0,MON.z1-MON.z0,P,6,1),{tone:'hi'}));
  o.push(L(Array.from({length:12},(_,i)=>k.lineOnTop([MON.x+50+i*6,MON.y+2.5],[MON.x+50+i*6,MON.y+6],MON.z1,P)).join(''),{tone:'lo'}));
  const x=SCR.x,y=-SCR.z1,w=SCR.w,h=SCR.z1-SCR.z0;
  const row=i=>`<g class="row" data-state="done" style="--slot:${i}"><rect x="${x+7}" y="${y+23}" width="${w-14}" height="23" rx="4"/><circle cx="${x+17}" cy="${y+34.5}" r="3.2"/><text x="${x+26}" y="${y+38}">${['Pedido 142','Cita de Ana','Revisar pedido','Parte de obra'][i]}</text><text class="who" x="${x+w-13}" y="${y+38}" text-anchor="end">Hecha ✓</text></g>`;
  o.push(`<g transform="${k.sideMatrix([0,F],0,P,'left')}"><clipPath id="scr"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath><g clip-path="url(#scr)"><rect class="glass" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><text class="head" x="${x+8}" y="${y+14.5}">Tu sistema</text><circle class="on" cx="${x+w-11}" cy="${y+11}" r="2.4"/>${[0,1,2,3].map(row).join('')}</g><rect class="led" x="${cx-5}" y="${-MON.z0-5}" width="10" height="1.4" rx=".7"/></g>`);
  return o.join('');
}

function keyboard(){
  const o=[halo({x:8,y:-12,w:112,d:40,r:4},0,4),slab(8,-12,112,40,4,0,4.5)];
  for(let r=0;r<4;r++)for(let c=0;c<12;c++){
    if(r===3&&c>2&&c<8){if(c===3)o.push(slab(12+c*8.8,-8+r*8.4,42.4,6.8,1.2,4.5,2,{tone:'lo',crease:'none'},.3));continue;}
    o.push(slab(12+c*8.8,-8+r*8.4,7.2,6.8,1.2,4.5,2,{tone:'lo',crease:'none'},.3));
  }
  return o.join('');
}

function notes(){
  const o=[slab(6,42,50,36,2,0,3)];
  o.push(L([0,1,2,3].map(i=>k.lineOnTop([12,50+i*6.4],[[46,36,49,28][i],50+i*6.4],3,P)).join(''),{tone:'mid'}));
  o.push(L(k.lineOnTop([12,56.4],[38,56.4],3.1,P),{tone:'hi'}));
  o.push(slab(66,50,42,3.4,1.7,0,3,{tone:'mid'},.4),slab(108,50.6,5,2.2,1,0.4,2,{tone:'hi'},.3));
  return o.join('');
}

function phone(){
  const o=[halo(TEL,0,8)],{x,y}=TEL;
  o.push(slab(x+3,y+3,TEL.w-6,TEL.d-6,5,0,2,{tone:'lo'}));
  o.push(S(k.slabOf(TEL,2,11,P,8,1.6),{tone:'hi'}));
  o.push(L(k.planOutline(k.insetPlan(TEL,3.5),13,P),{tone:'faint'}));
  // pantalla y teclas
  o.push(slab(x+31,y+8,36,14,2,13,1.4,{tone:'mid'}));
  o.push(`<path class="lcd" d="${k.planOutline({x:x+33,y:y+10,w:32,d:10,r:1},14.4,P)}"/>`);
  for(let r=0;r<4;r++)for(let c=0;c<3;c++)o.push(slab(x+32+c*12,y+28+r*11,9.4,7.6,2,13,2.6,{tone:'mid',crease:'none'},.4));
  // auricular
  const hx=x+6;
  o.push(slab(hx+1,y+8,15,15,3,13,3,{tone:'lo'}),slab(hx+1,y+55,15,15,3,13,3,{tone:'lo'}));
  o.push(`<g class="handset">${slab(hx,y+5,17,19,6,16,8,{tone:'hi',lit:true})}${slab(hx,y+54,17,19,6,16,8,{tone:'hi',lit:true})}${slab(hx+2.5,y+12,12,54,5,21,7,{tone:'hi',lit:true},1.4)}</g>`);
  return `<g class="phone">${o.join('')}</g>`;
}

// Bocadillo y ondas, planos sobre el dibujo
const [bx,by]=at([TEL.x+14,TEL.y+22,30]);
const wave=r=>`<path d="M${(bx-r).toFixed(1)} ${(by-r*.5).toFixed(1)}A${r} ${r} 0 0 1 ${(bx+r*.2).toFixed(1)} ${(by-r*1.1).toFixed(1)}"/>`;
const bw=186,left=8,top=by-112;
const bubble=`<g class="waves">${wave(16)}${wave(25)}${wave(34)}</g><g class="bubble"><path d="M${left+9} ${top}h${bw-18}a9 9 0 0 1 9 9v38a9 9 0 0 1-9 9h-${bw-92}l-12 13-2-13h-${92-18-14}a9 9 0 0 1-9-9v-38a9 9 0 0 1 9-9z"/><text x="${left+14}" y="${top+23}" data-line="0">¿Podéis venir a</text><text x="${left+14}" y="${top+42}" data-line="1">arreglar la caldera?</text></g>`;

const svg=`<svg class="iso-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Un teléfono que suena, conectado por un cable a una pantalla. Cada llamada se convierte en una tarea con responsable dentro de tu sistema.">${plate()}${monitor()}${cable()}${keyboard()}${phone()}${notes()}${bubble}</svg>`;
writeFileSync(new URL('../src/figures/llamada.svg',import.meta.url),svg);
console.log((svg.length/1024).toFixed(0)+' KB');
