
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

// Menú para celulares
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Seleccionar paquetes
document.querySelectorAll('[data-plan]').forEach(a => {
  a.addEventListener('click', () => {
    const mensaje = document.querySelector('[name="mensaje"]');

    if (mensaje) {
      mensaje.value =
        'Me interesa el paquete ' +
        a.dataset.plan +
        '. Quisiera solicitar una cotización.';
    }
  });
});

// Enviar solicitud por WhatsApp
const formulario = document.querySelector('#contactForm');

if (formulario) {
  formulario.addEventListener('submit', e => {
    e.preventDefault();

    const d = new FormData(formulario);

    const message =
      `Solicitud SERFICONNECT
Nombre: ${d.get('nombre')}
Correo: ${d.get('correo')}
Negocio: ${d.get('negocio') || 'No indicado'}
Mensaje: ${d.get('mensaje')}`;

    // Número de WhatsApp empresarial
    const telefono = '17797327268';

    const enlace =
      `https://wa.me/${telefono}?text=${encodeURIComponent(message)}`;

    const estado = document.querySelector('#formStatus');

    if (estado) {
      estado.textContent =
        'Abriendo WhatsApp con tu solicitud preparada...';
    }

    // Abrir WhatsApp
    window.location.href = enlace;
  });
}



