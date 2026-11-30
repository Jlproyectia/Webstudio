const heroColorOrder=['plaza','mister-noodles','rey-mono','glamour','despensa','carihuela','patio','gomez-luna','plaza-luminosa','hoyo19','latte-fuengirola'];
const heroProjects=heroColorOrder.map(id=>webProjects.find(project=>project.id===id)).filter(Boolean);
const heroEl=document.querySelector('.hero');
const controls=document.createElement('div');controls.className='carousel-controls';controls.innerHTML='<button class="carousel-arrow" aria-label="Mostrar proyectos anteriores">←</button><button class="carousel-arrow" aria-label="Mostrar siguientes proyectos">→</button><span class="carousel-status" aria-live="polite"></span>';heroEl.append(controls);
const screenLayer=document.createElement('div');screenLayer.className='screen-layer';heroEl.append(screenLayer);
const templates=heroProjects.map(item=>'<div class="project-surface real-surface"><img src="'+item.image+'" alt="Portada de '+item.name+'" decoding="async"></div>');
const screens=[0,1].map(()=>{const a=document.createElement('a');a.className='screen-window';a.target='_blank';a.rel='noopener noreferrer';a.innerHTML='<div class="screen-browser" aria-hidden="true"><i></i><i></i><i></i><span>↗</span></div><div class="screen-content"></div>';screenLayer.append(a);return a;});
const mobileCards=[...document.querySelectorAll('.site-card')].map(old=>{const a=document.createElement('a');a.className=old.className;a.innerHTML=old.innerHTML;a.target='_blank';a.rel='noopener noreferrer';old.replaceWith(a);return a;});
let slide=8,busy=false;
// Exact four-corner projective mapping, preserving the reference's perspective.
function homography(points,w,h){const src=[[0,0],[w,0],[w,h],[0,h]],a=[];src.forEach(([x,y],i)=>{const [u,v]=points[i];a.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v]);});for(let c=0;c<8;c++){let best=c;for(let r=c+1;r<8;r++)if(Math.abs(a[r][c])>Math.abs(a[best][c]))best=r;[a[c],a[best]]=[a[best],a[c]];const d=a[c][c];for(let j=c;j<9;j++)a[c][j]/=d;for(let r=0;r<8;r++)if(r!==c){const f=a[r][c];for(let j=c;j<9;j++)a[r][j]-=f*a[c][j];}}const m=a.map(r=>r[8]);return `matrix3d(${m[0]},${m[3]},0,${m[6]},${m[1]},${m[4]},0,${m[7]},0,0,1,0,${m[2]},${m[5]},0,1)`;}
// One projective transform contains both the chrome and screenshot: their edges cannot drift apart.
function positionScreens(){
 const mobile=innerWidth<=760;
 const scale=mobile?screenLayer.clientWidth/390:heroEl.clientWidth/1717;
 const corners=mobile?[[[24,10],[302,82],[310,258],[12,192]],[[105,210],[370,145],[382,326],[80,390]]]:[[[179,313],[659,473],[700,733],[119,733]],[[1052,480],[1537,313],[1583,733],[1016,733]]];
 screens.forEach((screen,i)=>screen.style.transform=homography(corners[i].map(p=>p.map(v=>v*scale)),640,390));
}addEventListener('resize',positionScreens);positionScreens();
function updateProjectLinks(){
 screens.forEach((screen,i)=>{const item=heroProjects[(slide+i)%heroProjects.length];screen.href=item.url;screen.setAttribute('aria-label','Abrir '+item.name+' (nueva pestaña)');const card=mobileCards[i];card.href=item.url;card.setAttribute('aria-label',screen.getAttribute('aria-label'));card.querySelector('.project-surface').outerHTML=templates[(slide+i)%templates.length];card.querySelector('.browser-bar span').textContent=new URL(item.url).hostname;card.querySelector('.view-project').innerHTML='Visitar web <span>↗</span>';});
 controls.querySelector('.carousel-status').textContent=String(slide+1).padStart(2,'0')+' / '+String(heroProjects.length).padStart(2,'0');
}
async function changeScreens(direction){
 if(busy)return;busy=true;controls.querySelectorAll('button').forEach(b=>b.disabled=true);
 const previous=slide;slide=(slide+direction+templates.length)%templates.length;
 await Promise.all([slide,(slide+1)%templates.length].map(i=>{const image=new Image();image.src=heroProjects[i].image;return image.decode().catch(()=>{});}));
 const duration=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('paused')?0:720;
 screens.forEach((screen,i)=>{screen.style.setProperty('--direction',direction);const content=screen.querySelector('.screen-content');content.innerHTML=duration?templates[(i+previous)%templates.length]+templates[(i+slide)%templates.length]:templates[(i+slide)%templates.length];if(duration){content.children[0].classList.add('screen-out');content.children[1].classList.add('screen-slide');}});
 updateProjectLinks();
 setTimeout(()=>{screens.forEach(screen=>{const content=screen.querySelector('.screen-content');if(content.children.length>1)content.firstElementChild.remove();content.firstElementChild.classList.remove('screen-slide')});busy=false;controls.querySelectorAll('button').forEach(b=>b.disabled=false);},duration);
}
screens.forEach((screen,i)=>screen.querySelector('.screen-content').innerHTML=templates[(slide+i)%templates.length]);updateProjectLinks();
controls.children[0].addEventListener('click',()=>changeScreens(-1));controls.children[1].addEventListener('click',()=>changeScreens(1));controls.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changeScreens(e.key==='ArrowLeft'?-1:1);}});
new ResizeObserver(positionScreens).observe(heroEl);
