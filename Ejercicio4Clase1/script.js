const boton = document.getElementById("btnCambiar");

boton.addEventListener("click", () => {
    const destacados = document.getElementsByClassName("destacado");

    for (let i = 0; i < destacados.length; i++) {
        destacados[i].style.color = "red";
    }
});
