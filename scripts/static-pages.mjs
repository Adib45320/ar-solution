// Generates one static HTML entry per route with full SEO metadata,
// structured data (JSON-LD), sitemap.xml and robots.txt.
// When the domain moves (e.g. https://arsolution.com.bd), change SITE below — nothing else.
import {mkdir,readFile,writeFile} from 'node:fs/promises';

const SITE='https://arsolutionbd.netlify.app';
const NAME='AR Solution';
const OG_DEFAULT='/assets/og-image.jpg';
const TODAY=new Date().toISOString().slice(0,10);

const org={
  '@type':['Organization','ProfessionalService'],
  '@id':SITE+'/#organization',
  name:NAME,
  url:SITE+'/',
  logo:{'@type':'ImageObject',url:SITE+'/assets/ar-solution-logo.png'},
  image:SITE+OG_DEFAULT,
  description:'AR Solution is a digital agency in Dhaka, Bangladesh building websites, e-commerce stores, AI automation, custom software and 3D architectural visualization.',
  address:{'@type':'PostalAddress',addressLocality:'Dhaka',addressCountry:'BD'},
  areaServed:[{'@type':'Country',name:'Bangladesh'},{'@type':'Place',name:'Worldwide'}],
  sameAs:['https://www.facebook.com/profile.php?id=61570941069065','https://www.linkedin.com/company/ar-solution/'],
  contactPoint:[{'@type':'ContactPoint',contactType:'sales',url:SITE+'/contact/',availableLanguage:['en','bn'],areaServed:'BD'}],
  knowsAbout:['Website development','E-commerce','Shopify','AI automation','Custom software','SaaS','Architectural visualization','3D rendering','UI/UX design','SEO'],
  department:{'@type':'Organization',name:'CCUBE ArchViz',description:'Architectural visualization studio of AR Solution.'}
};
const website={'@type':'WebSite','@id':SITE+'/#website',url:SITE+'/',name:NAME,publisher:{'@id':SITE+'/#organization'},inLanguage:'en'};

const services=[
  ['Website Development','Custom, fast, responsive websites and CMS builds.'],
  ['AI Automation','Workflow automation, AI assistants and chatbots for businesses.'],
  ['Custom Software & SaaS','Internal tools, portals and SaaS products built for how a business works.'],
  ['Architectural Visualization','Photoreal exterior and interior renders, walkthroughs and 360° tours by CCUBE ArchViz.'],
  ['E-commerce Solutions','Shopify and custom online stores, catalogues and checkout.'],
  ['UI/UX Design','Product and interface design for web and mobile.'],
  ['Branding & Graphic Design','Brand identities, campaigns and visual systems.'],
  ['Digital Marketing & SEO','Search optimisation, content and campaigns.']
];
const serviceNodes=services.map(([name,description])=>({'@type':'Service',name,description,provider:{'@id':SITE+'/#organization'},areaServed:'BD'}));

const cases={
  'work/dark':{name:'DARK Education',about:'Website and coaching management portal for an IGCSE and IAL coaching institution in Dhaka.',image:'/assets/dark-site-home.webp',live:'https://dark2.tech/'},
  'work/maze':{name:'Maze Fragrance',about:'Online perfume store with a combo builder, filters and cash on delivery across Bangladesh.',image:'/assets/maze-home.webp',live:'https://mazefragrance.com/'},
  'work/stickify':{name:'Stickify BD',about:'Shopify catalogue of 2,000+ devices for a laptop and phone skin brand in Dhaka.',image:'/assets/stickify-home.webp',live:'https://stickifybd.com/'}
};

