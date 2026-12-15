import Lenis from 'lenis';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

// Site-wide smooth scrolling, kept in sync with GSAP ScrollTrigger animations.
export function startSmoothScroll(){
  if(typeof window==='undefined')return ()=>{};
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{};
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true,wheelMultiplier:.9,touchMultiplier:1.2,anchors:{offset:-110}});
  document.documentElement.classList.add('lenis');
  lenis.on('scroll',ScrollTrigger.update);
  const tick=(time:number)=>lenis.raf(time*1000);
  gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
  return ()=>{gsap.ticker.remove(tick);lenis.destroy();document.documentElement.classList.remove('lenis')};
}
