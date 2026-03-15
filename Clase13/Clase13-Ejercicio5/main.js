// Seleccionamos el elemento donde mostraremos los mensajes
const mensaje = document.getElementById("mensaje");

// Evento del botón para iniciar la petición
document.getElementById("buscar").addEventListener("click", () => {

    // Estado de carga mientras esperamos la respuesta
    mensaje.textContent = "Cargando...";

    fetch("https://jsonplaceholder.typicode.com/posts/9999")

    .then(response => {

        // Verificamos el status code de la respuesta

        if (response.status === 404) {
            mensaje.textContent = "Post no encontrado";
            return null;
        }

        if (response.status === 200) {
            return response.json();
        }

    })

    .then(data => {

        // Si hay datos (status 200) mostramos el título del post
        if(data){
            mensaje.textContent = "Título: " + data.title;
        }

    })

    .catch(error => {

        // Si ocurre un error de red
        mensaje.textContent = "Error al conectar con el servidor";
        console.error(error);

    });

});
