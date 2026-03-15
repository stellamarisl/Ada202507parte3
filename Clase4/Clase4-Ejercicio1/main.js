const formulario = document.querySelector('#formulario');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    resultado.innerHTML = `<h2>Datos enviados:</h2>
    <p>Nombre: ${nombre}</p>
    <p>Edad: ${edad}</p>`;
});
