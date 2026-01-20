const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value;

    // redirección con parámetro
    location.href = `bienvenida.html?nombre=${nombre}`;
});
