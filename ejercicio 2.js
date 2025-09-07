// Ejercicio 2: Inmutabilidad de `const`
const pi = 3.14
console.log (pi);
//const pi = 3.14159 causa el error
const circle = { radius : 10} ;
console.log(circle.radius); // 10
circle.radius = 15;
console.log(circle.radius); // 15