/* Felles for forside og prosjektsider: data, tilfeldighet, Negativ og hjelpelinjer med ekte koordinater. */
const MK=(()=>{
const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const to=n=>String(n).padStart(2,'0');

/* Fast tilfeldighet: samme tekst gir samme tallrekke hver gang */
function frø(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}

/* Prosjektene fra appen, nyeste først (år, så dato) */
async function prosjekter(){
  let l=[];try{const r=await fetch('data/boker.json',{cache:'no-store'});if(r.ok)l=await r.json()}catch(e){}
  if(!Array.isArray(l))l=[];
  return l.map((p,i)=>({...p,_i:i})).filter(p=>p&&p.id&&Array.isArray(p.bilder)&&p.bilder.length)
    .sort((a,b)=>(Number(b.ar)||0)-(Number(a.ar)||0)||String(b.dato||'').localeCompare(String(a.dato||''))||a._i-b._i);
}
const rull=p=>p.rull?`Rull ${p.rull}`:'';
const filmIso=p=>[p.film,Number(p.iso)>0?`ISO ${p.iso}`:''].filter(Boolean).join(', ');
const datoSted=p=>[p.dato||p.ar,p.sted].filter(Boolean).join(', ');
const prosjektUrl=p=>`prosjekt.html#${encodeURIComponent(p.id)}`;

/* Negativ */
const root=document.documentElement;
function neg(on){root.classList.toggle('neg',on);root.classList.toggle('pos',!on);$('neg')?.setAttribute('aria-pressed',on);try{localStorage.setItem('mk-neg',on?'1':'0')}catch(e){}requestAnimationFrame(tegn)}
$('neg')?.addEventListener('click',()=>neg(!root.classList.contains('neg')));
try{const s=localStorage.getItem('mk-neg');if(s!==null)neg(s==='1')}catch(e){}

/* Hjelpelinjer: kolonnekanter og radkanter, tallene står inne i arket ute ved kanten */
function grupper(v){v=[...new Set(v.map(Math.round))].sort((a,b)=>a-b);const g=[];for(const x of v){const l=g[g.length-1];if(l&&x-l[l.length-1]<36)l.push(x);else g.push([x])}return g}
function tegn(){
  const ov=$('ov'),m=$('ark');if(!ov||!m)return;
  ov.style.width=ov.style.height='0px';
  const W=document.documentElement.scrollWidth,H=document.body.scrollHeight;
  ov.style.width=W+'px';ov.style.height=H+'px';
  const mr=m.getBoundingClientRect(),sx=scrollX,sy=scrollY,cs=getComputedStyle(m);
  const gap=parseFloat(cs.columnGap),cols=cs.gridTemplateColumns.split(' ').map(parseFloat);
  const L=mr.left+sx,T=mr.top+sy,xs=[L,mr.right+sx];let x=L+parseFloat(cs.paddingLeft);
  cols.forEach((w,i)=>{if(i)xs.push(x);xs.push(x+w);x+=w+gap});
  const ys=[T,mr.bottom+sy];
  for(const el of m.querySelectorAll('.r, .b')){const b=el.getBoundingClientRect();ys.push(b.top+sy,b.bottom+sy)}
  let h='';
  for(const g of grupper(xs)){for(const v of g)h+=`<i style="left:${v}px;top:0;width:1px;height:${H}px"></i>`;h+=`<b style="left:${g[0]+3}px;top:${T+8}px">${g.join(' ')}</b>`}
  for(const g of grupper(ys)){for(const v of g)h+=`<i style="top:${v}px;left:0;height:1px;width:${W}px"></i>`;if(g[0]>T+20&&innerWidth>820)h+=`<b style="top:${g[0]+3}px;left:${L+5}px">${g.join('<br>')}</b>`}
  ov.innerHTML=h;
}
function følgBilder(){for(const im of document.images)if(!im.complete)im.addEventListener('load',tegn,{once:true});tegn()}
const ro=new ResizeObserver(()=>requestAnimationFrame(tegn));ro.observe(document.body);
addEventListener('load',tegn);document.fonts&&document.fonts.ready.then(tegn);

return{$,esc,to,frø,prosjekter,rull,filmIso,datoSted,prosjektUrl,tegn,følgBilder};
})();
