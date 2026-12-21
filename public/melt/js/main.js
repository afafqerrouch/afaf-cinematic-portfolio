'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#menu');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const gallery=document.querySelector('#gallery');
const cards=[...gallery.children],prev=document.getElementById('prev'),next=document.getElementById('next');
const galleryMobile=matchMedia('(max-width:850px)');
let activeCard=0;
function showCard(index,animate=true){
  activeCard=Math.max(0,Math.min(cards.length-1,index));
  if(!galleryMobile.matches){
    gallery.scrollLeft=0;
    cards.forEach(card=>{card.inert=false;card.removeAttribute('aria-hidden')});
    prev.disabled=true;next.disabled=true;
    return;
  }
  gallery.scrollTo({left:cards[activeCard].offsetLeft-cards[0].offsetLeft,behavior:animate&&!reduced.matches?'smooth':'instant'});
  cards.forEach((card,i)=>{card.inert=i!==activeCard;card.setAttribute('aria-hidden',String(i!==activeCard));});
  prev.disabled=activeCard===0;next.disabled=activeCard===cards.length-1;
}
prev.addEventListener('click',()=>showCard(activeCard-1));
next.addEventListener('click',()=>showCard(activeCard+1));
galleryMobile.addEventListener('change',()=>showCard(activeCard,false));
let resizeGallery;window.addEventListener('resize',()=>{clearTimeout(resizeGallery);resizeGallery=setTimeout(()=>showCard(activeCard,false),100)});
showCard(0,false);
const flavors=[['Deep & daring.','A rich chocolate shell with a beautifully intense cocoa character.','K05','Dark chocolate bonbon','#efd2c1'],['Nutty & delightful.','Roasted hazelnuts meet a silky chocolate and caramel center.','K06','Open hazelnut bonbon','#ead8be'],['Golden & silky.','A luscious ribbon of caramel for a soft, indulgent finish.','K04','Golden caramel ribbon','#edc08f']];
function selectFlavor(i){const f=flavors[i];document.querySelectorAll('[data-select]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.select===i)));document.querySelector('#flavor-title').textContent=f[0];document.querySelector('#flavor-desc').textContent=f[1];const img=document.querySelector('#flavor-img');img.srcset=`assets/visuals/${f[2]}-mobile.webp 720w, assets/visuals/${f[2]}.webp 1400w`;img.src=`assets/visuals/${f[2]}.webp`;img.alt=f[3];document.querySelector('#flavor-index').textContent=`0${i+1} / 03`;document.querySelector('.flavors').style.background=f[4]}
document.querySelectorAll('[data-select]').forEach(b=>b.addEventListener('click',()=>selectFlavor(+b.dataset.select)));document.querySelectorAll('[data-flavor]').forEach(b=>b.addEventListener('click',()=>{selectFlavor(+b.dataset.flavor);document.querySelector('#flavors').scrollIntoView({behavior:reduced.matches?'auto':'smooth'})}));
const section=document.querySelector('.journey'),canvas=document.querySelector('#sequence'),ctx=canvas.getContext('2d'),poster=document.querySelector('#poster');
const phases=[['THE ORIGIN','It begins<br>with a bean.','Every extraordinary bite starts somewhere.'],['THE EXPLOSION','Unlock the<br>extraordinary.','The first crack reveals the richness within.'],['THE MELT','Let it<br>melt.','A silky ribbon of pure chocolate.'],['THE FLAVOR','A symphony<br>of flavors.','Golden caramel meets roasted hazelnuts.'],['THE CREATION','Crafted to<br>perfection.','A little masterpiece takes shape.'],['PURE INDULGENCE','Made to<br>melt.','The sweetest moment is yours.']];
let mobile=innerWidth<=850,count=mobile?112:336,cache=new Map(),pending=new Set(),failed=new Set(),generation=0,target=0,lastPhase=-1,active=0,progress=0,scheduled=false,trigger=null,near=false,visible=false,paintQueued=false,lastDraw=-1;
const extendedFrame=i=>i>=25&&i<=35;
const path=i=>`assets/seq/${mobile?'chocolate-mobile':'chocolate'}/frame_${String(i).padStart(4,'0')}.webp?v=${mobile?15:13}`;
if(mobile&&!reduced.matches)poster.src=path(0);
function draw(){if(paintQueued||!visible)return;paintQueued=true;requestAnimationFrame(()=>{paintQueued=false;paint()})}
// Match the surrounding section to the actual frame, with soft edge blending.
const frameColors = {"chocolate":[[243,224,210],[243,224,210],[243,224,210],[243,223,209],[243,224,210],[243,224,210],[243,224,210],[243,224,208],[243,224,210],[243,224,210],[243,224,209],[243,224,209],[243,224,210],[243,224,209],[243,224,210],[243,224,210],[243,224,210],[243,223,210],[243,223,210],[243,224,210],[243,224,210],[243,224,209],[243,224,210],[243,224,209],[243,224,210],[243,224,210],[243,224,210],[243,224,210],[243,223,209],[243,223,209],[243,224,210],[243,223,209],[243,224,209],[243,223,209],[243,224,209],[244,224,210],[250,225,209],[250,225,208],[250,226,209],[250,226,208],[250,225,209],[250,225,209],[250,225,209],[249,225,208],[249,225,208],[250,225,209],[250,226,208],[250,224,209],[250,225,208],[250,226,208],[250,224,208],[250,225,208],[250,225,208],[249,225,208],[250,225,209],[250,224,210],[250,225,208],[250,225,208],[250,225,209],[250,226,209],[249,226,209],[250,225,209],[251,224,206],[250,226,209],[250,224,207],[250,224,208],[251,224,208],[251,224,207],[250,225,207],[251,226,207],[250,225,207],[250,225,206],[251,223,200],[251,221,196],[251,223,202],[251,224,204],[251,223,202],[252,222,198],[252,222,197],[252,222,198],[251,222,198],[251,221,198],[252,221,198],[251,222,198],[251,222,202],[251,223,205],[251,222,201],[250,223,201],[249,225,203],[247,225,206],[249,225,206],[249,225,205],[248,225,205],[248,225,205],[249,225,206],[249,225,207],[248,226,206],[247,226,206],[247,225,206],[247,225,206],[247,225,206],[247,226,206],[247,225,206],[247,226,208],[247,226,208],[247,226,208],[247,226,207],[247,226,207],[247,226,207],[247,226,207],[247,226,207],[248,225,208],[248,225,208],[248,225,208],[248,225,208],[248,225,208],[248,225,208],[248,225,208],[248,225,208],[248,224,208],[248,224,207],[248,224,209],[248,225,209],[249,225,208],[249,224,210],[249,224,209],[249,225,210],[249,225,209],[249,225,209],[248,225,209],[249,225,209],[249,224,209],[248,225,209],[248,224,208],[249,225,207],[249,224,208],[249,225,207],[249,224,207],[249,224,207],[249,225,208],[249,224,208],[249,224,207],[249,224,207],[249,224,209],[249,224,208],[250,225,209],[250,225,209],[250,226,210],[250,227,210],[250,226,211],[250,226,210],[250,227,210],[250,225,209],[249,225,208],[249,224,208],[249,225,209],[249,224,208],[249,225,208],[250,224,209],[250,225,209],[249,224,208],[249,224,208],[249,224,208],[249,225,207],[249,225,207],[249,225,208],[249,226,208],[249,226,208],[250,226,208],[250,228,212],[250,227,211],[250,227,211],[249,226,208],[249,225,208],[249,225,208],[249,226,209],[250,226,209],[249,226,210],[249,226,209],[249,225,209],[250,227,209],[249,227,209],[249,226,208],[250,226,209],[249,226,209],[249,227,209],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[250,226,212],[251,226,212],[251,226,211],[251,226,211],[251,226,210],[251,226,210],[251,226,210],[251,226,211],[250,227,210],[250,227,210],[251,226,210],[250,227,210],[250,227,210],[250,227,210],[250,227,211],[250,226,211],[250,227,211],[250,226,210],[249,226,210],[249,226,210],[249,226,210],[249,226,210],[249,226,210],[250,226,210],[250,226,210],[250,226,210],[249,226,210],[249,227,211],[249,227,211],[250,227,211],[250,227,211],[249,227,210],[249,227,210],[249,227,210],[250,227,210],[249,227,210],[249,227,210],[249,226,209],[249,226,209],[249,226,210],[249,227,211],[249,227,211],[249,227,210],[249,225,209],[248,225,209],[248,225,209],[248,225,209],[249,225,209],[248,225,209],[248,224,209],[248,225,209],[248,225,209],[249,225,211],[249,225,211],[248,225,209],[248,224,209],[249,224,209],[248,225,210],[248,225,209],[248,225,209],[248,225,209],[248,225,209],[248,226,210],[248,226,210],[248,226,210],[248,226,209],[249,225,210],[249,225,210],[249,225,210],[250,225,211],[249,225,210],[249,225,210],[249,225,210],[249,225,210],[249,225,210],[249,225,210],[250,225,210],[250,225,211],[249,225,210],[249,226,211],[249,226,211],[249,226,211],[249,226,211],[249,226,211],[249,226,211],[250,225,211],[249,224,210],[249,227,210],[250,226,211],[250,227,211],[249,226,211],[250,226,212],[250,226,212],[250,226,211],[250,226,212],[250,225,210],[250,226,211],[250,226,211],[250,226,211],[250,227,211],[249,226,211],[250,226,211],[250,226,211],[250,225,211],[250,226,212],[250,226,212],[250,226,212],[249,226,211],[249,225,211],[249,225,211],[250,227,212],[250,226,212],[250,226,212],[250,225,210],[250,225,209],[250,225,209],[250,226,207],[251,226,208],[250,227,207],[251,226,207],[252,226,206],[252,226,206],[251,226,206],[251,225,206],[251,225,206],[251,226,207],[253,226,206],[252,225,205],[251,225,205],[251,225,206],[250,224,205],[250,226,205],[250,225,206],[251,227,206],[250,226,206],[250,226,204],[251,227,205],[250,227,205],[250,225,204],[250,225,204],[250,225,203]],"chocolate-mobile":[[243,223,209],[243,223,208],[243,223,208],[243,223,208],[243,224,209],[243,223,209],[243,223,209],[243,224,208],[243,223,209],[243,223,209],[243,224,208],[243,224,210],[249,225,208],[250,225,209],[250,227,210],[250,226,209],[249,226,208],[250,226,209],[250,225,210],[250,226,209],[250,226,208],[250,225,208],[251,225,207],[248,225,204],[252,222,196],[251,223,200],[251,222,198],[251,222,198],[251,222,200],[247,225,206],[248,225,205],[249,226,208],[248,225,205],[247,225,205],[248,226,207],[248,226,206],[247,226,206],[249,224,208],[249,225,209],[248,225,208],[247,224,208],[248,224,208],[249,225,208],[249,225,208],[248,225,208],[249,225,208],[249,225,208],[249,225,208],[249,225,209],[249,226,209],[249,226,209],[249,225,209],[249,225,209],[249,226,209],[249,226,209],[249,226,208],[249,227,210],[249,226,208],[249,225,208],[249,226,208],[249,226,208],[249,226,208],[250,226,210],[250,226,210],[250,226,211],[250,226,210],[251,226,210],[251,226,210],[252,227,209],[249,226,210],[249,226,211],[250,226,211],[249,227,211],[250,227,209],[249,226,210],[249,227,210],[249,227,210],[249,227,209],[249,227,211],[249,224,209],[247,225,207],[247,225,211],[247,224,210],[249,225,211],[248,225,211],[249,225,210],[247,224,207],[250,225,210],[250,225,210],[250,225,210],[249,225,209],[249,225,211],[249,226,211],[249,226,210],[250,226,210],[250,225,211],[250,226,210],[250,225,211],[250,226,210],[249,226,211],[250,225,212],[249,225,212],[249,225,209],[249,226,208],[253,227,207],[251,227,207],[249,225,206],[251,224,205],[250,224,205],[250,226,204],[251,225,205],[250,225,205]]};
const mobileZoom = [1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.309, 1.2796, 1.237, 1.1866, 1.1334, 1.083, 1.0404, 1.011, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.021, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.299, 1.28, 1.262, 1.244, 1.231, 1.222, 1.21, 1.174, 1.174, 1.174, 1.174, 1.174, 1.174, 1.174, 1.227, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.235, 1.027, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0];
function paint(){
 if(!ctx||!cache.size||!visible)return;
 let best=-1,dist=Infinity;
 for(const i of cache.keys()){if(Math.abs(i-target)<dist){best=i;dist=Math.abs(i-target)}}
 if(best===lastDraw)return;
 lastDraw=best;
 const img=cache.get(best),w=canvas.width,h=canvas.height;
 const portrait=mobile&&innerHeight>500;
 // The flowing ribbon enters through the top of the original source frame.
 // Ease the framing in and out across adjoining frames, not at a hard scene cut.
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
 // Mobile: keep the original bean framing, and extend the incoming liquid
 // to the viewport top during the first pour rather than exposing a cut edge.
 const flow=portrait?smooth((best-14)/6)*smooth((86-best)/8):0;
 const sourceHeight=img.height;
 // A single original ribbon, no composited second image.
 const elongation=portrait?smooth((best-22)/5)*smooth((39-best)/5):0;
 const stretch=1+0.38*elongation;
 // Keep the original framing of the bean; introduce the lower ribbon only on portrait screens.
 const zoom=portrait?(best>=22&&best<=39?1+.40*elongation+.32*smooth((best-34)/5)*(1-elongation):mobileZoom[best]):1;
 const scale=Math.min(w/img.width*zoom,h/(sourceHeight*stretch));
 const iw=img.width*scale,ih=sourceHeight*scale*stretch,x=(w-iw)/2,y=(h-ih)/2*(1-flow);
 // The source is genuinely cropped at the bottom in mobile frames 19–35.
 // Continue that liquid to the canvas boundary instead of fading a cut edge.
 const lowerFlow=portrait && best>=18 && best<=39 ? smooth((best-18)/1)*smooth((40-best)/4):0;
 const extra=Math.max(0,h-y-ih)*lowerFlow;
 const drawnHeight=ih+extra;
 const rgb=frameColors[mobile?'chocolate-mobile':'chocolate'][best];
 const solid=`rgb(${rgb.join(',')})`,clear=`rgba(${rgb.join(',')},0)`;
 section.style.setProperty('--journey-bg',solid);
 ctx.fillStyle=solid;ctx.fillRect(0,0,w,h);
 // Only the first mobile pour has a visible gap above the source image.
 // Extend its existing upper strip continuously, with the original horizontal
 // geometry and highlights, so the chocolate enters from the viewport edge.
 if(portrait && best>=16 && best<=20 && y>0.5){
  const strip=Math.max(2,Math.round(sourceHeight*.13));
  const stripHeight=strip*ih/sourceHeight;
  ctx.drawImage(img,0,0,img.width,strip,x,0,iw,y+stripHeight);
  ctx.drawImage(img,0,strip,img.width,sourceHeight-strip,x,y+stripHeight,iw,ih-stripHeight);
 }else if(extra>0.5){
  // Preserve the upper portion; progressively expand the lower ribbon.
  // Adjacent strips share their exact destination boundaries.
  const mapY=t=>y+ih*t+extra*t*t*t;
  const step=4;
  for(let sy=0;sy<sourceHeight;sy+=step){
   const ey=Math.min(sourceHeight,sy+step);
   const dy=mapY(sy/sourceHeight),de=mapY(ey/sourceHeight);
   ctx.drawImage(img,0,sy,img.width,ey-sy,x,dy,iw,de-dy+.35);
  }
 }else{
  ctx.drawImage(img,0,0,img.width,sourceHeight,x,y,iw,ih);
 }
 // Feather only the outer edges, leaving the central product and framing intact.
 const fx=Math.max(1,iw*.045),fy=Math.max(1,ih*.045);
 function blend(x0,y0,x1,y1,rx,ry,rw,rh){
  const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,solid);g.addColorStop(1,clear);ctx.fillStyle=g;ctx.fillRect(rx,ry,rw,rh);
 }
 blend(x,y,x+fx,y,x,y,fx,drawnHeight);
 blend(x+iw,y,x+iw-fx,y,x+iw-fx,y,fx,drawnHeight);
 if(flow<0.01) blend(x,y,x,y+fy,x,y,iw,fy);
 if(!(portrait && best>=19 && best<=35) && (flow<0.01 || drawnHeight<h-2)) blend(x,y+drawnHeight,x,y+drawnHeight-fy,x,y+drawnHeight-fy,iw,fy);
 poster.hidden=true;
}
function resize(){const dpr=Math.min(devicePixelRatio||1,mobile?1.5:2);const r=canvas.getBoundingClientRect();canvas.width=Math.max(1,Math.round(r.width*dpr));canvas.height=Math.max(1,Math.round(r.height*dpr));lastDraw=-1;draw()}
function load(i){if(i<0||i>=count||cache.has(i)||pending.has(i)||failed.has(i)||active>=(mobile?2:4))return;const gen=generation;pending.add(i);active++;const img=new Image();img.onload=()=>{if(gen!==generation)return;pending.delete(i);active--;cache.set(i,img);if(cache.size>(mobile?18:48)){const far=[...cache.keys()].sort((a,b)=>Math.abs(b-target)-Math.abs(a-target));cache.delete(far[0])}draw();pump()};img.onerror=()=>{if(gen!==generation)return;pending.delete(i);active--;failed.add(i);pump()};img.src=path(i)}
function pump(){if(reduced.matches||!near)return;const queue=[target];for(let d=1;d<=(mobile?6:20);d++)queue.push(target+d,target-d);for(const i of queue){if(active>=(mobile?2:4))break;load(i)}}
function update(p){progress=Math.max(0,Math.min(1,p));target=Math.round(progress*(count-1));const phase=[18, 61, 126, 201, 276].filter(boundary => progress >= boundary / 335).length;if(phase!==lastPhase){lastPhase=phase;document.querySelector('#phase').textContent=phases[phase][0];document.querySelector('#journey-title').innerHTML=phases[phase][1];document.querySelector('#journey-desc').textContent=phases[phase][2];document.querySelector('#chapter').textContent=`0${phase+1} / 06`}document.querySelector('#progress').style.width=`${progress*100}%`;document.querySelector('#percent').textContent=`${String(Math.round(progress*100)).padStart(2,'0')}%`;draw();pump()}
function nativeScroll(){if(scheduled||trigger||reduced.matches||!near)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;const r=section.getBoundingClientRect();update(-r.top/Math.max(1,section.offsetHeight-section.firstElementChild.offsetHeight))})}
function initMotion(){if(reduced.matches){poster.src='assets/visuals/K06.webp';poster.hidden=false;canvas.style.visibility='hidden';return}if(!mobile&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);const state={p:0};trigger=gsap.to(state,{p:1,ease:'none',onUpdate:()=>update(state.p),scrollTrigger:{trigger:section,start:'top top',end:'bottom bottom',scrub:.45,invalidateOnRefresh:true}});gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{y:28,opacity:0,duration:.75,scrollTrigger:{trigger:el,start:'top 92%',once:true}}));if(window.Lenis){const lenis=new Lenis({duration:1.05,anchors:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}}else{window.addEventListener('scroll',nativeScroll,{passive:true});nativeScroll()}pump()}
window.addEventListener('resize',()=>{const m=innerWidth<=850;if(m!==mobile){if(trigger){trigger.scrollTrigger?.kill();trigger.kill();trigger=null;window.addEventListener("scroll",nativeScroll,{passive:true})}mobile=m;count=m?112:336;generation++;lastDraw=-1;cache.clear();pending.clear();failed.clear();active=0;poster.hidden=false;poster.src=path(Math.round(progress*(count-1)));update(progress)}resize()});reduced.addEventListener('change',()=>location.reload());resize();
const nearObserver=new IntersectionObserver(entries=>{near=entries[0].isIntersecting;if(near){nativeScroll();pump()}},{rootMargin:'350px 0px'});nearObserver.observe(section);
const viewObserver=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){lastDraw=-1;nativeScroll();draw();pump()}});viewObserver.observe(section);
initMotion();
// Mobile uses native scroll; desktop enhancements load only after initial rendering.
if(!mobile&&!reduced.matches){const loadScript=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script)});const enhance=async()=>{try{await loadScript('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js');await loadScript('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js');await loadScript('https://cdn.jsdelivr.net/npm/lenis@1.3.8/dist/lenis.min.js');if(!mobile){window.removeEventListener('scroll',nativeScroll);initMotion()}}catch(e){/* native fallback remains active */}};window.addEventListener('load',()=>setTimeout(enhance,300),{once:true})}
