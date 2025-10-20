const button = document.getElementById("btnContador");
const incrementa = document.getElementById("conteo");
let contador = 0; 

incrementa.textContent = "clicks = 0";

button.onclick = function() {
  contador++
  incrementa.textContent = "clicks = " + contador;
};

//este estuvo mas suave fue como la recapitulacion de todo, el text.content y reutilice mucho de el ejercico de el boton
//solo agregue otra variable para guardar la cuenta y guardar los clicks