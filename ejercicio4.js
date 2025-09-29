// 4. Consumo de gasolina
// • Solicita la cantidad de kilómetros recorridos y el consumo por kilómetro
// (litros/km).
// • Calcula los litros totales consumidos.

//se declaran y solicitan los datos
let km = prompt("Ingresa la cantidad de kilómetros recorridos:");
let consumoporkm = prompt("Ingresa el consumo por kilómetro (litros/km):");

//se calcula el consumo total
let litrosConsumidos = km * consumoporkm;

//se muestra el resultado
alert("Los litros totales consumidos son: " + litrosConsumidos + " litros.");

