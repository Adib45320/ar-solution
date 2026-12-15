import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer=()=>window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Page transitions ---------- */
let overlay:HTMLDivElement|null=null;
function getOverlay(){
  if(overlay)return overlay;
  overlay=document.createElement('div');
  overlay.className='pt-overlay';
  overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML='<div class="pt-layer pt-a"></div><div class="pt-layer pt-b"></div><div class="pt-brand"><img src="/assets/ar-solution-logo.png" alt="" width="64" height="64"/><span>AR SOLUTION</span></div>';
  document.body.appendChild(overlay);
  gsap.set(overlay.querySelectorAll('.pt-layer'),{y:0,yPercent:100});
  return overlay;
}
function isInternal(url:URL){return url.origin===location.origin&&!url.pathname.match(/\.(pdf|zip|jpg|png|webp|mp4)$/i)}

export function navigate(href:string){
  const url=new URL(href,location.href);
  if(reduced()||!isInternal(url)){location.assign(url.href);return}
  if(url.pathname===location.pathname&&url.hash){location.assign(url.href);return}
  const o=getOverlay();o.classList.add('is-active');
  const tl=gsap.timeline({onComplete:()=>location.assign(url.href)});
  tl.set(o.querySelectorAll('.pt-layer'),{y:0,yPercent:100})
    .to(o.querySelector('.pt-a'),{yPercent:0,duration:.55,ease:'power4.inOut'})
    .to(o.querySelector('.pt-b'),{yPercent:0,duration:.55,ease:'power4.inOut'},'-=.42')
    .fromTo(o.querySelector('.pt-brand'),{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.3,ease:'power2.out'},'-=.25');
  try{sessionStorage.setItem('ar-pt','1')}catch{/* storage unavailable */}
}

function revealPage(){
  const root=document.documentElement;
  let came=false;try{came=sessionStorage.getItem('ar-pt')==='1';sessionStorage.removeItem('ar-pt')}catch{/* ignore */}
  if(!came){root.classList.remove('pt-pending');return}
  const o=getOverlay();o.classList.add('is-active');
  // Arrival: only the dark panel (with the logo) is on screen, then it lifts away in one clean move.
  gsap.set(o.querySelector('.pt-a'),{y:0,yPercent:-100});
  gsap.set(o.querySelector('.pt-b'),{y:0,yPercent:0});
  gsap.set(o.querySelector('.pt-brand'),{autoAlpha:1,y:0});
  root.classList.remove('pt-pending');
  gsap.timeline({delay:.1,onComplete:()=>o.classList.remove('is-active')})
    .to(o.querySelector('.pt-brand'),{autoAlpha:0,y:-18,duration:.3,ease:'power2.in'})
    .to(o.querySelector('.pt-b'),{yPercent:-100,duration:.75,ease:'power4.inOut'},'-=.1');
}

function interceptLinks(){
  const onClick=(e:MouseEvent)=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=(e.target as HTMLElement).closest('a');
    if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
    const href=a.getAttribute('href');if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:'))return;
    const url=new URL(href,location.href);
    if(!isInternal(url)||(url.pathname===location.pathname&&url.hash))return;
    e.preventDefault();navigate(url.href);
  };
  document.addEventListener('click',onClick);
  const onShow=(e:PageTransitionEvent)=>{if(e.persisted&&overlay){overlay.classList.remove('is-active');gsap.set(overlay.querySelectorAll('.pt-layer'),{yPercent:100})}};
  window.addEventListener('pageshow',onShow);
  return ()=>{document.removeEventListener('click',onClick);window.removeEventListener('pageshow',onShow)};
}