// [path, title, description, breadcrumb, priority, changefreq]
const pages=[
  ['', 'AR Solution | Web, AI & 3D Visualization Agency in Dhaka','AR Solution is a Dhaka digital agency building websites, e-commerce stores, AI automation, custom software and 3D architectural visualization.',null,'1.0','weekly'],
  ['services','Services: Web Development, AI Automation & Software | AR Solution','Website development, AI automation, custom software and SaaS, architectural visualization, e-commerce, UI/UX, branding and SEO from one Dhaka team.','Services','0.9','monthly'],
  ['work','Our Work: Websites, E-commerce & Platforms | AR Solution','Case studies and live projects by AR Solution: DARK Education, Maze Fragrance, Stickify BD and more, from online stores to coaching platforms.','Work','0.9','weekly'],
  ['visualization','Architectural Visualization & 3D Renders in Dhaka | AR Solution','Photoreal exterior and interior renders, walkthrough animations, 360° tours and 3D floor plans for architects and real estate developers, by CCUBE ArchViz.','Visualization','0.9','monthly'],
  ['readysite','ReadySite: Ready-Made Business Websites in 48 Hours | AR Solution','Ready-made websites for restaurants, clinics, coaching centres and shops in Bangladesh. Business plan ৳15,000: Bangla and English, WhatsApp booking, your own domain, live in 48 hours.','ReadySite','0.9','weekly'],
  ['about','About AR Solution, a Digital Agency in Dhaka','AR Solution is a Dhaka studio for websites, online stores, business software and 3D architectural renders, working with clients in Bangladesh and abroad.','About','0.7','monthly'],
  ['contact','Contact AR Solution | Start a Project','Tell AR Solution about your website, software, automation or visualization project. Reach us on WhatsApp or email from Dhaka, Bangladesh.','Contact','0.8','yearly'],
  ['work/dark','DARK Education Case Study: Website & Coaching Portal | AR Solution','How AR Solution designed and built the DARK Education study website and a role-based coaching management portal for students, teachers and admins.','DARK Education','0.8','yearly'],
  ['work/maze','Maze Fragrance Case Study: Perfume E-commerce Store | AR Solution','How AR Solution built the Maze Fragrance online store with a combo builder, audience filters, offers and cash on delivery across Bangladesh.','Maze Fragrance','0.8','yearly'],
  ['work/stickify','Stickify BD Case Study: Shopify Catalogue | AR Solution','How AR Solution organised a 2,000+ device Shopify catalogue for Stickify BD with brand-first navigation and bulk product data.','Stickify BD','0.8','yearly'],
  ['privacy','Privacy Policy | AR Solution','How AR Solution handles personal information when you visit the website or send an enquiry.','Privacy Policy','0.2','yearly'],
  ['terms','Terms of Use | AR Solution','Terms for using the public AR Solution website and portfolio.','Terms of Use','0.2','yearly'],
  ['intellectual-property','Copyright & Credits | AR Solution','Rights, credits, client trademarks and removal requests for AR Solution portfolio material.','Copyright & Credits','0.2','yearly']
];

const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const url=p=>SITE+'/'+(p?p+'/':'');

function graphFor(path,title,description,crumb){
  const pageUrl=url(path);
  const nodes=[org,website];
  const webpage={'@type':path.startsWith('work/')?'ItemPage':path==='contact'?'ContactPage':path==='about'?'AboutPage':'WebPage','@id':pageUrl+'#webpage',url:pageUrl,name:title,description,isPartOf:{'@id':SITE+'/#website'},about:{'@id':SITE+'/#organization'},inLanguage:'en',primaryImageOfPage:{'@type':'ImageObject',url:SITE+(cases[path]?.image||OG_DEFAULT)}};
  nodes.push(webpage);
  if(crumb){
    const items=[{'@type':'ListItem',position:1,name:'Home',item:SITE+'/'}];
    if(path.startsWith('work/'))items.push({'@type':'ListItem',position:2,name:'Work',item:url('work')});
    items.push({'@type':'ListItem',position:items.length+1,name:crumb,item:pageUrl});
    nodes.push({'@type':'BreadcrumbList','@id':pageUrl+'#breadcrumb',itemListElement:items});
    webpage.breadcrumb={'@id':pageUrl+'#breadcrumb'};
  }
  if(path==='services'||path==='')nodes.push({'@type':'OfferCatalog','@id':SITE+'/#services',name:'AR Solution services',itemListElement:serviceNodes.map((s,i)=>({'@type':'Offer',position:i+1,itemOffered:s}))});
  if(path==='readysite')nodes.push({'@type':'Service','@id':pageUrl+'#service',name:'ReadySite ready-made websites',serviceType:'Website design',description,provider:{'@id':SITE+'/#organization'},areaServed:'BD',offers:[['Starter',8000],['Business',15000],['Pro',25000]].map(([n,p])=>({'@type':'Offer',name:'ReadySite '+n,price:p,priceCurrency:'BDT'}))});
  if(path==='visualization')nodes.push({'@type':'Service','@id':pageUrl+'#service',name:'Architectural Visualization',serviceType:'3D architectural rendering',description,provider:{'@id':SITE+'/#organization'},areaServed:'BD',hasOfferCatalog:{'@type':'OfferCatalog',name:'Visualization services',itemListElement:['Exterior renders','Interior renders','Walkthrough animation','360° virtual tours','3D floor plans','Marketing visuals'].map(n=>({'@type':'Offer',itemOffered:{'@type':'Service',name:n}}))}});
  if(cases[path]){const c=cases[path];nodes.push({'@type':'CreativeWork','@id':pageUrl+'#case',name:c.name+' case study',headline:title,description:c.about,image:SITE+c.image,creator:{'@id':SITE+'/#organization'},url:pageUrl,sameAs:c.live,inLanguage:'en'});}
  if(path==='work')nodes.push({'@type':'ItemList','@id':pageUrl+'#cases',name:'Case studies',itemListElement:Object.entries(cases).map(([p,c],i)=>({'@type':'ListItem',position:i+1,url:url(p),name:c.name}))});
  return {'@context':'https://schema.org','@graph':nodes};
}

