// Validación del formulario: usa las reglas nativas de HTML5 y muestra mensajes propios.
const form = document.getElementById('form-contacto');
const ok = document.getElementById('form-ok');

const mensajes = {
  nombre:   { valueMissing: 'Escribe tu nombre.', tooShort: 'El nombre debe tener al menos 3 letras.' },
  correo:   { valueMissing: 'Escribe tu correo.', typeMismatch: 'El correo debe tener el formato nombre@dominio.com.' },
  telefono: { patternMismatch: 'Usa un número dominicano, por ejemplo 809-555-0123.' },
  servicio: { valueMissing: 'Elige un servicio de la lista.' },
  mensaje:  { valueMissing: 'Cuéntanos qué necesitas.', tooShort: 'El mensaje debe tener al menos 20 caracteres.' }
};

function validar(campo) {
  const error = document.getElementById(campo.id + '-error');
  let texto = '';
  for (const tipo in mensajes[campo.id]) {
    if (campo.validity[tipo]) { texto = mensajes[campo.id][tipo]; break; }
  }
  error.textContent = texto;
  campo.setAttribute('aria-invalid', texto ? 'true' : 'false');
  return !texto;
}

form.querySelectorAll('input, select, textarea').forEach(campo => {
  campo.addEventListener('blur', () => validar(campo));
  campo.addEventListener('input', () => { if (campo.getAttribute('aria-invalid') === 'true') validar(campo); });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const campos = [...form.querySelectorAll('input, select, textarea')];
  const validos = campos.map(validar);
  if (validos.includes(false)) {
    ok.textContent = '';
    campos[validos.indexOf(false)].focus();
    return;
  }
  ok.textContent = 'Mensaje enviado. Te responderemos en menos de un día laborable.';
  form.reset();
  campos.forEach(c => c.removeAttribute('aria-invalid'));
});
