const fs=require('fs'),http=require('http'),path=require('path'),{chromium}=require('playwright');
const P=path.join(__dirname,'../../../public'),O=__dirname;
const R='#b4472f',C='#f8f1e2',I='#3a2c22';
const pin=(f,h)=>`<path d="M31.3 61 C25.5 52 11 41 11 26 A20 20 0 0 1 23.41 7.5 A13 13 0 0 0 41.24 11.1 A13 13 0 0 0 50.99 26.45 A20 20 0 0 1 51 26 C51 41 36.5 52 31.3 61Z" fill="${f}"/><circle cx="30.6" cy="26.3" r="6.4" fill="${h}"/><g fill="${f}"><circle cx="55.6" cy="11.8" r="2.2"/><circle cx="58" cy="19.6" r="1.5"/><circle cx="51.4" cy="5.6" r="1.2"/></g>`;
// centred on the hole in the pin (x = 30.6); pad so the crumbs stay inside the circular crop
const pic=(bg,f)=>`<body style="margin:0;background:${bg}"><svg width="1080" height="1080" viewBox="-11.4 -9.5 84 84">${pin(f,bg)}</svg>`;
const mark=(s,f=R,h=C)=>`<svg width="${s}" height="${s}" viewBox="5 3.5 59 59">${pin(f,h)}</svg>`;
const ic={
 play:`<g transform="translate(-29.5 -33) ">${pin(R,C)}</g>`,
 guess:`<text x="0" y="21" text-anchor="middle" font-family="IM Fell English" font-size="74" fill="${R}" stroke="${R}" stroke-width="2.2">?</text>`,
 stories:`<g fill="none" stroke="${R}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M0 -15C-8 -21 -18 -21 -26 -18V16C-18 13 -8 13 0 19C8 13 18 13 26 16V-18C18 -21 8 -21 0 -15V19"/><path d="M-19 -9C-15 -10 -11 -9 -7 -7M-19 -1C-15 -2 -11 -1 -7 1M19 -9C15 -10 11 -9 7 -7M19 -1C15 -2 11 -1 7 1"/></g>`,
 answers:`<g fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle r="24" stroke-width="3.4"/><path d="M-11 1L-3 9L12 -8"/></g>`};
