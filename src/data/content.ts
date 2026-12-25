export const nav=[{label:'Home',href:'/'},{label:'Services',href:'/services/'},{label:'Work',href:'/work/'},{label:'Visualization',href:'/visualization/'},{label:'ReadySite',href:'/readysite/'},{label:'About',href:'/about/'},{label:'Contact',href:'/contact/'}];
export const contact={email:'arsolution45320@gmail.com',whatsapp:'https://wa.me/8801763636997',phone:'+880 1763-636997',facebook:'https://www.facebook.com/profile.php?id=61570941069065',linkedin:'https://www.linkedin.com/company/ar-solution/'};
export const services=[
 {title:'Website Development',label:'DIGITAL EXPERIENCES',description:'Business websites and online stores, designed and coded by the same team.',details:'Custom business websites, designed and coded by the same team. If you need one quickly, start with ReadySite.',deliverables:['Responsive design & development','CMS and content structure','Performance & accessibility'],visual:'web',span:2},
 {title:'AI Automation',label:'INTELLIGENT SYSTEMS',description:'We automate the repeated tasks in your business that don’t need a person.',details:'We map the repeated work in your business, then automate the parts that don’t need a person.',deliverables:['Workflow design','AI-assisted business tools','API & system integrations'],visual:'ai',span:1},
 {title:'Custom Software & SaaS',label:'PRODUCT ENGINEERING',description:'Portals and internal tools built around how your team works.',details:'Internal tools, portals and customer-facing products. The DARK portal runs attendance, fees, classes and results for a coaching centre.',deliverables:['Product architecture','Business platforms','Custom operational tools'],visual:'software',span:1},
 {title:'Architectural Visualization',label:'SPACE & PERSPECTIVE',description:'Exterior and interior renders, walkthroughs and 360° tours by CCUBE ArchViz.',details:'Exterior and interior renders, walkthroughs and 360° tours from our own studio, CCUBE ArchViz.',deliverables:['Architectural 3D visualization','Interior & exterior renders','Animation & walkthroughs'],visual:'architecture',span:2}
];
export const supporting=[['UI/UX Design','Clear journeys. Considered interfaces.','Research, user flows, design systems and product screens.'],['Branding & Graphic Design','A visual identity that feels like you.','Logos, brand identities and campaign artwork.'],['Social Media Management','A consistent voice, wherever you meet.','Content planning, design and running your channels.'],['Digital Marketing','Strategy connected to business goals.','Campaign planning, creative testing and ad management.'],['SEO','Built to be discovered.','Technical fixes, content structure and ongoing improvements in search.'],['E-commerce Solutions','A better way to sell online.','Shopify and custom stores with catalogue, offers, checkout and cash on delivery.']];
export type CaseStudy={lede:string,client:string,industry:string,highlights:[string,string][],brief:string,approach:string,delivered:string[],gallery:{src:string,alt:string,caption:string}[]};
export const projects:{id:string,name:string,type:string,group:string,category:string,image:string,url:string,cta:string,description:string,services:string[],caseSlug?:string,featuredTitle?:[string,string]}[]=[
 {id:'darkedu',name:'DARK Education',type:'Client project',group:'Client projects',category:'Education · Website & platform',image:'/assets/dark-site-home.webp',url:'https://dark2.tech/',cta:'Visit website',description:'A study hub for Pearson Edexcel and Cambridge students, bringing past papers, books and focus tools together in one place.',services:['Website design','Frontend development','Study tools'],caseSlug:'dark',featuredTitle:['Find your focus.','Find your radiance.']},
 {id:'maze',name:'Maze Fragrance',type:'Client project',group:'Client projects',category:'E-commerce · Website',image:'/assets/maze-home.webp',url:'https://mazefragrance.com/',cta:'Visit website',description:'An online perfume store for long-lasting fragrance oils and attars, with custom combos, offers and cash on delivery across Bangladesh.',services:['E-commerce website','Combo builder','Offers & bestsellers'],caseSlug:'maze'},
 {id:'stickify',name:'Stickify BD',type:'Client project',group:'Client projects',category:'E-commerce · Shopify',image:'/assets/stickify-home.webp',url:'https://stickifybd.com/',cta:'Visit website',description:'Skins for laptops, phones, tablets and consoles, with a catalogue sorted so buyers can find their exact model.',services:['Shopify catalogue','Theme customization','Product data'],caseSlug:'stickify'},
 {id:'dark',name:'DARK 2.0 Portal',type:'Client project',group:'Client projects',category:'SaaS · Coaching management',image:'/assets/dark-home.webp',url:'https://app.dark2.tech/',cta:'Explore platform',description:'The private side of the DARK Education project. Admins, teachers and students manage attendance, fees, classes and results.',services:['Product design','Custom software','Coaching operations'],caseSlug:'dark'},
 {id:'olive',name:'Olive & Co.',type:'Concept / demo',group:'Concepts',category:'Real estate · Web design',image:'/assets/olive-home.webp',url:'https://olive-and-co-second.netlify.app/',cta:'View demo',description:'A concept site for a real estate agency. It is our own design exercise, not a client project.',services:['Concept design','Frontend development','Property presentation']}
];
export const caseStudies:Record<string,CaseStudy&{title:string,url:string,cta:string,image:string,category:string}>={
 dark:{title:'DARK Education',url:'https://dark2.tech/',cta:'Visit dark2.tech',image:'/assets/dark-site-home.webp',category:'Education · Website & platform',lede:'A public study site with past papers, books and a focus timer, plus a private portal where admins, teachers and students manage attendance, fees and results.',client:'DARK Education, Dhaka',industry:'Education',
  highlights:[],
  brief:'DARK teaches IGCSE and IAL students. It wanted a site that treats students as young adults and keeps past papers easy to find. It also needed one system to replace scattered spreadsheets and messages.',
  approach:'We built two connected products. dark2.tech is the public site, with past papers, books and the DARK Study focus tools. app.dark2.tech is the portal, where admins, teachers and students each see only what they need. Passwords are hashed, sessions are kept on the server, and two-factor sign-in is optional.',
  delivered:['Brand-led website design','Past papers & books library','DARK Study focus timer & planner','Coaching management portal','Role-based access','Attendance, fees & results'],
  gallery:[{src:'/assets/cases/dark-pastpapers.webp',alt:'DARK past papers page with Cambridge and Edexcel options',caption:'Past papers by board and level'},{src:'/assets/cases/dark-study.webp',alt:'DARK Study focus timer and daily goal',caption:'DARK Study: focus timer and daily goals'},{src:'/assets/cases/dark-portal.webp',alt:'DARK portal sign-in with admin, teacher and student roles',caption:'Secure portal with three roles'},{src:'/assets/dark-home.webp',alt:'DARK coaching management platform',caption:'Coaching management workspace'}]},
 maze:{title:'Maze Fragrance',url:'https://mazefragrance.com/',cta:'Visit mazefragrance.com',image:'/assets/maze-home.webp',category:'E-commerce · Website',lede:'A store for perfume oils and attars. Shoppers can filter by scent and build their own discounted combo.',client:'Maze Fragrance, Bangladesh',industry:'Retail · Fragrance',
  highlights:[],
  brief:'Maze sells many scents in small, affordable sizes. Customers needed to browse by who a scent is for and how it smells, and the brand wanted people to try more than one at a time.',
  approach:'We put filters for him, her and unisex at the top of the shop and scent notes on every card. The combo builder lets customers mix scents into one discounted pack. Checkout takes cash on delivery across Bangladesh.',
  delivered:['Storefront design','Combo builder with discounts','Filters by audience & price','Offers, featured & bestsellers','Cart & checkout with COD','Store admin'],
  gallery:[{src:'/assets/cases/maze-shop.webp',alt:'Maze shop grid with combo deals and filters',caption:'Shop with combo deals and filters'},{src:'/assets/maze-home.webp',alt:'Maze Fragrance homepage hero',caption:'Homepage and combo call-to-action'}]},
 stickify:{title:'Stickify BD',url:'https://stickifybd.com/',cta:'Visit stickifybd.com',image:'/assets/stickify-home.webp',category:'E-commerce · Shopify',lede:'Skins for laptops, phones, tablets and consoles, with a catalogue sorted so buyers can find their exact model.',client:'Stickify BD, Dhaka',industry:'E-commerce · Tech accessories',
  highlights:[['2,000+','Devices in the catalogue'],['1,500+','Laptop models organised'],['8','Laptop brands to browse']],
  brief:'With thousands of device models, customers struggled to find the right skin. Adding each new device by hand was slow and led to mistakes.',
  approach:'We rebuilt the catalogue around the device: brand first, then model, with consistent names, links and image descriptions. Product data was prepared in sheets and imported in batches. We also customised the store’s Impact theme to match the brand.',
  delivered:['Catalogue structure','Bulk product data & imports','Brand-first navigation','Theme customization','Image naming & alt text','Collection setup'],
  gallery:[{src:'/assets/cases/stickify-magstick.webp',alt:'Stickify homepage featuring MagStick cardholders',caption:'Homepage and product launches'},{src:'/assets/cases/stickify-lifestyle.webp',alt:'Stickify lifestyle photos of skinned laptop and phone',caption:'Lifestyle-led product storytelling'}]}
};
export const process:[string,string][]=[['Talk','You explain the goal, the budget and the deadline. We ask questions until the job is clear.'],['Design','You see the main screens and approve the direction before we code.'],['Build','We develop it, connect your tools and test it on phones and computers.'],['Launch and care','We put it live, then fix and improve it with you.']];

