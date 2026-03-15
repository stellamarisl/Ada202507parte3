const formulario = document.getElementById('calculadora');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const operacion = document.getElementById('operacion').value;

    let res;

    if (operacion === '+') {
        res = num1 + num2;
    } else if (operacion === '-') {
        res = num1 - num2;
    } else if (operacion === '*') {
        res = num1 * num2;
    } else if (operacion === '/') {
        if (num2 === 0) {
            resultado.textContent = 'No se puede dividir por 0';
            return;
        }
        res = num1 / num2;
    } else {
        resultado.textContent = 'Seleccioná una operación';
        return;
    }

    resultado.textContent = `Resultado: ${res}`;
});
