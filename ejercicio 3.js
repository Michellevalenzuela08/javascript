// Ejercicio 3: Bloques de Código y Alcance
// 1. Declara la variable `x` usando `let`
let X = 5;
if (true) {
// 2. Declara otra variable `x` usando `let` dentro del bloque
let X = 10;
console.log(X); // ¿Qué valor esperas aquí? Un 10
}
console.log(X); // ¿Qué valor esperas aquí? R: Un 5
// 4. Repite el ejercicio usando `const`
const Y = 5;
if (true) {
const Y = 10;
console.log(Y); // ¿Qué valor esperas aquí? R: un 10
}
console.log(Y); // ¿Qué valor esperas aquí? R: un 5