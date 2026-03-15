const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("cargar");
const reintentar = document.getElementById("reintentar");

function cargarDatos(){

mensaje.textContent = "Cargando...";

fetch("https://jsonplaceholder.typicode.com/INVALIDO")

.then(response => {

if(!response.ok){
throw new Error("Error en la respuesta");
}

return response.json();

})

.then(data => {

mensaje.textContent = "Datos cargados correctamente";

})

.catch(error => {

mensaje.textContent = "No se pudieron cargar los datos";
reintentar.style.display = "inline";

console.error(error);

});

}

boton.addEventListener("click", cargarDatos);
reintentar.addEventListener("click", cargarDatos);