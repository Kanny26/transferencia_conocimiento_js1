// 7. Cálculo de descuento simple
// • Solicita el precio de un producto.
// • Calcula el precio final con un 10% de descuento.

//se declara la variable y se solicita el dato al usuario
let precioproducto = prompt("Ingrese el precio del producto:");

//se realiza el cálculo del descuento
let descuento = precioproducto * 0.10;
let preciodescuento = precioproducto - descuento;

//se muestra el resultado
alert("El precio final con descuento es: " + preciodescuento);

