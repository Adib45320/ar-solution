import {ArrowUpRight,Check} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import {compare} from '../data/content';

const WA='https://wa.me/8801763636997?text=';
export const rsOrder=(plan?:string)=>WA+encodeURIComponent(plan?`Hi AR Solution, I want the ReadySite ${plan} plan.`:'Hi AR Solution, I’d like a ReadySite website.');

const templates=[
  {name:'Real estate developer',desc:'Project gallery, site-visit booking and a form for landowners, all sent to WhatsApp.',img:'/readysite/demos/real-estate/img/picc-waterfront.webp',demo:'/readysite/demos/real-estate/',live:true},
  {name:'Café & coffee shop',desc:'Bold lettering instead of a photoshoot, a page that changes colour through the day, a Bangla and English menu, and WhatsApp orders.',img:'/readysite/demos/cafe/thumb.webp',demo:'/readysite/demos/cafe/',live:true},
  {name:'Restaurant',desc:'Menu with Bangla/English switch, signature dishes, WhatsApp table booking, catering enquiries and map.',img:'/readysite/demos/restaurant/img/hero.webp',demo:'/readysite/demos/restaurant/',live:true},
  {name:'Clinic & doctor',desc:'Doctors, services, visiting hours and appointment requests on WhatsApp.',live:false},
  {name:'Coaching centre',desc:'Courses, batches, teachers, results and admission enquiries.',live:false},
  {name:'Boutique & F-commerce',desc:'Product showcase, prices, size guide and order on WhatsApp or Messenger.',live:false},

  {name:'Salon & gym',desc:'Services, packages, trainers or stylists, and booking.',live:false}
];

const business=['Up to 5 sections or pages','Bangla and English switch','Booking or order form on WhatsApp','Your own domain connected','Google Maps, basic SEO and link previews','Your logo, text, photos and colours','Live in 48 hours'];
const cell=(v:string|boolean)=>typeof v==='string'?v:v?<Check size={19} aria-label="Included"/>:<span role="img" aria-label="Not included">–</span>;

const steps:[string,string][]=[
  ['Pick a template','Browse the demos and choose the one closest to your business.'],
  ['Send your details','Logo, text, menu or services and photos, straight on WhatsApp.'],
  ['We build it in 48 hours','You get a preview link to check on your phone.'],
  ['Go live','You approve it and pay the second half. On Business and Pro, we connect your own domain.']
];

const faqs:[string,string][]=[
  ['How do I pay?','Half in advance by bKash or bank transfer, and the rest when your site goes live. For Business that is ৳7,500 and ৳7,500.'],
  ['Why Business and not Starter?','Starter is just the website: one page, no domain and no extras. For ৳7,000 more, Business gives you up to five pages, Bangla and English, a booking or order form and your own domain.'],
  ['Is the domain included?','Business and Pro include connecting a domain, but the domain itself is registered in your name and paid separately (a .com.bd is about ৳700 a year from BTCL). We help you buy it and connect it.'],
  ['What about hosting?','Hosting and care is ৳1,500 a month: hosting, security, backups and up to two small updates every month.'],
  ['Can I change things later?','Yes. Small text, price and photo updates are included in care. Bigger changes are quoted upfront.'],
  ['Can it be in Bangla?','Yes. Business and Pro include a Bangla/English switch, like the restaurant demo.'],
  ['What if I need something custom?','ReadySite is the fast route. For a fully custom website, app or system, AR Solution builds that too.']
];

export function ReadySitePage(){return <section className="container rs" id="page-content">
 <div className="section-heading"><div><h2>Start from a design <span>that already works.</span></h2></div><p className="rs-sub">Each template is built for one kind of business, then filled with your brand, content and photos.</p></div>
 <div className="rs-templates">{templates.map(t=><AnimatedContent key={t.name} distance={25} duration={.6}><article className={'rs-tpl'+(t.live?' is-live':'')}>
  {t.live?<a className="rs-shot" href={t.demo} target="_blank" rel="noopener noreferrer"><div className="browser-bar"><i/><i/><i/><span>Live demo</span><ArrowUpRight size={12}/></div><img src={t.img} alt={t.name+' template demo'} loading="lazy" width="1280" height="800"/></a>:<div className="rs-soon"><span>Coming soon</span></div>}
  <div className="rs-tpl-body"><h3>{t.name}</h3><p>{t.desc}</p>{t.live?<div className="feature-links"><a className="rs-link" href={t.demo} target="_blank" rel="noopener noreferrer">Open the demo</a><a className="rs-link" href={rsOrder('Business ('+t.name+')')} target="_blank" rel="noopener noreferrer">Order this</a></div>:<a className="rs-link" href={WA+encodeURIComponent('Hi AR Solution, I want a ReadySite for my '+t.name.toLowerCase()+' business.')} target="_blank" rel="noopener noreferrer">Ask about this</a>}</div>
 </article></AnimatedContent>)}</div>

 <div className="section-heading" id="plans"><div><h2>Get Business. <span>It’s the complete website.</span></h2></div><p className="rs-sub">For ৳7,000 more than Starter, you get up to five pages, both languages, a booking form and your own domain.</p></div>
 <div className="rs-offer">
  <article className="rs-plan hot"><span className="rs-badge">Our pick</span><h3>Business</h3><strong>৳15,000</strong><span className="rs-once">one-time</span><p className="rs-start">Start with ৳7,500. Pay the other half when your site goes live.</p>
   <ul>{business.map(i=><li key={i}><Check size={18} aria-hidden="true"/>{i}</li>)}</ul>
   <a className="rs-cta rs-cta-hot" href={rsOrder('Business')} target="_blank" rel="noopener noreferrer">Order Business on WhatsApp</a></article>
  <div className="rs-others">
   <article className="rs-plan"><h3>Pro</h3><strong>৳25,000</strong><p>Everything in Business, plus a custom section, Facebook Pixel, Google Business Profile setup and a month of free care.</p><a className="rs-link" href={rsOrder('Pro')} target="_blank" rel="noopener noreferrer">Order Pro</a></article>
   <article className="rs-plan"><h3>Starter</h3><strong>৳8,000</strong><p>Just the website: one page from a template. No domain, no booking form, no second language.</p><a className="rs-link" href={rsOrder('Starter')} target="_blank" rel="noopener noreferrer">Order Starter</a></article>
  </div>
 </div>
 <table className="rs-compare"><caption>What each plan includes</caption><thead><tr><td/><th scope="col">Starter</th><th scope="col" className="pick">Business</th><th scope="col">Pro</th></tr></thead><tbody>{compare.map(([f,a,b,c])=><tr key={f}><th scope="row">{f}</th><td>{cell(a)}</td><td className="pick">{cell(b)}</td><td>{cell(c)}</td></tr>)}</tbody></table>
 <p className="rs-care"><b>Hosting and care is ৳1,500 a month.</b> It covers hosting, security, backups and up to two small updates every month. Plan prices are one-time.</p>

 <div className="section-heading"><div><h2>Live in <span>four steps.</span></h2></div></div>
 <div className="supporting-grid viz-grid viz-process">{steps.map(([t,d],i)=><AnimatedContent key={t} distance={25} duration={.6}><article><span>{i+1}</span><h3>{t}</h3><p>{d}</p></article></AnimatedContent>)}</div>

 <div className="section-heading"><div><h2>Before <span>you order</span></h2></div></div>
 <div className="rs-faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
 <div className="rs-bar"><p><b>Business</b> ৳15,000</p><a className="rs-cta rs-cta-hot" href={rsOrder('Business')} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a></div>
</section>}
