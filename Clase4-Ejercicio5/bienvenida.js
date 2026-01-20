const params = new URLSearchParams(location.search);
const nombre = params.get('nombre');

const mensaje = document.getElementById('mensaje');
mensaje.textContent = `Bienvenida, ${nombre}`;