function head(path,title,description,crumb,noindex=false){
  const pageUrl=url(path);const img=SITE+(cases[path]?.image||OG_DEFAULT);
  const imgType=img.endsWith('.webp')?'image/webp':'image/jpeg';
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}"/>`,
    `<meta name="robots" content="${noindex?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}"/>`,
    noindex?'':`<link rel="canonical" href="${pageUrl}"/>`,
    `<meta name="author" content="${NAME}"/>`,
    `<meta property="og:locale" content="en_US"/>`,
    `<meta property="og:site_name" content="${NAME}"/>`,
    `<meta property="og:type" content="${path.startsWith('work/')?'article':'website'}"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(description)}"/>`,
    `<meta property="og:url" content="${pageUrl}"/>`,
    `<meta property="og:image" content="${img}"/>`,
    `<meta property="og:image:type" content="${imgType}"/>`,
    cases[path]?'<meta property="og:image:width" content="1348"/><meta property="og:image:height" content="926"/>':'<meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>',
    `<meta property="og:image:alt" content="${esc(crumb?crumb+', '+NAME:NAME)}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${esc(title)}"/>`,
    `<meta name="twitter:description" content="${esc(description)}"/>`,
    `<meta name="twitter:image" content="${img}"/>`,
    `<meta name="geo.region" content="BD-13"/><meta name="geo.placename" content="Dhaka"/>`,
    noindex?'':`<script type="application/ld+json">${JSON.stringify(graphFor(path,title,description,crumb)).replace(/</g,'\\u003c')}</script>`
  ].filter(Boolean).join('');
}

// Strip the template's own SEO tags so each page gets exactly one clean set.
const template=(await readFile('dist/index.html','utf8'))
  .replace(/<title>.*?<\/title>/,'')
  .replace(/<meta (name|property)="(description|robots|author|og:[^"]+|twitter:[^"]+|geo\.[^"]+)"[^>]*\/?>/g,'')
  .replace(/<link rel="canonical"[^>]*\/?>/g,'')
  .replace(/<script type="application\/ld\+json">.*?<\/script>/g,'');
const render=h=>template.replace('</head>',h+'</head>');

for(const [path,title,description,crumb] of pages){
  const dir='dist/'+path;if(path)await mkdir(dir,{recursive:true});
  await writeFile((path?dir+'/':'dist/')+'index.html',render(head(path,title,description,crumb)));
}
await writeFile('dist/404.html',render(head('404','Page not found | AR Solution','This page doesn’t exist. Explore AR Solution’s work, services and contact details.',null,true)));

await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+pages.map(([p,,,,priority,freq])=>{
  const imgs=p==='visualization'?['picc-waterfront','andarkilla-night','campus-exterior','delta-tower','courtyard-lounge','living-room','dining-stair','bedroom'].map(n=>`<image:image><image:loc>${SITE}/assets/renders/ccube-${n}.webp</image:loc></image:image>`).join(''):cases[p]?`<image:image><image:loc>${SITE}${cases[p].image}</image:loc></image:image>`:'';
  return `  <url><loc>${url(p)}</loc><lastmod>${TODAY}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority>${imgs}</url>`;
}).join('\n')+'\n</urlset>\n');

await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('SEO: '+pages.length+' pages, sitemap.xml, robots.txt, 404.html');
