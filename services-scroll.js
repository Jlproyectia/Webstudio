(() => {
 const section=document.querySelector('#servicios');
 if(!section)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const heading=section.querySelector('.services-heading');
 const pitch=section.querySelector('.services-pitch');
 const cards=[...section.querySelectorAll('.service-item')];
 const previews=[...section.querySelectorAll('.services-preview')];
 const days=[...section.querySelectorAll('.seven-track span')];
 const nodes=[heading,pitch,...cards,...previews];
 const progressByNode=new WeakMap();let lastTick=0;
 let metrics=[],start=0,height=1,frame=0,near=true;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>{const t=clamp(x);return 1-Math.pow(1-t,3)};
 const disabled=()=>reduced.matches||document.body.classList.contains('paused');
 function offset(node){let y=0;while(node&&node!==section){y+=node.offsetTop;node=node.offsetParent}return y}
 function measure(){
  start=section.getBoundingClientRect().top+scrollY;height=section.offsetHeight;
  metrics=nodes.map(node=>({node,y:offset(node)}));schedule();
 }
 function render(now=performance.now()){
  const dt=lastTick?Math.min(50,now-lastTick):16.67;lastTick=now;
  frame=0;let unsettled=false;
  start=section.getBoundingClientRect().top+scrollY;
  const off=disabled(),mobile=innerWidth<=760;
  metrics.forEach(({node,y},i)=>{
   const raw=clamp((innerHeight*.98-(start+y-scrollY))/(innerHeight*(mobile?.68:.62)));
   const target=off?1:mobile?raw*raw*(3-2*raw):ease(raw);
   let t=off||!mobile?target:(progressByNode.get(node)??target)+(target-(progressByNode.get(node)??target))*(1-Math.exp(-dt/130));
   if(Math.abs(t-target)<.001)t=target;else unsettled=true;
   progressByNode.set(node,t);
   const remaining=1-t;
   let x=0,dy=remaining*(mobile?36:100),angle=0,scale=1;
   if(node===pitch){x=-remaining*(mobile?20:105);angle=remaining*5;}
   else if(cards.includes(node)){x=remaining*(mobile?24:130);angle=remaining*9;dy=remaining*55;}
   else if(previews.includes(node)){
    const index=previews.indexOf(node)-1;
    x=index*remaining*(mobile?20:115);angle=index*remaining*(mobile?3:13);scale=1-remaining*.12;dy=remaining*(index===0?100:145);
   }
   node.style.setProperty('--motion-x',x.toFixed(2)+'px');node.style.setProperty('--motion-y',dy.toFixed(2)+'px');
   node.style.setProperty('--motion-angle',angle.toFixed(2)+'deg');node.style.setProperty('--motion-scale',scale.toFixed(4));
   node.style.setProperty('--motion-opacity',(.15+.85*t).toFixed(4));
  });
  const progress=off?1:clamp((scrollY+innerHeight*.65-start)/(height*.8));
  section.style.setProperty('--seven-progress',progress.toFixed(4));
  days.forEach((day,i)=>day.style.setProperty('--day-progress',clamp(progress*7-i).toFixed(4)));
  if(unsettled&&near)frame=requestAnimationFrame(render);
 }
 function schedule(){if(!frame&&near)frame=requestAnimationFrame(render)}
 section.classList.add('scroll-choreography');
 const observer=new IntersectionObserver(entries=>{near=entries[0].isIntersecting;section.classList.toggle('motion-active',near);if(near)measure()},{rootMargin:'100% 0px'});observer.observe(section);
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure);
 new ResizeObserver(measure).observe(section);
 new MutationObserver(()=>{schedule()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',schedule);
 measure();
})();
