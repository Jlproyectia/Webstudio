// Adjacent projects follow a warm → dark → natural → blue → ivory palette.
// Keep this gallery order independent of the homepage carousel.
const portfolioColorOrder=['plaza-luminosa','latte-fuengirola','plaza','mister-noodles','rey-mono','glamour','despensa','carihuela','patio','gomez-luna','hoyo19'];
const portfolioItems=[...webProjects].sort((a,b)=>{
 const rank=id=>{const index=portfolioColorOrder.indexOf(id);return index<0?portfolioColorOrder.length:index};
 return rank(a.id)-rank(b.id);
});
let portfolioIndex=0;
const portfolioDeck=document.querySelector('.portfolio-deck');
const portfolioDots=document.querySelector('.portfolio-dots');
const portfolioCards=portfolioItems.map((item,index)=>{
 const card=document.createElement('a');
 card.className='portfolio-card';card.href=item.url;card.target='_blank';card.rel='noopener noreferrer';
 card.setAttribute('aria-label',`Abrir ${item.name} (nueva pestaña)`);
 card.innerHTML=`<div class="portfolio-browser" aria-hidden="true"><i></i><i></i><i></i><span>${new URL(item.url).hostname}</span><b>↗</b></div><div class="portfolio-image"><img src="${item.image}" alt="Portada de ${item.name}" loading="eager" decoding="async"></div>`;
 portfolioDeck.append(card);
 const dot=document.createElement('button');dot.className='portfolio-dot';dot.setAttribute('aria-label',`Mostrar ${item.name}`);dot.addEventListener('click',()=>{portfolioIndex=index;renderPortfolio()});portfolioDots.append(dot);return card;
});
let portfolioRenderToken=0;
async function renderPortfolio(){
 const token=++portfolioRenderToken,n=portfolioItems.length;
 await Promise.all([portfolioIndex,(portfolioIndex+n-1)%n,(portfolioIndex+1)%n].map(i=>portfolioCards[i].querySelector('img').decode().catch(()=>{})));
 if(token!==portfolioRenderToken)return;
 portfolioCards.forEach((card,i)=>{
  let offset=(i-portfolioIndex+n)%n;if(offset>n/2)offset-=n;
  card.dataset.slot=offset===0?'center':offset===-1?'left':offset===1?'right':offset<0?'far-left':'far-right';
  card.tabIndex=Math.abs(offset)>1?-1:0;card.setAttribute('aria-hidden',String(Math.abs(offset)>1));card.inert=Math.abs(offset)>1;
  portfolioDots.children[i].setAttribute('aria-current',String(i===portfolioIndex));
 });
 const item=portfolioItems[portfolioIndex];
 document.querySelector('.portfolio-label').innerHTML=`<a href="${item.url}" target="_blank" rel="noopener noreferrer"><strong>${item.name}</strong><span>Ver web ↗</span></a>`;
}
document.querySelector('[data-portfolio-prev]').addEventListener('click',()=>{portfolioIndex=(portfolioIndex+portfolioItems.length-1)%portfolioItems.length;renderPortfolio()});
document.querySelector('[data-portfolio-next]').addEventListener('click',()=>{portfolioIndex=(portfolioIndex+1)%portfolioItems.length;renderPortfolio()});
document.querySelector('.portfolio').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();portfolioIndex=(portfolioIndex+(e.key==='ArrowLeft'?-1:1)+portfolioItems.length)%portfolioItems.length;renderPortfolio()}});
renderPortfolio();
