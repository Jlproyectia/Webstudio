(() => {
 const section = document.querySelector('.visibility-section');
 if (!section || !('IntersectionObserver' in window)) return;
 section.classList.add('motion-ready');
 const observer = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) {
   section.classList.add('in-view');
   observer.disconnect();
  }
 }, {threshold: .12});
 observer.observe(section);
})();
(() => {
 const section=document.querySelector('#visibilidad');
 if(!section)return;
 const details={
  'latte-fuengirola':{tags:['cafeteria','cafe','latte','matcha','desayuno','fuengirola'],description:'Café, matcha y desayunos junto al paseo marítimo de Fuengirola.'},
  'plaza-luminosa':{tags:['restaurante','terraza','fuengirola','comer'],description:'Una terraza luminosa y cocina mediterránea en plena plaza.'},
  'plaza':{tags:['restaurante','bar','tapas','comer'],description:'Cocina del sur en una web de tonos cálidos y carácter propio.'},
  'despensa':{tags:['restaurante','terraza','aceite','ibericos','comer'],description:'Cocina española, ibéricos y una terraza para compartir.'},
  'patio':{tags:['restaurante','patio','mediterranea','comer'],description:'Sabores mediterráneos en un patio de inspiración andaluza.'},
  'rey-mono':{tags:['restaurante','asiatico','cafe','asian','comer'],description:'Cocina asiática y café con una identidad visual potente.'},
  'carihuela':{tags:['restaurante','pescado','marisco','playa','comer'],description:'Pescados, mariscos y una mesa junto al Mediterráneo.'},
  'gomez-luna':{tags:['abogado','abogados','legal','asesoria','consulta'],description:'Una presentación clara y profesional para un despacho de abogados.',type:'legal'},
  'mister-noodles':{tags:['restaurante','noodles','wok','asiatico','comer'],description:'Cocina al wok con una imagen enérgica en rojo y negro.'},
  'hoyo19':{tags:['restaurante','arroz','paella','golf','comer'],description:'Arroces y cocina para compartir en un entorno acogedor.'},
  'glamour':{tags:['peluqueria','pelo','corte','color','belleza','salon'],description:'Cuidado del cabello y estilo con una presentación elegante.',type:'salon'}
 };
 const examples=webProjects.map(project=>{
  const detail=details[project.id]||{tags:[project.category],description:project.category};
  const type=detail.type||'restaurant';
  return {...project,...detail,type,query:project.name,preview:project.image,alt:'Captura de la web de '+project.name,
   options:type==='legal'?['10:00 · Consulta inicial','12:00 · Consulta inicial','17:00 · Consulta inicial']:type==='salon'?['10:00 · Corte y peinado','12:30 · Asesoría de color','17:30 · Corte y peinado']:['13:30 · Mesa para comer','15:00 · Mesa para comer','20:30 · Mesa para cenar']};
 });
 const search=section.querySelector('.search-demo');
 search.innerHTML=`<form class="demo-query" role="search" aria-label="Buscador de demostración"><input name="query" aria-label="Busca un negocio de ejemplo" placeholder="¿Qué negocio buscas?" value="" maxlength="120" autocomplete="off"><button type="submit" aria-label="Buscar ejemplos">⌕</button></form><div class="demo-search-tools"><span>Demo interactiva</span><button type="button" class="demo-random">Sorpréndeme ↗</button></div><button type="button" class="demo-result" aria-label="Ver el ejemplo y probar su reserva"><img alt=""><span><strong></strong><span class="demo-result-description"></span></span></button><p class="demo-search-status" role="status" aria-live="polite"></p>`;
 const input=search.querySelector('input');
 const result=search.querySelector('.demo-result');
 input.value=examples[0].query;
 const pickerLabel=document.createElement('label');pickerLabel.className='demo-project-picker';
 const pickerText=document.createElement('span');pickerText.textContent='Explora las '+examples.length+' webs';
 const picker=document.createElement('select');picker.setAttribute('aria-label','Elegir una web del portfolio');
 examples.forEach(example=>{const option=document.createElement('option');option.value=example.id;option.textContent=example.name;picker.append(option)});
 pickerLabel.append(pickerText,picker);search.append(pickerLabel);
 picker.addEventListener('change',()=>{clearTimeout(timer);const example=examples.find(item=>item.id===picker.value);input.value=example.query;showExample(example,'Proyecto seleccionado del portfolio.')});
 const preview=section.querySelector('.visibility-hotel');
 const previewImage=preview.querySelector('img');
 const browserTitle=section.querySelector('.visibility-browser-bar>span:nth-child(2)');
 const inquiry=section.querySelector('.inquiry-demo');
 inquiry.innerHTML=`<h4>Prueba una reserva</h4><p class="demo-booking-context"></p><form class="demo-booking-form"><div class="demo-date-row"><label>Fecha<input type="date" name="arrival" required></label><label class="demo-departure">Salida<input type="date" name="departure"></label></div><label><span class="demo-people-label">Personas</span><select name="people" aria-label="Número de personas"><option value="1">1 persona</option><option value="2" selected>2 personas</option><option value="3">3 personas</option><option value="4">4 personas</option><option value="5">5 personas</option><option value="6">6 personas</option></select></label><button type="submit" class="inquiry-button">Consultar disponibilidad <span aria-hidden="true">→</span></button></form><div class="demo-booking-options" hidden></div><div class="demo-booking-success" hidden></div><p class="demo-booking-status" role="status" aria-live="polite"></p><small>Simulación: sin pagos, envíos ni reservas reales.</small>`;
 const form=inquiry.querySelector('form'),arrival=form.elements.arrival,departure=form.elements.departure;
 const options=inquiry.querySelector('.demo-booking-options'),success=inquiry.querySelector('.demo-booking-success'),status=inquiry.querySelector('.demo-booking-status');
 const dateString=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);
 const after=new Date(tomorrow);after.setDate(after.getDate()+1);
 arrival.min=dateString(new Date());arrival.value=dateString(tomorrow);departure.value=dateString(after);
 let selected=examples[0],timer,renderToken=0;
 function resetBooking(){form.hidden=false;options.hidden=true;success.hidden=true;options.replaceChildren();success.replaceChildren();status.textContent='';arrival.setCustomValidity('');departure.setCustomValidity('')}
 function syncDates(){
  arrival.min=dateString(new Date());
  const next=new Date((arrival.value||dateString(new Date()))+'T12:00:00');next.setDate(next.getDate()+1);departure.min=dateString(next);
  if(departure.value<departure.min)departure.value=departure.min;
 }
 async function showExample(example,message='Explora el ejemplo y prueba una reserva.'){
  selected=example;picker.value=example.id;resetBooking();const token=++renderToken;
  result.querySelector('img').src=example.image;result.querySelector('img').alt=example.alt;
  result.querySelector('strong').textContent=example.name;
  result.querySelector('.demo-result-description').textContent=example.description;
  search.querySelector('.demo-search-status').textContent=message;
  browserTitle.textContent=example.name+' · Demo';
  inquiry.querySelector('.demo-booking-context').textContent=example.name;
  inquiry.querySelector('h4').textContent=example.type==='legal'||example.type==='salon'?'Prueba una cita':'Prueba una reserva';
  const hotel=example.type==='hotel';form.querySelector('.demo-departure').hidden=!hotel;departure.disabled=!hotel;departure.required=hotel;
  form.querySelector('.demo-date-row>label').firstChild.textContent=hotel?'Entrada':'Fecha';
  inquiry.querySelector('.demo-people-label').textContent=hotel?'Huéspedes':example.type==='fitness'?'Participantes':'Personas';syncDates();
  preview.setAttribute('aria-busy','true');
  const image=new Image();image.src=example.preview;
  try{await image.decode()}catch{if(token!==renderToken)return;search.querySelector('.demo-search-status').textContent='La imagen no se ha podido cargar. Prueba otro ejemplo.';preview.setAttribute('aria-busy','false');return}
  if(token!==renderToken)return;
  preview.classList.toggle('demo-full-preview',example.id!=='hotel');previewImage.src=example.preview;previewImage.alt=example.alt;preview.setAttribute('aria-busy','false');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('paused'))previewImage.animate([{opacity:.4},{opacity:1}],{duration:350,easing:'ease-out'});
 }
 const normalize=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function pick(pool){const others=pool.filter(item=>item.id!==selected.id);const available=others.length?others:pool;return available[Math.floor(Math.random()*available.length)]}
 function searchExamples(){
  clearTimeout(timer);const query=normalize(input.value.trim());
  if(!query){showExample(pick(examples),'Una idea para inspirarte. Escribe una búsqueda o prueba otra.');return}
  const exact=examples.filter(item=>normalize(item.name)===query||normalize(item.id)===query);
  const named=examples.filter(item=>normalize(item.name).includes(query));
  const matches=exact.length?exact:named.length?named:examples.filter(item=>item.tags.some(tag=>query.includes(normalize(tag))));
  showExample(pick(matches.length?matches:examples),matches.length?'Ejemplo relacionado con tu búsqueda.':'No hay una coincidencia en esta demo. Te mostramos otra idea.');
 }
 search.querySelector('form').addEventListener('submit',event=>{event.preventDefault();searchExamples()});
 input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(searchExamples,550)});
 search.querySelector('.demo-random').addEventListener('click',()=>{clearTimeout(timer);const example=pick(examples);input.value=example.query;showExample(example,'Una nueva idea para explorar.')});
 result.addEventListener('click',()=>{inquiry.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});arrival.focus({preventScroll:true})});
 form.addEventListener('input',()=>{resetBooking();syncDates()});
 form.addEventListener('submit',event=>{
  event.preventDefault();syncDates();if(!form.reportValidity())return;
  options.replaceChildren();const intro=document.createElement('p');intro.textContent='Disponibilidad de ejemplo';options.append(intro);
  selected.options.forEach(label=>{const button=document.createElement('button');button.type='button';button.textContent=label+' →';button.addEventListener('click',()=>confirmBooking(label));options.append(button)});
  const back=document.createElement('button');back.type='button';back.className='demo-back';back.textContent='Cambiar fecha o personas';back.addEventListener('click',()=>{resetBooking();arrival.focus()});options.append(back);
  form.hidden=true;options.hidden=false;status.textContent='Elige una opción para completar la simulación.';options.querySelector('button').focus({preventScroll:true});
 });
 function confirmBooking(option){
  options.hidden=true;success.hidden=false;success.replaceChildren();
  const title=document.createElement('strong');title.textContent=selected.type==='legal'||selected.type==='salon'?'¡Cita de prueba completada!':'¡Reserva de prueba completada!';
  const summary=document.createElement('p');const pretty=value=>new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'long'}).format(new Date(value+'T12:00:00'));
  summary.textContent=selected.name+' · '+pretty(arrival.value)+(selected.type==='hotel'?' – '+pretty(departure.value):'')+' · '+form.elements.people.value+' persona(s) · '+option;
  const note=document.createElement('p');note.textContent='Así lo vería tu cliente. No se ha realizado ninguna reserva real.';
  const restart=document.createElement('button');restart.type='button';restart.textContent='Volver a probar ↗';restart.className='inquiry-button';restart.addEventListener('click',()=>{resetBooking();arrival.focus()});
  success.append(title,summary,note,restart);status.textContent='Simulación completada. No se ha enviado ninguna solicitud.';restart.focus({preventScroll:true});
 }
 showExample(selected);
})();
