// Seleccionamos el botón y las cajas
const boton = document.getElementById("cambiarTexto");
const cajas = document.getElementsByClassName("caja");


// Función para generar un color aleatorio en formato HEX
function colorAleatorio() {
  const letras = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }
  return color;
}


// Evento al dar clic
boton.addEventListener("click", () => {
  for (let i = 0; i < cajas.length; i++) {
    cajas[i].style.backgroundColor = colorAleatorio();
  }
});
