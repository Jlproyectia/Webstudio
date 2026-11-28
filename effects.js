const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const motionAllowed=()=>!motionPreference.matches&&!document.body.classList.contains('paused');
const revealElements=[...document.querySelectorAll('.portfolio-header,.portfolio-controls')];
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}})},{threshold:.12});
revealElements.forEach(el=>{el.classList.add('section-reveal');revealObserver.observe(el)});
document.querySelectorAll('.service-item').forEach(item=>item.addEventListener('pointermove',event=>{if(!motionAllowed()||event.pointerType==='touch')return;const rect=item.getBoundingClientRect();item.style.setProperty('--spot-x',`${event.clientX-rect.left}px`);item.style.setProperty('--spot-y',`${event.clientY-rect.top}px`);}));
// A single scheduled update, only for sections currently close to the viewport.
const driftSections=[...document.querySelectorAll('.portfolio,.services-section')];
let driftPending=false;
function updateDrift(){driftPending=false;if(!motionAllowed())return;driftSections.forEach(section=>{const rect=section.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)return;const progress=(innerHeight/2-(rect.top+rect.height/2))/innerHeight;section.style.setProperty('--section-drift',`${Math.max(-12,Math.min(12,progress*14)).toFixed(2)}px`);});}
function scheduleDrift(){if(!driftPending){driftPending=true;requestAnimationFrame(updateDrift)}}
addEventListener('scroll',scheduleDrift,{passive:true});addEventListener('resize',scheduleDrift);
document.querySelector('.motion-toggle').addEventListener('click',()=>{if(!motionAllowed())driftSections.forEach(s=>s.style.setProperty('--section-drift','0px'));else scheduleDrift()});
motionPreference.addEventListener('change',()=>{if(!motionAllowed())driftSections.forEach(s=>s.style.setProperty('--section-drift','0px'));else scheduleDrift()});scheduleDrift();
