const textarea = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const maxCaracteres = 150;

textarea.addEventListener('input', function() {
    const texto = textarea.value.length;
    const restantes = maxCaracteres - texto;
    contador.textContent = `${restantes} caracteres restantes`;
    if (texto > maxCaracteres) {
        textarea.value = textarea.value.slice(0, maxCaracteres);
        contador.style.color = 'red';
    } else {
        contador.style.color = 'black';
    }

});