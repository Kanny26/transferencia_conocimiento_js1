//6. Conversión de minutos a horas y minutos
// • Solicita un número de minutos.
// • Convierte a formato: “X horas y Y minutos”.

//se declara las variables y se solicita los datos al usuario
let minutos = prompt("Ingrese un número de minutos:");
let horas = prompt("Ingrese un número de horas:");

//se realiza la conversión
let converhoras = minutos / 60;
let converminutos = horas * 60;

//se muestra el resultado
alert("Los minutos ingresados equivalen a: " + converhoras + " horas." + "\n" + "Las horas ingresadas equivalen a: " + converminutos + " minutos.");