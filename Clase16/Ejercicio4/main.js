const lista = document.getElementById("lista")

document.getElementById("buscar").addEventListener("click", () => {

const userId = document.getElementById("userId").value
const orden = document.getElementById("orden").value

const url = new URL("https://jsonplaceholder.typicode.com/posts")

if(userId){
url.searchParams.append("userId", userId)
}

url.searchParams.append("_sort", "title")
url.searchParams.append("_order", orden)

fetch(url)
.then(res => res.json())
.then(data => {

lista.innerHTML = ""

data.forEach(post => {

const li = document.createElement("li")
li.textContent = post.title

lista.appendChild(li)

})

})

})