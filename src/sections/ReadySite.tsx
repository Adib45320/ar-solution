import {ArrowUpRight,Check} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import {Label} from '../layout/Shared';

const WA='https://wa.me/8801763636997?text=';
export const rsOrder=(plan?:string)=>WA+encodeURIComponent(plan?`Hi AR Solution, I want the ReadySite ${plan} plan.`:'Hi AR Solution, I’d like a ReadySite website.');

const templates=[
  {name:'Real estate developer',desc:'Cinematic scroll storytelling, sideways project gallery, site-visit booking and landowner (joint venture) enquiries on WhatsApp.',img:'/readysite/demos/real-estate/img/picc-waterfront.webp',demo:'/readysite/demos/real-estate/',live:true},
  {name:'Café & coffee shop',desc:'No photoshoot needed: bold type, a day-in-the-life scroll that changes colour by the hour, signature drinks, Bangla/English menu and WhatsApp orders.',img:'/readysite/demos/cafe/thumb.webp',demo:'/readysite/demos/cafe/',live:true},
  {name:'Restaurant',desc:'Menu with Bangla/English switch, signature dishes, WhatsApp table booking, catering enquiries and map.',img:'/readysite/demos/restaurant/img/hero.webp',demo:'/readysite/demos/restaurant/',live:true},
  {name:'Clinic & doctor',desc:'Doctors, services, visiting hours and appointment requests on WhatsApp.',live:false},
  {name:'Coaching centre',desc:'Courses, batches, teachers, results and admission enquiries.',live:false},
  {name:'Boutique & F-commerce',desc:'Product showcase, prices, size guide and order on WhatsApp or Messenger.',live:false},

  {name:'Salon & gym',desc:'Services, packages, trainers or stylists, and booking.',live:false}
];

const plans:[string,string,string,string[],boolean][]=[
  ['Starter','৳8,000','One-page website','Single scrolling page from a template,Your logo · text · photos · colours,WhatsApp and call buttons,Mobile-first and fast,Live in 48 hours'.split(','),false],
  ['Business','৳15,000','Most businesses pick this','Everything in Starter,Up to 5 sections or pages,Bangla + English switch,Booking or order form on WhatsApp,Google Maps · basic SEO · link previews,Connect your own domain'.split(','),true],
  ['Pro','৳25,000','For brands that want more','Everything in Business,One custom section designed for you,Google Business Profile setup,Facebook Pixel and analytics,3 rounds of changes,1 month of free care'.split(','),false]
];

const steps:[string,string][]=[
  ['Pick a template','Browse the demos and choose the one closest to your business.'],
  ['Send your details','Logo, text, menu or services and photos, straight on WhatsApp.'],
  ['We build it in 48 hours','You get a preview link to check on your phone.'],
  ['Go live','We connect your domain and hand it over, ready to share.']
];

const faqs:[string,string][]=[
  ['How do I pay?','50% advance by bKash or bank transfer to start, and the rest when your site goes live.'],
  ['Is the domain included?','The domain is registered in your name and paid separately (a .com.bd is about ৳700 a year from BTCL). We help you buy it and connect it.'],
  ['What about hosting?','Hosting and care is ৳1,500 a month: hosting, security, backups and up to two small updates every month.'],
  ['Can I change things later?','Yes. Small text, price and photo updates are included in care. Bigger changes are quoted upfront.'],
  ['Can it be in Bangla?','Yes. Business and Pro include a Bangla/English switch, like the restaurant demo.'],
  ['What if I need something custom?','ReadySite is the fast route. For a fully custom website, app or system, AR Solution builds that too.']
];

export function ReadySitePage(){return <section className="container rs" id="page-content">
 <div className="section-heading"><div><Label>TEMPLATES</Label><h2>Start from a design <span>that already works.</span></h2></div><p className="rs-sub">Each template is built for one kind of business, then filled with your brand, content and photos.</p></div>
 <div className="rs-templates">{templates.map(t=><AnimatedContent key={t.name} distance={25} duration={.6}><article className={'rs-tpl'+(t.live?' is-live':'')}>
  {t.live?<a className="rs-shot" href={t.demo} target="_blank" rel="noopener noreferrer"><div className="browser-bar"><i/><i/><i/><span>Live demo</span><ArrowUpRight size={12}/></div><img src={t.img} alt={t.name+' template demo'} loading="lazy" width="1280" height="800"/></a>:<div className="rs-soon"><span>Coming soon</span></div>}
  <div className="rs-tpl-body"><h3>{t.name}</h3><p>{t.desc}</p>{t.live?<div className="feature-links"><a className="rs-link" href={t.demo} target="_blank" rel="noopener noreferrer">Open the demo <ArrowUpRight size={15}/></a><a className="rs-link" href={rsOrder('Business ('+t.name+')')} target="_blank" rel="noopener noreferrer">Order this <ArrowUpRight size={15}/></a></div>:<a className="rs-link" href={WA+encodeURIComponent('Hi AR Solution, I want a ReadySite for my '+t.name.toLowerCase()+' business.')} target="_blank" rel="noopener noreferrer">Ask about this <ArrowUpRight size={15}/></a>}</div>
 </article></AnimatedContent>)}</div>

 <div className="section-heading" id="plans"><div><Label>PLANS</Label><h2>One price, <span>no surprises.</span></h2></div><p className="rs-sub">Pay 50% to start and the rest when you go live. Domain and monthly care are separate.</p></div>
 <div className="rs-plans">{plans.map(([name,price,tag,items,hot])=><AnimatedContent key={name} distance={25} duration={.6}><article className={'rs-plan'+(hot?' hot':'')}>
  {hot&&<span className="rs-badge">Most popular</span>}
  <h3>{name}</h3><small>{tag}</small><strong>{price}</strong><span className="rs-once">one-time</span>
  <ul>{items.map(i=><li key={i}><Check size={16} aria-hidden="true"/>{i}</li>)}</ul>
  <a className={'rs-cta'+(hot?' rs-cta-hot':'')} href={rsOrder(name)} target="_blank" rel="noopener noreferrer">Order {name} <ArrowUpRight size={16}/></a>
 </article></AnimatedContent>)}</div>
 <p className="rs-care"><b>Hosting & care · ৳1,500/month.</b> Hosting, security, backups and up to two small updates every month.</p>

 <div className="section-heading"><div><Label>HOW IT WORKS</Label><h2>Live in <span>four steps.</span></h2></div></div>
 <div className="supporting-grid viz-grid viz-process">{steps.map(([t,d],i)=><AnimatedContent key={t} distance={25} duration={.6}><article><span>{String(i+1).padStart(2,'0')}</span><h3>{t}</h3><p>{d}</p></article></AnimatedContent>)}</div>

 <div className="section-heading"><div><Label>QUESTIONS</Label><h2>Good to <span>know.</span></h2></div></div>
 <div className="rs-faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
</section>}
