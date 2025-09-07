// Ejercicio 1: Diferencias entre `var` y `let`
function displayMessage() {
// Declaramos message con var
var message = "Hello, World!";
console.log("Fuera del if:", message);
if (true) {
// Declaramos otra variable con el mismo nombre pero usando let
let message = "Hello, JavaScript!";
console.log("Dentro del if:", message);
}
// Volvemos a imprimir para ver si cambió
console.log("Después del if:", message);
}
// Llama a la función
displayMessage();