const cover=k=>`<body style="margin:0;background:${C}"><svg width="1080" height="1920" viewBox="-54 -96 108 192"><circle r="45" fill="none" stroke="#dccdb0" stroke-width=".8"/><g transform="scale(.82)">${ic[k]}</g></svg>`;
const banner=`<link rel=stylesheet href="/fonts/fonts.css"><script src="/vendor/topojson-client.min.js"></script><body style="margin:0;background:#efe4cb;width:2560px;height:1440px;position:relative;overflow:hidden">
<svg id=m width=2560 height=1440 style="position:absolute;inset:0"></svg>
<div style="position:absolute;inset:0;background:radial-gradient(ellipse 900px 330px at 50% 50%,${C} 62%,rgba(248,241,226,0) 100%)"></div>
<div style="position:absolute;left:557px;top:509px;width:1446px;height:422px;display:flex;align-items:center;justify-content:center;gap:44px;color:${I}">${mark(290)}
<div><div style="font:190px/1 'IM Fell English'">Mapetite</div>
<div style="height:4px;background:${R};margin:22px 0 14px"></div>
<div style="font:italic 60px/1.1 'IM Fell English';white-space:nowrap">Where was this dish born?</div>
<div style="font:700 34px/1 'Courier Prime';letter-spacing:4px;margin-top:16px;white-space:nowrap">NEW DISH DAILY · MAPETITE.FUN</div></div></div>
<script>(async()=>{const t=await(await fetch('/map/countries-50m.json')).json();const X=l=>(l+180)/360*2560,Y=l=>760-l*8.2;
let s='';for(let g=-180;g<=180;g+=20)s+='<path d="M'+X(g)+' 0V1440" stroke="#d3c19c" stroke-width="2"/>';for(let g=-80;g<=80;g+=20)s+='<path d="M0 '+Y(g)+'H2560" stroke="#d3c19c" stroke-width="2"/>';
for(const f of topojson.feature(t,t.objects.countries).features){if(!f.geometry||f.id=='010')continue;const q=f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
const uw=r=>{let o=0,l=null;return r.map(c=>{if(l!==null){if(c[0]-l>180)o-=360;if(c[0]-l<-180)o+=360}l=c[0];return[c[0]+o,c[1]]})};
for(const w of [-360,0,360])s+='<path d="'+q.map(p=>p.map(r=>'M'+uw(r).map(c=>X(c[0]+w).toFixed(1)+' '+Y(c[1]).toFixed(1)).join('L')+'Z').join('')).join('')+'" fill="#e0cda4" stroke="#a98f66" stroke-width="2" fill-rule="evenodd"/>'}
for(const [a,b,c] of [[-100,45,'#b4472f'],[-102,22,'#3f7473'],[-64,-36,'#cf9a2b'],[-5,50,'#cf9a2b'],[106,48,'#6d7b3c'],[137,-25,'#7a4a63'],[140,37,'#b4472f'],[121,14,'#3f7473']])s+='<g transform="translate('+X(a)+' '+Y(b)+') scale(1.5) translate(-31.3 -61)"><path d="M31.3 61C25.5 52 11 41 11 26A20 20 0 0 1 51 26C51 41 36.5 52 31.3 61Z" fill="'+c+'"/><circle cx="31" cy="26" r="6.4" fill="#f8f1e2"/></g>';
document.getElementById('m').innerHTML=s;await document.fonts.ready;window.ok=1})()</script>`;
const pages={'/a':pic(C,R),'/b':pic(R,C),'/banner':banner,'/wm':`<body style="margin:0;background:transparent"><div style="width:150px;height:150px">${mark(150)}</div>`};
for(const k in ic)pages['/h-'+k]='<link rel=stylesheet href="/fonts/fonts.css">'+cover(k);
const img=f=>`data:image/png;base64,${fs.readFileSync(O+'/'+f).toString('base64')}`;
pages['/preview']=()=>`<body style="margin:0;background:#fff;font:28px sans-serif;width:1400px;padding:30px;box-sizing:border-box">
<div style="display:flex;gap:40px;align-items:center">${['profile-picture.png','profile-picture-cream.png'].map(f=>[260,98,40].map(s=>`<img src="${img(f)}" style="width:${s}px;border-radius:50%">`).join('')).join('')}</div>
<div style="background:#111;display:flex;gap:40px;align-items:center;padding:20px;margin:20px 0">${['profile-picture.png','profile-picture-cream.png'].map(f=>[150,40].map(s=>`<img src="${img(f)}" style="width:${s}px;border-radius:50%">`).join('')).join('')}<img src="${img('youtube-watermark.png')}"></div>
<div style="display:flex;gap:30px;margin-bottom:20px">${Object.keys(ic).map(k=>`<div style="width:170px;height:170px;border-radius:50%;background:url(${img('highlight-'+k+'.png')}) center/170px"></div>`).join('')}</div>
<img src="${img('youtube-banner.png')}" style="width:1000px;display:block"><p>mobile crop</p><div style="width:850px;height:233px;background:url(${img('youtube-banner.png')}) center/1408px"></div>`;
const srv=http.createServer((q,r)=>{let p=pages[q.url];if(typeof p=='function')p=p();if(p){r.setHeader('content-type','text/html');return r.end('<!doctype html><meta charset=utf-8>'+p)}const f=path.join(P,q.url);if(fs.existsSync(f)){if(f.endsWith('css'))r.setHeader('content-type','text/css');return r.end(fs.readFileSync(f))}r.statusCode=404;r.end()}).listen(0,async()=>{
const u='http://localhost:'+srv.address().port,b=await chromium.launch();
const shot=async(r,f,w,h,o={})=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.goto(u+r);await p.evaluate(()=>document.fonts.ready);if(r=='/banner')await p.waitForFunction('window.ok');await p.screenshot({path:O+'/'+f,...o});await p.close()};
await shot('/b','profile-picture.png',1080,1080);await shot('/a','profile-picture-cream.png',1080,1080);await shot('/banner','youtube-banner.png',2560,1440);await shot('/wm','youtube-watermark.png',150,150,{omitBackground:true});
for(const k in ic)await shot('/h-'+k,'highlight-'+k+'.png',1080,1920);
await shot('/preview','preview.png',1400,1640);await b.close();srv.close()});
