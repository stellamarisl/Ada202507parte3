// ELEMENTOS DEL DOM
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");
const form = document.getElementById("formPost");


// ============================
// 1️⃣ GET - OBTENER RAZAS
// ============================

fetch("https://api.thedogapi.com/v1/breeds?limit=10", {

headers:{
"x-api-key":"live_FwJtzV28NY23siBMUSBJku9LnCW89dutenTuEzXf4a1qk5ZE0vNe3kn6ggtJEYKB"
}

})

.then(response => {

if(!response.ok){
throw new Error("Error en la respuesta");
}

return response.json();

})

.then(data => {

    data.forEach(perro => {

        const li = document.createElement("li");
        
        const img = document.createElement("img");
        
        if(perro.image){
        img.src = perro.image.url;
        }
        
        const nombre = document.createElement("p");
        nombre.textContent = perro.name;
        
        // agregamos primero la imagen
        li.appendChild(img);
        
        // después el nombre
        li.appendChild(nombre);
        
        lista.appendChild(li);
        
        });

})

.catch(error => {

mensaje.textContent = "No se pudieron cargar los datos";
console.error(error);

});


// ============================
// 2️⃣ POST - CREAR POST
// ============================

form.addEventListener("submit", function(e){

e.preventDefault();

const title = document.getElementById("title").value;
const body = document.getElementById("body").value;

fetch("https://jsonplaceholder.typicode.com/posts", {

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
title:title,
body:body
})

})

.then(response => response.json())
.then(data => {

console.log("Post creado:", data);

})

.catch(error => {

console.error("Error al enviar", error);

});

});


// ============================
// 3️⃣ PATCH - EDITAR POST
// ============================

fetch("https://jsonplaceholder.typicode.com/posts/1", {

method:"PATCH",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
title:"Título actualizado"
})

})

.then(response => response.json())
.then(data => console.log("Post actualizado:", data));



// ============================
// 4️⃣ DELETE - ELIMINAR POST
// ============================

fetch("https://jsonplaceholder.typicode.com/posts/1", {

method:"DELETE"

})

.then(response => {

if(response.ok){
alert("Post eliminado");
}

});                                       
                    
                        