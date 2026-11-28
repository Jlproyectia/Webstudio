(() => {
 const section=document.querySelector('#visibilidad');
 const nodes=[...section.querySelectorAll('.visibility-step')];
 const mobile=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const values=new WeakMap();let frame=0,last=0,near=true;
 function render(now){
  frame=0;const dt=last?Math.min(50,now-last):16.67;last=now;let pending=false;
  const off=!mobile.matches||reduced.matches||document.body.classList.contains('paused');
  const sectionTop=section.getBoundingClientRect().top;
  for(const node of nodes){
   const top=sectionTop+node.offsetTop;
   const raw=Math.max(0,Math.min(1,(innerHeight*.96-top)/(innerHeight*.55)));
   const target=off?1:raw*raw*(3-2*raw);
   let value=off?1:(values.get(node)??target)+(target-(values.get(node)??target))*(1-Math.exp(-dt/140));
   if(Math.abs(value-target)<.001)value=target;else pending=true;
   values.set(node,value);node.style.setProperty('--reveal-opacity',(.15+.85*value).toFixed(4));node.style.setProperty('--reveal-y',((1-value)*26).toFixed(2)+'px');
  }
  if(pending&&near)frame=requestAnimationFrame(render);
 }
 const schedule=()=>{if(!frame&&near)frame=requestAnimationFrame(render)};
 new IntersectionObserver(entries=>{near=entries[0].isIntersecting;if(near)schedule()},{rootMargin:'100% 0px'}).observe(section);
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);mobile.addEventListener('change',schedule);reduced.addEventListener('change',schedule);
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']});schedule();
})();
