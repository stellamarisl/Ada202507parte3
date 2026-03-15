let pagina = 0
const limite = 10

function cargarPokemon(){

const offset = pagina * limite

fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limite}&offset=${offset}`)
.then(res => res.json())
.then(data => {

lista.innerHTML = ""

data.results.forEach(pokemon => {

const li = document.createElement("li")
li.textContent = pokemon.name

lista.appendChild(li)

})
})
}

document.getElementById("siguiente").addEventListener("click", () => {
pagina++
cargarPokemon()
})

document.getElementById("anterior").addEventListener("click", () => {
if(pagina > 0){
pagina--
cargarPokemon()
}
})

cargarPokemon()