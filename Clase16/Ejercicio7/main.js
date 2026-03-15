const lista = document.getElementById("lista")
const meta = document.getElementById("meta")

document.getElementById("buscar").addEventListener("click", () => {

const cantidad = document.getElementById("cantidad").value

const url = new URL("https://pokeapi.co/api/v2/pokemon")
url.searchParams.append("limit", cantidad)

fetch(url)
.then(res => res.json())
.then(data => {

lista.innerHTML = ""

data.results.forEach((pokemon, index) => {

const id = index + 1

const card = document.createElement("div")
card.classList.add("card")

const img = document.createElement("img")
img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`

const nombre = document.createElement("p")
nombre.textContent = pokemon.name
nombre.classList.add("nombre")

card.appendChild(img)
card.appendChild(nombre)

lista.appendChild(card)

})

meta.textContent = `Mostrando ${data.results.length} de ${data.count} Pokémon`

})

})