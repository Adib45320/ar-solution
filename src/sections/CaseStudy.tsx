import {ArrowUpRight,ArrowLeft} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import {caseStudies,projects} from '../data/content';
import {Label,Primary,Secondary} from '../layout/Shared';

export const caseSlugs=Object.keys(caseStudies);

export function CaseStudy({slug}:{slug:string}){
 const c=caseStudies[slug];
 const order=caseSlugs;const next=order[(order.indexOf(slug)+1)%order.length];const n=caseStudies[next];
 const host=new URL(c.url).hostname;
 const tags=projects.filter(p=>p.caseSlug===slug).flatMap(p=>p.services);
 return <article className="case">
  <header className="case-head container">
   <div className="page-intro-bg" aria-hidden="true"><div className="page-intro-grid"/><div className="page-intro-glow"/></div>
   <AnimatedContent trigger="mount" distance={25} duration={.65}>
    <div className="page-intro-top"><a className="case-back" href="/work/"><ArrowLeft size={15}/> All work</a><Label>CASE STUDY / {c.category.toUpperCase()}</Label></div>
    <div className="case-title"><h1>{c.title}</h1><p>{c.lede}</p></div>
    <dl className="case-meta">
     <div><dt>Client</dt><dd>{c.client}</dd></div>
     <div><dt>Industry</dt><dd>{c.industry}</dd></div>
     <div><dt>Services</dt><dd>{[...new Set(tags)].slice(0,4).join(' · ')}</dd></div>
     <div><dt>Live site</dt><dd><a href={c.url} target="_blank" rel="noopener noreferrer">{host} <ArrowUpRight size={13}/></a></dd></div>
    </dl>
   </AnimatedContent>
  </header>

  <div className="container" id="page-content">
   <AnimatedContent distance={30} duration={.7}><a className="case-hero" href={c.url} target="_blank" rel="noopener noreferrer"><div className="browser-bar"><i/><i/><i/><span>{host}</span><ArrowUpRight size={12}/></div><img src={c.image} alt={c.title+' homepage'} width="1348" height="926"/></a></AnimatedContent>

   <ul className="case-highlights">{c.highlights.map(([v,l])=><li key={l}><strong>{v}</strong><span>{l}</span></li>)}</ul>

   <div className="case-story">
    <section><Label>THE BRIEF</Label><h2>What they <span>needed.</span></h2><p>{c.brief}</p></section>
    <section><Label>OUR APPROACH</Label><h2>How we <span>solved it.</span></h2><p>{c.approach}</p></section>
   </div>

   <section className="case-delivered"><Label>WHAT WE DELIVERED</Label><ul>{c.delivered.map(d=><li key={d}><i aria-hidden="true"/>{d}</li>)}</ul></section>

   <section className="case-gallery">{c.gallery.map(g=><AnimatedContent key={g.src} distance={25} duration={.6}><figure><img src={g.src} alt={g.alt} loading="lazy" width="1348" height="926"/><figcaption>{g.caption}</figcaption></figure></AnimatedContent>)}</section>

   <div className="case-cta"><div><Label>SEE IT LIVE</Label><h2>{c.title}</h2></div><div className="button-row"><Primary href="/contact/">Start a similar project</Primary><Secondary href={c.url} external>{c.cta}</Secondary></div></div>

   <a className="case-next" href={'/work/'+next+'/'}><span>Next case study</span><strong>{n.title}</strong><small>{n.category}</small><ArrowUpRight size={34}/></a>
  </div>
 </article>}
