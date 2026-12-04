function actualizarNombre() {
     var nombre = document.getElementById('nombre').value;
     document.getElementById('nombre-mostrado').innerText = nombre;
}

window.addEventListener('click', function(event) { //función anónima
    //console.log(event); //para saber qué evento ejecuta la función
    if (event.target.id === 'boton');
    actualizarNombre();
    event.preventdefault();
});