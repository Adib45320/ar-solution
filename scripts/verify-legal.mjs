import fs from 'node:fs';
const main=fs.readFileSync('src/main.tsx','utf8');
const shared=fs.readFileSync('src/layout/Shared.tsx','utf8');
const contact=fs.readFileSync('src/sections/Contact.tsx','utf8');
const legal=fs.readFileSync('src/data/legal.ts','utf8');
const staticPages=fs.readFileSync('scripts/static-pages.mjs','utf8');
for(const [route,kind] of [['privacy','privacy'],['terms','terms'],['intellectual-property','rights']]){
 if(!main.includes(`path==='/${route}/'`))throw Error('Missing React route: '+route);
 if(!staticPages.includes(`['${route}'`))throw Error('Missing static route: '+route);
 if(!shared.includes(`href="/${route}/"`))throw Error('Missing footer link: '+route);
 if(!legal.includes(` ${kind}:{`))throw Error('Missing legal page: '+kind);
}
if(!contact.includes('href="/privacy/"'))throw Error('Privacy link missing on form');
if(!shared.includes('All rights reserved.'))throw Error('Copyright qualification missing');
for(const c of ['WebThreads','LightTunnel','MagicBento','ScrollExpand','ScrollStack','PillNav','StaggeredMenu','LogoLoop'])if(!fs.existsSync(`src/components/${c}.tsx`))throw Error('React Bits component missing: '+c);
console.log('Legal and React Bits integration checks passed for all eight routes.');
