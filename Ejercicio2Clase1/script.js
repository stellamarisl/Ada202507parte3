const btnAgregar = document.getElementById("btnAgregar");
const btnEliminar = document.getElementById("btnEliminar");
const contenedor = document.getElementById("contenedor");

btnAgregar.addEventListener("click", () => {
    const parrafo = document.createElement("p");
    parrafo.textContent = "Hola, esto lo creo JavaScript 🥰";
    contenedor.appendChild(parrafo);
});

btnEliminar.addEventListener("click", () => {
    if (contenedor.lastElementChild) {
        contenedor.removeChild(contenedor.lastElementChild);
    }
});
