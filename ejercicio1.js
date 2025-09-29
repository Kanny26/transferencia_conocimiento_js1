// 1. Factura de compra simple

// • Solicita el nombre de un producto, su precio y la cantidad comprada.
// • Calcula el total a pagar.
// • Muestra: "El total a pagar por [cantidad] [producto] es: [total]".


//se declara las variables
let producto = prompt("Ingrese el nombre del producto:");
let precio = prompt("Ingrese el precio del producto:");
let cantidad = prompt("Ingrese la cantidad comprada:");

//se realiza el calculo del total
let total = precio * cantidad;

//se muestra el resultado
alert("El total a pagar por " + cantidad + " " + producto + " es: " + total);