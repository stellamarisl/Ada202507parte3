const lista = document.getElementById("lista")

// COLECCIÓN
document.getElementById("todos").addEventListener("click", () => {

fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
.then(res => res.json())
.then(data => {

lista.innerHTML = ""

data.results.forEach(pokemon => {

const li = document.createElement("li")
li.textContent = pokemon.name

lista.appendChild(li)

})
})
})

// RECURSO INDIVIDUAL
document.getElementById("uno").addEventListener("click", () => {

fetch("https://pokeapi.co/api/v2/pokemon/5")
.then(res => res.json())
.then(data => {

lista.innerHTML = ""

const li = document.createElement("li")
li.textContent = data.name

lista.appendChild(li)

})

})