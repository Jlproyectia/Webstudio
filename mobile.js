(() => {
 const header=document.querySelector('.hero .header');
 const toggle=document.createElement('button');toggle.className='mobile-menu-toggle';toggle.setAttribute('aria-label','Abrir menú');toggle.setAttribute('aria-controls','mobile-navigation');toggle.setAttribute('aria-expanded','false');toggle.innerHTML='<span></span><span></span><span></span>';header.append(toggle);
 const nav=document.createElement('nav');nav.id='mobile-navigation';nav.className='mobile-navigation';nav.setAttribute('aria-label','Navegación móvil');nav.hidden=true;nav.innerHTML='<a href="#main">Inicio</a><a href="#proyectos">Proyectos</a><a href="#servicios">Servicios</a><a href="#visibilidad">Prueba una web</a><button data-contact="Presupuesto">Solicitar presupuesto ↗</button><button data-contact="Llamada">Reservar llamada ↗</button>';document.body.append(nav);
 const close=()=>{nav.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú')};
 toggle.addEventListener('click',()=>{nav.hidden=!nav.hidden;toggle.setAttribute('aria-expanded',String(!nav.hidden));toggle.setAttribute('aria-label',nav.hidden?'Abrir menú':'Cerrar menú')});
 nav.addEventListener('click',e=>{if(e.target.closest('a,button'))close()});
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){close();toggle.focus()}});
 matchMedia('(max-width:760px)').addEventListener('change',close);
 // Native vertical scrolling remains available while horizontal swipes change projects.
 for(const [element,previous,next] of [[document.querySelector('.portfolio-deck'),document.querySelector('[data-portfolio-prev]'),document.querySelector('[data-portfolio-next]')],[document.querySelector('.screen-layer'),document.querySelector('.carousel-controls button'),document.querySelectorAll('.carousel-controls button')[1]]]){
  let origin=null,swiped=false;
  element.addEventListener('touchstart',e=>{const t=e.touches[0];origin={x:t.clientX,y:t.clientY};swiped=false},{passive:true});
  element.addEventListener('touchend',e=>{if(!origin)return;const t=e.changedTouches[0],x=t.clientX-origin.x,y=t.clientY-origin.y;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5){swiped=true;(x<0?next:previous).click()}origin=null},{passive:true});
  element.addEventListener('touchcancel',()=>{origin=null},{passive:true});
  element.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopPropagation();swiped=false}},true);
 }
})();
(() => {
 const scene=document.querySelector('.hero .scene-bg');
 scene.innerHTML='<svg class="mobile-hero-ribbons" viewBox="0 0 390 1000" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mobile-chrome" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#777e82"/><stop offset=".2" stop-color="#fefefe"/><stop offset=".45" stop-color="#959a9e"/><stop offset=".68" stop-color="#fff"/><stop offset="1" stop-color="#7e858b"/></linearGradient></defs><g fill="none" stroke="url(#mobile-chrome)" stroke-width="22"><path d="M95 -35C-50 55-70 120-30 205S-85 430-38 580-15 750 65 815 320 870 420 780"/><path d="M430 350C340 470 450 530 416 645S440 820 345 885 130 970-50 915"/></g><g fill="none" stroke="#fff" stroke-width="1.5"><path d="M95 -35C-50 55-70 120-30 205S-85 430-38 580-15 750 65 815 320 870 420 780"/><path d="M430 350C340 470 450 530 416 645S440 820 345 885 130 970-50 915"/></g></svg>';
 const subtitle=document.createElement('p');subtitle.className='mobile-hero-subtitle';subtitle.textContent='Diseño a medida para negocios locales.';document.querySelector('.hero .subtitle').after(subtitle);
 const pitch=document.querySelector('.services-pitch');
 const copy=document.createElement('p');copy.className='mobile-services-copy';copy.textContent='Diseñamos una web a la altura de tu negocio.';pitch.querySelector('p').after(copy);
 const art=document.createElement('div');art.className='mobile-services-art';art.setAttribute('aria-hidden','true');art.innerHTML='<img src="assets/projects/plaza-luminosa.jpg" alt=""><img src="assets/projects/hoyo19.jpg" alt="">';copy.after(art);
})();