export const vizOfferings:[string,string][]=[
 ['Exterior renders','Photoreal views of the building in its setting, at the time of day that shows it best.'],
 ['Interior renders','Furnished and lit rooms, so buyers can judge the space.'],
 ['Walkthrough animation','Camera paths through and around the project, ready for launch videos.'],
 ['360° virtual tours','Interactive panoramas buyers can explore on a phone or in the sales office.'],
 ['3D floor plans','Top-down 3D layouts that make a floor plan easy for anyone to read.'],
 ['Marketing visuals','Render-led artwork for brochures, hoardings, websites and social media.']
];
export const vizAudience=['Architects & design studios','Real estate developers','Interior designers','Landowners & joint-venture pitches','Property marketing teams'];
export const vizProcess:[string,string][]=[
 ['Brief & drawings','Share your CAD, SketchUp or Revit files or sketches, references and the views you need.'],
 ['Model & camera angles','We build the 3D model and agree the camera angles with you before detailing.'],
 ['Materials & lighting','Materials, landscape, lighting and people are added, with revision rounds built in.'],
 ['Final delivery','High-resolution stills and video, ready for print, web and presentations.']
];
// Add finished renders here: {src:'/assets/renders/name.webp',alt:'What the image shows',caption:'Project · Exterior'}
export const renders:{src:string,alt:string,caption:string}[]=[
 {src:'/assets/renders/ccube-picc-waterfront.webp',alt:'Pavilion-style convention buildings reflected in still water at dusk',caption:'PICC · Exterior, waterfront'},
 {src:'/assets/renders/ccube-andarkilla-night.webp',alt:'Arched colonnade and reflecting pools lit at night',caption:'Andarkilla competition · Night exterior'},
 {src:'/assets/renders/ccube-campus-exterior.webp',alt:'Timber-and-glass institutional building beyond a curved brick path and lawn',caption:'Institutional campus · Exterior'},
 {src:'/assets/renders/ccube-delta-tower.webp',alt:'Three views of a high-rise residential tower at dusk',caption:'Delta Tower, Chittagong · Exterior'},
 {src:'/assets/renders/ccube-courtyard-lounge.webp',alt:'Open courtyard lounge with a yellow-leafed tree and an outdoor fireplace',caption:'Residence · Courtyard lounge'},
 {src:'/assets/renders/ccube-living-room.webp',alt:'Living room opening onto a planted terrace',caption:'Residence · Living room'},
 {src:'/assets/renders/ccube-dining-stair.webp',alt:'Double-height dining and kitchen space with a floating timber staircase',caption:'Residence · Dining & stair'},
 {src:'/assets/renders/ccube-bedroom.webp',alt:'Calm master bedroom in warm white with a feature wall',caption:'Residence · Master bedroom'}
];

/* feature, Starter, Business, Pro */
export const compare:[string,string|boolean,string|boolean,string|boolean][]=[
  ['Pages or sections','1 page','Up to 5','Up to 5'],
  ['Your logo, photos and colours',true,true,true],
  ['WhatsApp and call buttons',true,true,true],
  ['Bangla and English switch',false,true,true],
  ['Booking or order form',false,true,true],
  ['Your own domain connected',false,true,true],
  ['Google Maps and basic SEO',false,true,true],
  ['Custom-designed section',false,false,true],
  ['Google Business Profile setup',false,false,true],
  ['Facebook Pixel and analytics',false,false,true],
  ['Three rounds of changes',false,false,true],
  ['Free care',false,false,'1 month'],
  ['Price','৳8,000','৳15,000','৳25,000']
];
