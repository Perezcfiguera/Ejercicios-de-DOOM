const imagen = document.getElementById('imagenCambio');

imagen.onmouseover = function() {
    imagen.src = "https://img.pokemondb.net/artwork/large/greninja.jpg";
}

imagen.onmouseout = function() {
    imagen.src = "https://albumizr.com/ia/03033a4fb4be594c65a0a3105cf750e8.jpg";
}


//QUE INFIERNO DE EJERCICIO, fue un dolor de cabeza conseguir como funcionaba el imagen.src porque todos me lo explicaban en html
//de paso que habia colocado el ID diferente y no funcionaba
//luego se le olvido colocarle el igual a la funcion
// y de ultimo estaba colocando los url al reves y no le daba de verdad que me frustre a morir
//Aprendi que esto se llama funcion manejadora de eventos :D