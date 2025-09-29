// 2. Salario semanal
// • Solicita el número de horas trabajadas y el valor por hora.
// • Calcula el salario semanal.

//se declaran las variables
let horasTrabajadas = prompt("Ingrese el número de horas trabajadas:");
let valorPorHora = prompt("Ingrese el valor por hora:");

//se realiza el calculo del salario semanal
let salarioSemanal = horasTrabajadas * valorPorHora;

//se muestra el resultado
alert("El salario semanal es: " + salarioSemanal);