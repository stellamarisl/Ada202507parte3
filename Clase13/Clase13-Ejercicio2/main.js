const lista = document.getElementById("lista-posts");
const mensaje = document.getElementById("mensaje");

fetch("https://jsonplaceholder.typicode.com/posts")

.then(response => {
    if(!response.ok){
        throw new Error("Error en la respuesta de la API");
    }
    return response.json();
})

.then(posts => {

    mensaje.textContent = "";

    posts.forEach(post => {

        const li = document.createElement("li");
        li.textContent = post.title;

        lista.appendChild(li);

    });

})

.catch(error => {

    mensaje.textContent = "Error al cargar los datos";

    console.error(error);

});
