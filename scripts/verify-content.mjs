import fs from 'node:fs';
import path from 'node:path';
const read=(p)=>fs.readFileSync(p,'utf8');
const fail=(m)=>{throw new Error(m)};
const studio=read('src/sections/Studio.tsx');
const port=read('src/sections/Portfolio.tsx');
const css=read('src/refinement.css');
const partners=JSON.parse(read('src/data/partners.json'));
const components=['WebThreads','LightTunnel','MagicBento','ScrollExpand','ScrollStack','PillNav','StaggeredMenu','LogoLoop','SpecularButton','SplitText','BlurText','GradientText','ScrollReveal','AnimatedContent','Magnet','GlareHover'];
for(const c of components){if(!fs.existsSync('src/components/'+c+'.tsx'))fail('Missing React Bits component '+c);}
for(const p of partners){if(p.src && !fs.existsSync('public'+p.src))fail('Missing brand asset '+p.name+': '+p.src);}
const names=partners.map(p=>p.name);
for(const name of ['Suvastu Real Estate Ltd.','Stickify BD','Enzotec Filtration','DARK 2.0'])if(!names.includes(name))fail('Missing featured brand '+name);
if(names.includes('Exam Essentials'))fail('Exam Essentials should have been removed');
if(names.length!==new Set(names).size)fail('Duplicate partner names');
if(fs.existsSync('public/assets/partners/examessentials.webp'))fail('Exam Essentials asset should be removed');
if(studio.includes('INDEPENDENT DIGITAL STUDIO')||studio.includes('Partners featured on our previous website'))fail('Unwanted editorial text remains');
if(!port.includes('showSuvastu&&<SuvastuFeature/>'))fail('Suvastu featured filtering not fixed');
if(!studio.includes('<LogoLoop ')||!studio.includes('<WebThreads ')||!studio.includes('<LightTunnel '))fail('Original React Bits imports are missing');
if(!port.includes('<ScrollExpand ')||!port.includes('<GlareHover '))fail('Original portfolio effects are missing');
if(!css.includes('.enzotec-feature'))fail('Enzotec presentation CSS missing');
for(const file of ['public/assets/suvastu-preview.mp4','public/assets/stickify-home.webp','public/assets/dark-home.webp','public/assets/suvastu-logo.webp'])if(!fs.existsSync(file))fail('Missing project media '+file);
console.log(`Content verification passed: ${components.length} React Bits components, ${partners.length} carousel brands, 4 required featured names, source project media.`);
