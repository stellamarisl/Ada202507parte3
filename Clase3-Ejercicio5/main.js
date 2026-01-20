const abuelo = document.getElementById("abuelo");
const padre = document.getElementById("padre");
const hijo = document.getElementById("hijo");

abuelo.addEventListener("click", () => {
    console.log("Click en el ABUELO");
});

padre.addEventListener("click", () => {
    console.log("Click en el PADRE");
});

hijo.addEventListener("click", (evento) => {
    evento.stopPropagation();
    console.log("Click en el HIJO");
});
