const boton = document.getElementById("btnImagen");
const imagen = document.getElementById("foto");

let imagenOriginal = true;

boton.addEventListener("click", () => {
    if (imagenOriginal) {
        imagen.src = "/Ejercicio5/assets/mafalda11.png";
    } else {
        imagen.src = "/Ejercicio5/assets/mafalda7.png";
    }
    imagenOriginal = !imagenOriginal;
});