/* ---------- Scroll reveals ---------- */
function scrollReveals(){
  const ctx=gsap.context(()=>{
    gsap.utils.toArray<HTMLElement>('.viz-gallery figure,.case-gallery figure,.case-hero,.featured-frame,.project-frame').forEach(el=>{
      gsap.fromTo(el,{clipPath:'inset(14% 8% 14% 8% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 16px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
      const img=el.querySelector('img');
      if(img)gsap.fromTo(img,{scale:1.16},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'center 45%',scrub:.6}});
    });
    gsap.utils.toArray<HTMLElement>('.section-heading h2,.case-story h2,.case-cta h2,.case-next strong,.closing h2').forEach(h=>{
      gsap.fromTo(h,{clipPath:'inset(0 0 100% 0)',y:50,filter:'blur(8px)'},{clipPath:'inset(0 0 -20% 0)',y:0,filter:'blur(0px)',duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}});
    });
    gsap.utils.toArray<HTMLElement>('.case-highlights li,.viz-grid article,.nf-links a,.case-delivered li').forEach((el,i)=>{
      gsap.fromTo(el,{y:40,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,ease:'power3.out',delay:(i%4)*.08,scrollTrigger:{trigger:el,start:'top 92%',once:true}});
    });
    gsap.utils.toArray<HTMLElement>('.case-highlights strong').forEach(el=>{
      const m=el.textContent?.match(/^([^\d]*)([\d,]+)(.*)$/);if(!m)return;
      const target=parseInt(m[2].replace(/,/g,''),10);const obj={v:0};
      gsap.to(obj,{v:target,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},onUpdate:()=>{el.textContent=m[1]+Math.round(obj.v).toLocaleString('en-US')+m[3]}});
    });
  });
  return ()=>ctx.revert();
}

/* ---------- Pointer effects ---------- */
function pointerEffects(){
  if(!finePointer())return ()=>{};
  const glow=document.createElement('div');glow.className='cursor-glow';glow.setAttribute('aria-hidden','true');document.body.appendChild(glow);
  const gx=gsap.quickTo(glow,'x',{duration:.6,ease:'power3'}),gy=gsap.quickTo(glow,'y',{duration:.6,ease:'power3'});
  const show=gsap.quickTo(glow,'opacity',{duration:.4});
  const hero=document.querySelector<HTMLElement>('.hero');
  const show3d=document.querySelector<HTMLElement>('.hero-showcase');
  let rx:((v:number)=>void)|null=null,ry:((v:number)=>void)|null=null;
  if(show3d){gsap.set(show3d,{transformPerspective:1400,y:0,yPercent:-44});rx=gsap.quickTo(show3d,'rotationX',{duration:.9,ease:'power3'});ry=gsap.quickTo(show3d,'rotationY',{duration:.9,ease:'power3'});}
  const cards=gsap.utils.toArray<HTMLElement>('.hs-card');
  const movers=cards.map((c,i)=>({x:gsap.quickTo(c,'x',{duration:1,ease:'power3'}),y:gsap.quickTo(c,'y',{duration:1,ease:'power3'}),d:[14,26,38][i]||20}));
  const onMove=(e:PointerEvent)=>{
    gx(e.clientX);gy(e.clientY);show(1);
    if(hero&&rx&&ry){const r=hero.getBoundingClientRect();if(e.clientY<r.bottom){const nx=(e.clientX/innerWidth-.5),ny=((e.clientY-r.top)/r.height-.5);ry(nx*14);rx(-ny*10);movers.forEach(m=>{m.x(nx*m.d);m.y(ny*m.d)})}}
  };
  const onLeave=()=>show(0);
  window.addEventListener('pointermove',onMove,{passive:true});document.addEventListener('pointerleave',onLeave);
  // Magnetic buttons
  const mags=gsap.utils.toArray<HTMLElement>('.ar-primary,.secondary,.wa-fab');
  const off:(()=>void)[]=[];
  mags.forEach(el=>{
    const qx=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
    const mv=(e:PointerEvent)=>{const r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.25);qy((e.clientY-r.top-r.height/2)*.35)};
    const lv=()=>{qx(0);qy(0)};
    el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',lv);
    off.push(()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerleave',lv)});
  });
  return ()=>{window.removeEventListener('pointermove',onMove);document.removeEventListener('pointerleave',onLeave);off.forEach(f=>f());glow.remove()};
}

export function startMotion(){
  if(typeof window==='undefined')return ()=>{};
  gsap.registerPlugin(ScrollTrigger);
  const stopLinks=interceptLinks();
  if(reduced())return stopLinks;
  revealPage();
  let stopReveals=()=>{},stopPointer=()=>{};
  // wait a frame so lazy sections have mounted
  const t=window.setTimeout(()=>{stopReveals=scrollReveals();stopPointer=pointerEffects();ScrollTrigger.refresh()},350);
  return ()=>{clearTimeout(t);stopLinks();stopReveals();stopPointer()};
}
