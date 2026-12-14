import {ArrowUpRight} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import {vizOfferings,vizAudience,vizProcess,renders} from '../data/content';
import {Label,Secondary} from '../layout/Shared';

const contactHref='/contact/?service='+encodeURIComponent('Architectural Visualization');

export function VisualizationPage(){return <section className="container viz-page" id="page-content">
 <div className="section-heading"><div><Label>01 / WHAT WE CREATE</Label><h2>Every view a buyer <span>needs to see.</span></h2></div><Secondary href={contactHref}>Discuss your project</Secondary></div>
 <div className="supporting-grid viz-grid">{vizOfferings.map(([title,text],i)=><AnimatedContent key={title} distance={25} duration={.6}><article><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p><a href={contactHref}>Request a quote <ArrowUpRight size={16}/></a></article></AnimatedContent>)}</div>

 {renders.length>0&&<div className="viz-gallery-wrap" id="renders"><div className="section-heading"><div><Label>SELECTED RENDERS / BY CCUBE ARCHVIZ</Label><h2>Unbuilt, <span>already real.</span></h2></div><p>Our visualization work is produced by CCUBE ArchViz, our architectural visualization studio, creating cinematic, emotion-led imagery since 2016.</p></div><div className="viz-gallery">{renders.map(r=><figure key={r.src}><img src={r.src} alt={r.alt} loading="lazy"/><figcaption>{r.caption}</figcaption></figure>)}</div></div>}

 <div className="viz-audience"><div><Label>02 / WHO IT’S FOR</Label><h2>Made for people who <span>sell space.</span></h2><p>Visuals that help a client approve a design, a buyer book an apartment, or a landowner say yes to a joint venture.</p></div><div className="project-tags viz-tags">{vizAudience.map(a=><span key={a}>{a}</span>)}</div></div>

 <div className="section-heading"><div><Label>03 / HOW IT WORKS</Label><h2>From drawings <span>to final frames.</span></h2></div></div>
 <div className="supporting-grid viz-grid viz-process">{vizProcess.map(([title,text],i)=><AnimatedContent key={title} distance={25} duration={.6}><article><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p></article></AnimatedContent>)}</div>
</section>}
