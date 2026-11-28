const contactSection=document.querySelector('#contacto');
const contactForm=document.querySelector('#contact-form');
let contactType='Presupuesto';
function selectContactMode(mode){
 contactType=mode;
 document.querySelectorAll('[data-contact-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.contactMode===mode)));
 const call=mode==='Llamada';const date=document.querySelector('#contact-date');
 document.querySelector('#date-field').hidden=!call;date.required=call;date.disabled=!call;
 const now=new Date();date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 document.querySelector('.contact-submit>span').textContent=call?'Preparar solicitud de llamada':'Preparar solicitud';
 document.querySelector('#form-status').textContent='';
}
document.querySelectorAll('[data-contact-mode]').forEach(button=>button.addEventListener('click',()=>selectContactMode(button.dataset.contactMode)));
selectContactMode('Presupuesto');
contactForm.addEventListener('submit',event=>{
 event.preventDefault();if(!contactForm.reportValidity())return;
 const data=new FormData(contactForm);
 const body=`WEBSTUDIO — SOLICITUD DE ${contactType.toUpperCase()}\n\nNombre: ${data.get('name')}\nEmail: ${data.get('email')}\nNegocio: ${data.get('business')}\n${contactType==='Llamada'?`Fecha preferida: ${data.get('date')}\n`:''}\nProyecto:\n${data.get('message')}\n\nBorrador local. No enviado; no constituye una reserva confirmada.`;
 const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='solicitud-webstudio.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 document.querySelector('#form-status').textContent='Solicitud descargada. No se ha enviado ni confirmado ninguna reserva.';
});
if('IntersectionObserver' in window){
 contactSection.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){contactSection.classList.add('in-view');observer.disconnect();}},{threshold:.08});observer.observe(contactSection);
}
