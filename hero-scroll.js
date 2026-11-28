(() => {
 const stage = document.querySelector('.scroll-stage');
 const hero = stage?.querySelector('.hero');
 if (!hero) return;
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 const desktop = matchMedia('(min-width: 761px)');
 const planes = [...hero.querySelectorAll('.screen-window')];
 planes.forEach(screen => {
  const plane = document.createElement('div');
  plane.className = 'motion-screen-plane';
  screen.before(plane); plane.append(screen);
 });
 const caption = document.createElement('div');
 caption.className = 'cinema-caption'; caption.setAttribute('aria-hidden','true');
 caption.innerHTML = '<span>Diseño que se convierte en realidad</span><p>Tu próximo proyecto empieza aquí.</p>';
 hero.append(caption); stage.classList.add('motion-cinema');
 let lastTick = 0;
 let frame = 0, current = 0, target = 0, start = 0, travel = 1;
 const clamp = value => Math.max(0, Math.min(1, value));
 const smooth = value => {const x=clamp(value); return x*x*(3-2*x);};
 const enabled = () => !reduce.matches && !document.body.classList.contains('paused');
 function paint(p) {
  const copy=smooth(p/.65);
  const values={'--cinema':p,'--copy-motion':copy,'--copy-alpha':1-copy,'--header-alpha':1-smooth(p/.4),'--controls-alpha':1-smooth(p/.3),'--backdrop-alpha':1-smooth(p/.6),'--screens-alpha':1-smooth((p-.65)/.35),'--caption-alpha':smooth((p-.45)/.3)};
  for (const [key,value] of Object.entries(values)) stage.style.setProperty(key,value.toFixed(4));
  const leaving=p>.4;
  stage.classList.toggle('is-leaving',leaving);
  hero.querySelector('.hero-copy').inert=leaving;
  hero.querySelector('.header').inert=leaving;
  hero.querySelector('.carousel-controls').inert=leaving;
  hero.querySelector('.screen-layer').inert=leaving;
 }
 function tick(now){
  const dt=lastTick?Math.min(50,now-lastTick):16.67;lastTick=now;
  frame=0; current += (target-current)*(1-Math.exp(-dt/(desktop.matches?75:140)));
  if(Math.abs(target-current)<.0005)current=target;
  paint(current);
  if(current!==target)frame=requestAnimationFrame(tick);
 }
 function update(){target=enabled()?clamp((scrollY-start)/travel):0;if(!frame)frame=requestAnimationFrame(tick);}
 function measure(){
  stage.style.setProperty('--cinema-height',hero.getBoundingClientRect().height+'px');
  start=stage.getBoundingClientRect().top+scrollY+(desktop.matches?0:Math.max(0,hero.offsetHeight-innerHeight));
  travel=Math.max(1,stage.offsetHeight-hero.offsetHeight);
  update();
 }
 addEventListener('scroll',update,{passive:true});
 addEventListener('resize',measure);
 reduce.addEventListener('change',measure);desktop.addEventListener('change',measure);
 new MutationObserver(measure).observe(document.body,{attributes:true,attributeFilter:['class']});
 new ResizeObserver(measure).observe(hero);
 measure();
})();
