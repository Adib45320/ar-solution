import AnimatedContent from '../components/AnimatedContent';
import {vizOfferings,vizAudience,vizProcess,renders} from '../data/content';
import {Secondary} from '../layout/Shared';

const contactHref='/contact/?service='+encodeURIComponent('Architectural Visualization');

export function VisualizationPage(){return <section className="container viz-page" id="page-content">
 {renders.length>0&&<div className="viz-gallery-wrap" id="renders"><div className="section-heading"><div><h2>Selected <span>renders</span></h2></div><p>Made by CCUBE ArchViz, our architectural visualization studio, working since 2016.</p></div><div className="viz-gallery">{renders.map(r=><figure key={r.src}><img src={r.src} alt={r.alt} loading="lazy"/><figcaption>{r.caption}</figcaption></figure>)}</div></div>}
 <div className="section-heading"><div><h2>Every view a buyer <span>needs to see.</span></h2></div><Secondary href={contactHref}>Discuss your project</Secondary></div>
 <div className="supporting-grid viz-grid">{vizOfferings.map(([title,text])=><AnimatedContent key={title} distance={25} duration={.6}><article><h3>{title}</h3><p>{text}</p><a href={contactHref}>Request a quote</a></article></AnimatedContent>)}</div>


 <div className="viz-audience"><div><h2>Made for people who <span>sell space.</span></h2><p>Visuals that help a client approve a design, a buyer book an apartment, or a landowner say yes to a joint venture.</p></div><div className="project-tags viz-tags">{vizAudience.map(a=><span key={a}>{a}</span>)}</div></div>

 <div className="section-heading"><div><h2>From drawings <span>to final frames.</span></h2></div></div>
 <div className="supporting-grid viz-grid viz-process">{vizProcess.map(([title,text],i)=><AnimatedContent key={title} distance={25} duration={.6}><article><span>{i+1}</span><h3>{title}</h3><p>{text}</p></article></AnimatedContent>)}</div>
</section>}
