// Populate URLs with real published projects when available. Empty URLs open previews.
const projectUrls = { hotel: '', gym: '' };
document.querySelectorAll('.work-card').forEach(card=>card.addEventListener('click',event=>{const url=projectUrls[card.dataset.project];if(url){event.stopImmediatePropagation();window.location.assign(url);}},true));
const stage=document.querySelector('.scroll-stage');
const scene=stage.querySelector('.hero');
const works=[...document.querySelectorAll('.work-card')];
const clamp=v=>Math.max(0,Math.min(1,v));
let scrollQueued=false;
function updateScroll(){scrollQueued=false;const still=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('paused');const rect=stage.getBoundingClientRect();const travel=Math.max(1,stage.offsetHeight-scene.offsetHeight);const p=still?0:clamp(-rect.top/travel);scene.style.setProperty('--scroll',p.toFixed(4));document.documentElement.style.setProperty('--page-progress',clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4));works.forEach((card,i)=>{const r=card.getBoundingClientRect();const entry=still?1:clamp((innerHeight-r.top)/(innerHeight*.85));card.style.setProperty('--entry',`${(1-entry)*110}px`);card.style.setProperty('--tilt',`${(1-entry)*12}deg`);card.style.setProperty('--visibility',String(.25+entry*.75));});}
function queueScroll(){if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}}
addEventListener('scroll',queueScroll,{passive:true});addEventListener('resize',queueScroll);document.querySelector('.motion-toggle').addEventListener('click',queueScroll);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',queueScroll);updateScroll();
