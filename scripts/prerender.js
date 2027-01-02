// Writes the page text and metadata into the built HTML, so both languages are readable without JavaScript.
import {readFileSync,writeFileSync,rmSync} from 'node:fs';
import {render,content,SITE_URL,EMAIL} from '../dist-ssr/entry-server.js';

const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const urls={hr:SITE_URL,en:SITE_URL+'en/'};
for(const [lang,file] of [['hr','dist/index.html'],['en','dist/en/index.html']]){
  const t=content[lang];
  const ld={'@context':'https://schema.org','@type':'ProfessionalService',name:'Luna by Split City Guide',url:urls[lang],email:EMAIL,description:t.description,areaServed:['Split','Dalmatia'],parentOrganization:{'@type':'Organization',name:'Split City Guide',url:'https://splitcityguide.net/'}};
  const head=`<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${urls[lang]}">
<link rel="alternate" hreflang="hr" href="${urls.hr}"><link rel="alternate" hreflang="en" href="${urls.en}"><link rel="alternate" hreflang="x-default" href="${urls.hr}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${urls[lang]}"><meta property="og:image" content="${SITE_URL}og.png"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`;
  const html=readFileSync(file,'utf8').replace(/<title>.*?<\/title>/,()=>head).replace('<!--app-->',()=>render(lang));
  writeFileSync(file,html);
}
rmSync('dist-ssr',{recursive:true,force:true});
