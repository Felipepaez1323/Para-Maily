const openBtn = document.getElementById('openLetterBtn');
const closedContent = document.getElementById('closedContent');
const openedContent = document.getElementById('openedContent');
const envelope = document.getElementById('envelopeContainer');

openBtn.addEventListener('click', () => {
    // Cambiamos el contenido visual
    closedContent.style.display = 'none';
    openedContent.style.display = 'block';

    // Cambiamos el fondo de la tarjeta a blanco puro
    envelope.style.backgroundColor = '#ffffff';

    // Actualizamos el botón
    openBtn.innerText = '¡Abierta! 💖';
    openBtn.disabled = true;
    openBtn.style.opacity = '0.8';
    openBtn.style.cursor = 'default';
});