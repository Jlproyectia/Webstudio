(() => {
 const panel = document.querySelector('.contact-panel');
 const placeholder = document.createElement('div');
 placeholder.hidden = true;
 panel.before(placeholder);
 const modal = document.createElement('dialog');
 modal.className = 'contact-popup';
 modal.setAttribute('aria-labelledby', 'popup-heading');
 modal.innerHTML = `<div class="popup-shell"><div class="popup-brand">Webstudio <span aria-hidden="true">↗</span></div><p class="popup-kicker">TU PRÓXIMA WEB EMPIEZA AQUÍ</p><h2 id="popup-heading" tabindex="-1"></h2><p class="popup-description"></p><div class="popup-form-slot"></div></div><button class="popup-close" aria-label="Cerrar formulario">×</button>`;
 document.body.append(modal);
 const heading = modal.querySelector('h2');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 let opener, overflow, animation, closing = false, children = [];
 const motionEnabled = () => !reduce.matches && !document.body.classList.contains('paused');
 function updateIntro(mode) {
  heading.innerHTML = mode === 'Llamada' ? 'Hablemos de<br>tu próxima web.' : 'Demos forma<br>a tu idea.';
  modal.querySelector('.popup-description').textContent = mode === 'Llamada' ? 'Déjanos tus datos y una fecha preferida para hablar de tu proyecto.' : 'Cuéntanos un poco sobre tu negocio y lo que necesitas.';
 }
 panel.querySelectorAll('[data-contact-mode]').forEach(button => button.addEventListener('click', () => updateIntro(button.dataset.contactMode)));
 function stopMotion() { animation?.cancel(); children.forEach(item => item.cancel()); children = []; }
 function openContact(mode, trigger) {
  if(modal.open) return;
  opener = trigger;
  const source = trigger.getBoundingClientRect();
  selectContactMode(mode); updateIntro(mode);
  placeholder.style.height = panel.getBoundingClientRect().height + 'px';
  placeholder.hidden = false;
  modal.querySelector('.popup-form-slot').append(panel);
  overflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  modal.classList.remove('is-closing');
  modal.showModal(); modal.scrollTop = 0;
  heading.focus({preventScroll:true});
  if(!motionEnabled()) return;
  const target = modal.getBoundingClientRect();
  const x = Math.max(-innerWidth * .35, Math.min(innerWidth * .35, source.x + source.width / 2 - target.x - target.width / 2));
  const y = Math.max(-innerHeight * .35, Math.min(innerHeight * .35, source.y + source.height / 2 - target.y - target.height / 2));
  animation = modal.animate([
   {opacity:0,transform:`perspective(1200px) translate(${x}px,${y}px) scale(.36) rotateX(15deg) rotateZ(-3deg)`,filter:'blur(10px)',borderRadius:'70px',offset:0},
   {opacity:1,transform:'perspective(1200px) translate(0,-8px) scale(1.025) rotateX(-2deg) rotateZ(.35deg)',filter:'blur(0)',borderRadius:'28px',offset:.72},
   {opacity:1,transform:'perspective(1200px) translate(0,0) scale(1) rotateX(0) rotateZ(0)',filter:'blur(0)',borderRadius:'24px',offset:1}
  ],{duration:820,easing:'cubic-bezier(.16,1,.3,1)'});
  const pieces = modal.querySelectorAll('.popup-brand,.popup-kicker,h2,.popup-description,.contact-choice,#contact-form > *,.popup-close');
  children = [...pieces].map((element,i) => element.animate([
   {opacity:0,transform:'translateY(20px)',filter:'blur(5px)'},
   {opacity:1,transform:'translateY(0)',filter:'blur(0)'}
  ],{duration:440,delay:160+i*32,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
 }
 async function closeContact() {
  if(closing || !modal.open) return;
  closing = true; stopMotion();
  modal.classList.add('is-closing');
  if(motionEnabled()) {
   animation = modal.animate([{opacity:1,transform:'scale(1) translateY(0)'},{opacity:0,transform:'scale(.94) translateY(26px)'}],{duration:210,easing:'ease-in',fill:'forwards'});
   await animation.finished.catch(() => {});
  }
  modal.close();
 }
 modal.addEventListener('close', () => {
  stopMotion(); placeholder.before(panel); placeholder.hidden = true;
  document.documentElement.style.overflow = overflow;
  closing = false; modal.classList.remove('is-closing');
  opener?.focus({preventScroll:true});
 });
 modal.querySelector('.popup-close').addEventListener('click',closeContact);
 modal.addEventListener('cancel',e => {e.preventDefault();closeContact();});
 modal.addEventListener('click',e => {
  if(e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) closeContact();
 });
 document.addEventListener('click',e => {
  const trigger = e.target.closest('[data-contact]');
  if(trigger) {e.preventDefault();openContact(trigger.dataset.contact,trigger);}
 });
 reduce.addEventListener('change', () => {if(reduce.matches) stopMotion();});
})();
