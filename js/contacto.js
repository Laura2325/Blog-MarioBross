const formulario = document.getElementById('formularioContacto');
const popup = document.getElementById('popupExito');
const cerrarPopup = document.getElementById('cerrarPopup');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  popup.style.display = 'flex';
  formulario.reset();
});

cerrarPopup.addEventListener('click', () => {
  popup.style.display = 'none';
});
