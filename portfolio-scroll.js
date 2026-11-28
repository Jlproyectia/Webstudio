(() => {
 const section=document.querySelector('#proyectos');
 if(!section)return;
 const stage=document.createElement('div');stage.className='portfolio-scroll-stage';
 section.before(stage);stage.append(section);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const desktop=matchMedia('(min-width:761px)');
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{const t=clamp(x);return t*t*(3-2*t)};
 let lastTick=0;
 let start=0,travel=1,frame=0,current=0,target=0,enabled=false,near=true,resetTimer;
 const disabled=()=>reduced.matches||document.body.classList.contains('paused');
 function paint(p){
  const opening=smooth(p/(desktop.matches?.45:.7));
  stage.classList.toggle('fan-settled',opening===1);
  section.style.setProperty('--fan-open',opening.toFixed(4));

 }
 function tick(now){
  const dt=lastTick?Math.min(50,now-lastTick):16.67;lastTick=now;
  frame=0;
  if(!enabled){
   if(!disabled())stage.style.setProperty('--fan-mobile',smooth((innerHeight-section.getBoundingClientRect().top)/(innerHeight*.65)).toFixed(4));
   return;
  }
  current+=(target-current)*(1-Math.exp(-dt/(desktop.matches?80:150)));
  if(Math.abs(target-current)<.0003)current=target;
  paint(current);
  if(current!==target)frame=requestAnimationFrame(tick);
  else {clearTimeout(resetTimer);resetTimer=setTimeout(()=>stage.classList.remove('is-scrubbing'),100)}
 }
 function update(){
  if(!near)return;
  target=clamp((scrollY-start)/travel);
  if(enabled){clearTimeout(resetTimer);stage.classList.add('is-scrubbing')}
  if(!frame)frame=requestAnimationFrame(tick);
 }
 function measure(){
  const height=section.offsetHeight;
  enabled=!disabled()&&height<=innerHeight;
  stage.classList.toggle('fan-enabled',enabled);
  stage.classList.toggle('fan-mobile',!disabled()&&!desktop.matches);
  stage.style.setProperty('--fan-height',height+'px');
  const top=Math.max(0,(innerHeight-height)/2);
  stage.style.setProperty('--fan-top',top+'px');
  start=stage.getBoundingClientRect().top+scrollY-top;
  travel=Math.max(1,stage.offsetHeight-height);
  if(!enabled){stage.classList.remove('is-scrubbing');paint(1)}
  update();
 }
 new IntersectionObserver(entries=>{near=entries[0].isIntersecting;if(near)measure()},{rootMargin:'100% 0px'}).observe(stage);
 new ResizeObserver(measure).observe(section);
 // Earlier pinned sections can change height after fonts load or motion is paused.
 const heroStage=document.querySelector('.scroll-stage');if(heroStage)new ResizeObserver(measure).observe(heroStage);
 new MutationObserver(measure).observe(document.body,{attributes:true,attributeFilter:['class']});
 addEventListener('scroll',update,{passive:true});addEventListener('resize',measure);
 reduced.addEventListener('change',measure);desktop.addEventListener('change',measure);
 document.fonts.ready.then(measure);measure();
})();
