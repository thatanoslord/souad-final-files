const WHATSAPP = '212648851604'; // numéro du cabinet, sans + ni espaces
const form = document.getElementById('form');
const status = document.getElementById('status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  form.querySelectorAll('input, select, textarea').forEach((field) => {
    const empty = field.required && field.type !== 'checkbox' && !field.value.trim();
    const bad = empty || !field.checkValidity();
    field.classList.toggle('invalid', bad);
    field.setAttribute('aria-invalid', bad);
    if (bad && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    status.textContent = 'Veuillez vérifier les champs encadrés en rouge.';
    firstInvalid.focus();
    return;
  }
  const data = new FormData(form);
  const text = [
    'Bonjour, je souhaite contacter le cabinet.',
    `Nom : ${data.get('nom')}`,
    `Téléphone : ${data.get('telephone')}`,
    `E-mail : ${data.get('email') || '-'}`,
    `Domaine : ${data.get('domaine')}`,
    `Message : ${data.get('message')}`,
  ].join('\n');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  status.textContent = 'Dans WhatsApp, appuyez sur Envoyer pour transmettre votre message.';
});