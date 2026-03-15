formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const colorSeleccionado = document.querySelector('input[name="color"]:checked');
    const pasatiemposSeleccionados = document.querySelectorAll('input[name="pasatiempo"]:checked');

    if (!colorSeleccionado) {
        resultado.textContent = 'Por favor seleccioná un color.';
        resultado.className = 'advertencia';
        return;
    }

    if (pasatiemposSeleccionados.length === 0) {
        resultado.textContent = 'Por favor seleccioná al menos un pasatiempo.';
        resultado.className = 'advertencia';
        return;
    }

    let mensaje = `Color elegido: ${colorSeleccionado.value}<br>Pasatiempos: `;

    pasatiemposSeleccionados.forEach(function (item) {
        mensaje += item.value + ' ';
    });

    resultado.innerHTML = mensaje;
    resultado.className = 'correcto';
});

