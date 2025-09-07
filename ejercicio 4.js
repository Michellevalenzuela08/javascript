// Ejercicio 4: Ciclos y Alcance de Variables
// 1. Usando `var`
for (var i = 0; i < 5; i++) {
console.log (i); //Imprime en consola el valor de i
}
//Imprime en consola el valor de i
console.log (i);
// var imprime sin importar el bloque
console.log ("Espacio para diferenciar i de o")
// 2. Usando `let`
for (let o = 0; o < 5; o++) {
//Imprime en consola el valor de i
console.log (o);
}
//Imprime en consola el valor de i
// console.log (o);
//for solo imprime sin importar su bloque en el que se encuentra
//3. Usando `const` for (const p= 0; p < 5; p++ ) {
//Imprime en consola el valor de i console.log = (p);}
//Const da fallo debido a que no permite una reasignacion de su valor en un mismo bloque