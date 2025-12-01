document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.booking-form');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      manejarReserva(form);
    });
  });
});

function manejarReserva(form) {
  const negocio = form.dataset.negocio || 'Reserva';
  const nombre = form.querySelector('[name="nombre"]').value.trim();
  const telefono = form.querySelector('[name="telefono"]').value.trim();
  const fecha = form.querySelector('[name="fecha"]').value;
  const hora = form.querySelector('[name="hora"]').value;
  const personas = form.querySelector('[name="personas"]');
  const servicio = form.querySelector('[name="servicio"]');
  const mensaje = form.querySelector('[name="mensaje"]').value.trim();

  if (!nombre || !telefono || !fecha || !hora) {
    mostrarEstado(form, 'Completá nombre, teléfono, fecha y hora para continuar.', true);
    return;
  }

  const personasServicioValor = personas ? personas.value : servicio ? servicio.value : '';
  const detalleLabel = personas ? 'Personas' : 'Servicio';
  const texto = `Nueva reserva para ${negocio}\nNombre: ${nombre}\nTeléfono: ${telefono}\nFecha: ${fecha}\nHora: ${hora}\n${detalleLabel}: ${personasServicioValor}\nMensaje: ${mensaje || 'Sin mensaje'}`;
  const link = `https://wa.me/5493880000000?text=${encodeURIComponent(texto)}`;

  mostrarEstado(form, 'Tu reserva fue registrada, te contactaremos por WhatsApp.', false, link);
}

function mostrarEstado(form, mensaje, esError = false, link = '') {
  let estado = form.nextElementSibling;
  if (!estado || !estado.classList.contains('form-actions')) {
    estado = document.createElement('div');
    estado.className = 'form-actions';
    form.insertAdjacentElement('afterend', estado);
  }

  estado.innerHTML = '';

  const confirm = document.createElement('div');
  confirm.className = 'confirmation';
  confirm.textContent = mensaje;
  if (esError) {
    confirm.style.color = '#f97316';
  }
  estado.appendChild(confirm);

  if (link && !esError) {
    const btnWhats = document.createElement('a');
    btnWhats.className = 'btn btn-primary';
    btnWhats.textContent = 'Enviar por WhatsApp';
    btnWhats.href = link;
    btnWhats.target = '_blank';
    btnWhats.rel = 'noopener noreferrer';
    estado.appendChild(btnWhats);
  }
}

function abrirPago() {
  const modal = document.querySelector('.payment-modal');
  const spinner = modal.querySelector('.spinner');
  const success = modal.querySelector('.success-icon');
  const text = modal.querySelector('.payment-text');

  spinner.style.display = 'block';
  success.style.display = 'none';
  text.textContent = 'Procesando pago…';
  modal.classList.add('show');

  setTimeout(simularPago, 1500);
}

function simularPago() {
  const modal = document.querySelector('.payment-modal');
  if (!modal.classList.contains('show')) return;
  const spinner = modal.querySelector('.spinner');
  const success = modal.querySelector('.success-icon');
  const text = modal.querySelector('.payment-text');

  spinner.style.display = 'none';
  success.style.display = 'block';
  text.textContent = 'Pago aprobado. Recibirás la confirmación de tu reserva.';
}

function cerrarPago() {
  const modal = document.querySelector('.payment-modal');
  modal.classList.remove('show');
}
