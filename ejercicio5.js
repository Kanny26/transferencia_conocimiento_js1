// 5. Tiempo de viaje
// • Solicita la distancia de un recorrido (km) y la velocidad promedio (km/h).
// • Calcula el tiempo estimado del viaje en horas.


//se declaran y solicitan los datos
let distancia = prompt("Ingresa la distancia del recorrido (km):");
let velocidadPromedio = prompt("Ingresa la velocidad promedio (km/h):");

//se calcula el tiempo del viaje
let tiempoviaje = distancia / velocidadPromedio;

//se muestra el tiempo de viaje 
alert("El tiempo estimado del viaje es: " + tiempoviaje + " horas.");