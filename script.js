const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));document.querySelectorAll('[data-plan]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('[name=mensaje]').value='Me interesa el paquete '+a.dataset.plan+'. Quisiera solicitar una cotización.';}));document.querySelector('#contactForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const message=`Solicitud SERFICONNECT\nNombre: ${d.get('nombre')}\nCorreo: ${d.get('correo')}\nNegocio: ${d.get('negocio')||'No indicado'}\nMensaje: ${d.get('mensaje')}`
const telefono = '17797327268';
const enlace = `https://wa.me/${telefono}?text=${encodeURIComponent(message)}`;

document.querySelector('#formStatus').textContent =
  'WhatsApp se abrirá con tu mensaje preparado. Presiona Enviar para compartirlo.';

window.open(enlace, '_blank', 'noopener,noreferrer');
});



