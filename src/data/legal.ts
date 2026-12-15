type Section = {id:string;title:string;paragraphs:string[]};
type Document = {category:string;title:string;intro:string;sections:Section[]};
export const legalDocuments:Record<'privacy'|'terms'|'rights',Document> = {
 privacy:{
  category:'PRIVACY / DATA PROTECTION',title:'Privacy Policy',
  intro:'How AR Solution handles information when you visit our website or contact the studio.',
  sections:[
   {id:'who-we-are',title:'Who we are',paragraphs:[
    'AR Solution is a Bangladesh-based digital agency. This policy concerns the public website at arsolutionbd.netlify.app, not the separate websites, platforms or applications we build for clients.',
    'For privacy questions or requests about personal information, contact arsolution45320@gmail.com.'
   ]},
   {id:'information',title:'Information involved',paragraphs:[
    'If you prepare an enquiry, you may enter your name, email address, company, chosen service and project description. The current website composes the message in your browser; it does not itself submit the information to an AR Solution database or automatically email it to us.',
    'If you choose to send the prepared message by email or WhatsApp, the message is handled through that service and reaches us only if you complete the sending process.',
    'When the site loads, the hosting or delivery provider may process technical information such as IP address, browser details, request times and security or diagnostic logs. Google Fonts may receive technical connection information when fonts are fetched.'
   ]},
   {id:'use',title:'Why information is used',paragraphs:[
    'When you contact us, we use the information you send to review and respond to your request, discuss potential services and maintain relevant business records.',
    'The site and its service providers may process technical information to deliver pages, maintain security, troubleshoot failures and prevent abuse. Processing is carried out on applicable lawful grounds, including responding to requested communications and legitimate operational purposes where permitted.'
   ]},
   {id:'sharing',title:'Services and disclosures',paragraphs:[
    'We do not sell enquiry information. Information may be handled by the communications provider you choose, hosting and infrastructure providers, or service providers that support our operations under appropriate arrangements.',
    'Email and WhatsApp are external platforms governed by their own terms and privacy policies. Social and project links may lead to independent websites with different privacy practices. Hosting and communications may involve processing or transfer outside Bangladesh, subject to applicable requirements.'
   ]},
   {id:'cookies',title:'Cookies and tracking',paragraphs:[
    'This version of the AR Solution website does not intentionally set first-party marketing or advertising cookies, and its application source contains no installed behavioural analytics pixel.',
    'The hosting platform or third-party resources may use technical mechanisms necessary to deliver or protect their services. If non-essential analytics or advertising tools are introduced, this policy and any necessary choices or consent controls must be updated before activation.'
   ]},
   {id:'retention',title:'Retention and security',paragraphs:[
    'A prepared form remains in browser memory until you navigate away or reload. If you send us an enquiry, we keep the received communication only as long as reasonably necessary for correspondence, legitimate business administration or applicable legal obligations.',
    'We use safeguards appropriate to systems under our control, but no online system can be guaranteed completely secure. Please do not include passwords, payment-card details, sensitive identification documents or other unnecessary sensitive information in project enquiries.'
   ]},
   {id:'rights',title:'Your choices and rights',paragraphs:[
    'Subject to applicable law, you may request access, correction, updating, deletion, portability or other action concerning information AR Solution holds about you, and may object to certain processing or withdraw consent where relevant.',
    'Contact arsolution45320@gmail.com with your request. We may need to verify that the request relates to you, and will respond under applicable requirements. We cannot directly delete independent copies held by an email, messaging or hosting provider.'
   ]},
   {id:'children',title:'Children',paragraphs:[
    'This website markets professional digital services and is not intended to request personal information from children. If information relating to a child was sent in error, contact us so it can be reviewed.'
   ]},
   {id:'changes',title:'Changes to this policy',paragraphs:[
    'We may revise this policy if our website, service providers or legal duties change. The current revision date appears above. Material changes will be reflected here.'
   ]}
  ]
 },
 terms:{
  category:'WEBSITE / TERMS OF USE',title:'Terms of Use',
  intro:'The conditions for browsing and using AR Solution’s public portfolio and website.',
  sections:[
   {id:'scope',title:'Scope',paragraphs:[
    'These terms apply to the public website at arsolutionbd.netlify.app. Please use the website lawfully and respectfully. If you do not agree with these terms, you may stop using it.',
    'These terms do not replace any signed proposal, statement of work, purchase order, licence agreement or other service contract. Project fees, deliverables, timelines, warranties, support and ownership are defined in the applicable written agreement.'
   ]},
   {id:'content',title:'Content and ownership',paragraphs:[
    'AR Solution reserves rights in its own original website writing, designs, brand elements and other materials to the extent it owns or controls those rights. All rights reserved except where permission, a third-party licence or applicable law provides otherwise.',
    'Client logos, third-party trademarks, screenshots, photographs, videos, fonts, libraries and software components remain subject to the rights of their respective owners. The appearance of a logo or project does not transfer ownership to AR Solution.',
    'You may view and share links to public pages. Reproducing substantial protected materials for commercial use requires permission from the relevant rights holder unless the law otherwise permits it.'
   ]},
   {id:'portfolio',title:'Portfolio and case studies',paragraphs:[
    'Portfolio examples illustrate work, relationships, in-house products and creative concepts. Project labels identify the nature of each showcase where relevant.',
    'A demonstration or concept should not be treated as a live commercial deployment, an endorsement or evidence of an ongoing contract. Third-party brand names are used for identification where appropriate.'
   ]},
   {id:'accuracy',title:'Information and availability',paragraphs:[
    'Site descriptions provide general information, not a binding offer or guarantee of specific results. We aim to keep content accurate but may update or remove it without notice.',
    'We do not promise uninterrupted availability or error-free operation of the public site. Nothing here excludes rights or duties that cannot lawfully be excluded.'
   ]},
   {id:'links',title:'External websites',paragraphs:[
    'Links may open independent client websites, social platforms, development previews and messaging services. AR Solution does not control those websites, and their own terms, policies and content apply.'
   ]},
   {id:'enquiries',title:'Enquiries and communications',paragraphs:[
    'Preparing an enquiry on this website does not create a service contract or automatically send a message. When you choose email or WhatsApp, you must send the message through that service yourself.',
    'Only provide information you have the right to share, and avoid submitting confidential credentials or sensitive records via this public contact form.'
   ]},
   {id:'law',title:'Applicable law and contact',paragraphs:[
    'These website terms are intended to be interpreted under applicable laws of Bangladesh, subject to any mandatory legal protections or jurisdictional rules.',
    'For questions about these terms, contact arsolution45320@gmail.com.'
   ]}
  ]
 },
 rights:{
  category:'COPYRIGHT / BRAND RIGHTS',title:'Intellectual Property & Credits',
  intro:'A clear distinction between AR Solution’s original work, client-owned materials and third-party tools.',
  sections:[
   {id:'ar-ownership',title:'AR Solution materials',paragraphs:[
    'AR Solution retains rights in its original brand elements, written content and other creative materials only to the extent those rights are owned by AR Solution or licensed to it. © 2026 AR Solution. All rights reserved as applicable.',
    'Nothing on this page overrides ownership, licence, usage or portfolio rights agreed separately with a client or collaborator.'
   ]},
   {id:'brands',title:'Client names, logos and marks',paragraphs:[
    'Client and collaborator names, logos, trademarks and other brand identifiers are the property of their respective owners. They are displayed, where appropriate, to identify work, collaborations or references—not to claim ownership.',
    'Inclusion does not by itself imply a brand has sponsored, certified or endorsed AR Solution. Brand materials should be published only when the intended use has appropriate permission or another lawful basis.'
   ]},
   {id:'visuals',title:'Images, videos and project previews',paragraphs:[
    'Screenshots, photographs, artwork, architectural renders and videos may include protected work belonging to clients, photographers, designers or other parties. Their rights remain with the relevant rights holders.',
    'Concept projects and sample interface compositions should be identified as concepts or demonstrations. A portfolio depiction does not transfer any third-party intellectual property.'
   ]},
   {id:'software',title:'Software and source credits',paragraphs:[
    'This website uses React and other software dependencies, and includes adapted React Bits visual components. Those tools are governed by their own licences and notices, not by AR Solution’s copyright statement.',
    'React Bits is maintained by David Haz. Consult the official React Bits project and licence for the version used. Other packages and fonts remain subject to their own applicable conditions.'
   ]},
   {id:'notice',title:'Rights concerns or correction requests',paragraphs:[
    'If you own material displayed here and believe it was included without permission, is credited inaccurately or should be removed, email arsolution45320@gmail.com.',
    'Please identify the page and material, explain your connection to it, and describe your requested correction, credit or removal. We will review credible notices in good faith and take appropriate action.'
   ]}
  ]
 }
};
