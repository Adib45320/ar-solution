import {ArrowUpRight, ArrowLeft, ShieldCheck, Scale, Copyright} from 'lucide-react';
import {contact} from '../data/content';
import {Label} from '../layout/Shared';
import {legalDocuments} from '../data/legal';

export function LegalPage({kind}:{kind:'privacy'|'terms'|'rights'}){
 const doc=legalDocuments[kind];
 const Icon=kind==='privacy'?ShieldCheck:kind==='terms'?Scale:Copyright;
 return <div className="legal-page" id="page-content">
  <header className="legal-hero container">
   <a href="/" className="legal-back"><ArrowLeft size={16}/> Back to AR Solution</a>
   <div className="legal-hero-heading"><div><Label>{doc.category}</Label><h1>{doc.title}</h1><p>{doc.intro}</p><span className="legal-updated">Last updated: 6 November 2026</span></div><div className="legal-symbol" aria-hidden="true"><Icon size={80} strokeWidth={.8}/></div></div>
  </header>
  <div className="legal-layout container">
   <aside className="legal-toc"><p>ON THIS PAGE</p><nav aria-label="On this page">{doc.sections.map(s=><a key={s.id} href={'#'+s.id}>{s.title}</a>)}</nav></aside>
   <div className="legal-body">{doc.sections.map((s,i)=><section key={s.id} id={s.id}><h2>{String(i+1).padStart(2,'0')} / {s.title}</h2>{s.paragraphs.map((p,j)=><p key={j}>{p}</p>)}</section>)}
    {kind==='rights'&&<div className="legal-resources"><h2>Source credits</h2><a href="https://reactbits.dev/" rel="noopener noreferrer" target="_blank">React Bits <ArrowUpRight size={15}/></a><a href="https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md" rel="noopener noreferrer" target="_blank">React Bits licence <ArrowUpRight size={15}/></a></div>}
    <div className="legal-contact-card"><p>Questions about {kind==='privacy'?'your information':kind==='terms'?'these terms':'a protected asset'}?</p><a href={'mailto:'+contact.email+'?subject='+encodeURIComponent(kind==='privacy'?'Privacy request — AR Solution':kind==='rights'?'Copyright or trademark concern — AR Solution':'Terms enquiry — AR Solution')}>{contact.email}<ArrowUpRight size={17}/></a></div>
   </div>
  </div>
 </div>;
}
