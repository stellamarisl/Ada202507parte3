const estado = document.getElementById("estado");
const secuencia = ["a", "s", "d"];
let posicionActual = 0;

document.addEventListener("keydown", (evento) => {
    evento.preventDefault();
    const tecla = evento.key.toLowerCase();

    if (tecla === secuencia[posicionActual]) {
        posicionActual++;
        estado.textContent = `✔ Bien (${tecla.toUpperCase()})`;
        estado.className = "estado bien";

        if (posicionActual === secuencia.length) {
            estado.textContent = "🎉 ¡Ganaste!";
            estado.className = "estado ganaste";
            posicionActual = 0;
        }

    } else {
        estado.textContent = "❌ Te equivocaste";
        estado.className = "estado error";
        posicionActual = 0;
    }
});
const botonReiniciar = document.getElementById("reiniciar");
function reiniciarJuego() {
    posicionActual = 0;
    estado.textContent = "Esperando teclas...";
    estado.className = "estado esperando";
}
botonReiniciar.addEventListener("click", () => {
    reiniciarJuego();
});
reiniciarJuego();
