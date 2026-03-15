const lista = document.getElementById("lista")

document.getElementById("buscar").addEventListener("click", () => {

const cantidad = document.getElementById("cantidad").value

const url = new URL("https://pokeapi.co/api/v2/pokemon")

url.searchParams.append("limit", cantidad)

fetch(url)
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