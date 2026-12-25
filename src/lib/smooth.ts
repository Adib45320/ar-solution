import Lenis from 'lenis';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

const hashTarget=()=>location.hash?document.getElementById(decodeURIComponent(location.hash.slice(1))):null;

// Site-wide smooth scrolling, kept in sync with GSAP ScrollTrigger animations.
export function startSmoothScroll(){
  if(typeof window==='undefined')return ()=>{};
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){const t=window.setTimeout(()=>hashTarget()?.scrollIntoView(),300);return ()=>clearTimeout(t)}
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true,wheelMultiplier:.9,touchMultiplier:1.2,anchors:{offset:-110}});
  document.documentElement.classList.add('lenis');
  lenis.on('scroll',ScrollTrigger.update);
  const tick=(time:number)=>lenis.raf(time*1000);
  gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
  // Links such as /readysite/#plans: jump once the page has its height, unless the visitor has already scrolled.
  let touched=false;const touch=()=>{touched=true};
  addEventListener('wheel',touch,{passive:true});addEventListener('touchstart',touch,{passive:true});addEventListener('keydown',touch);
  const jump=()=>{const el=hashTarget();if(el&&!touched){lenis.resize();lenis.scrollTo(el,{immediate:true,force:true,offset:-110})}};
  const timers=[60,600,1300].map(ms=>window.setTimeout(jump,ms));
  return ()=>{timers.forEach(clearTimeout);removeEventListener('wheel',touch);removeEventListener('touchstart',touch);removeEventListener('keydown',touch);gsap.ticker.remove(tick);lenis.destroy();document.documentElement.classList.remove('lenis')};
}
