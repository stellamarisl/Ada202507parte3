const boton = document.getElementById("btn");

let colorActivo = false;

boton.addEventListener("click", () => {
    if (colorActivo === false){
        document.body.style.backgroundColor = "#2B9FE254";
        colorActivo = true;
    }else{
        document.body.style.backgroundColor = "";
        colorActivo = false;
    }
    
});