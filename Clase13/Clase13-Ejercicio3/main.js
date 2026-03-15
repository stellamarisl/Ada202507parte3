const form = document.getElementById("formPost");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", function(e){

e.preventDefault();

const title = document.getElementById("title").value;
const body = document.getElementById("body").value;

mensaje.textContent = "Enviando...";

fetch("https://jsonplaceholder.typicode.com/posts", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
title: title,
body: body,
userId: 1
})

})

.then(response => {

if(!response.ok){
throw new Error("Error en la petición");
}

return response.json();

})

.then(data => {

mensaje.textContent = "¡Post creado!";
console.log(data);

})

.catch(error => {

mensaje.textContent = "Error al enviar";
console.error(error);

});

});
