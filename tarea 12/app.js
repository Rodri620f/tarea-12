/* ejercicio 1 comprueba si una edad alamacenada en una variable es mayor de edad , es decir ,
que su valor desa mayor de 18 si es asi imprime el texto eres mayor de edad, caso cotrario no eres
mayor de edad 

let edad = Number(prompt("ingrese su edad"));
if (edad >= 18){
    console.log("eres mayor de edad");
}
else {
    console.log("no eres mayor de edad");
}

ejercicio 2: dada una nota alacenada en una variable imprime su equivalente , 
 1. >=0 , pero < 5 , SUSPENSO
 2. >= 5 , pero < 6, SUFICIENTE
 3. >= 6 , pero < 7, BIEN 
 4. >=7, pero <9, NOTABLE
 5. >= 9 , pero <= 10 , SOBRESALIENTE 
 en cualquier otro caso imprimir el mensaje: nota no valida */
 /*let nota = Number(prompt("ingrese nota: "));
 if (nota >= 0 && nota < 5){
    console.log("SUSPENSO");
 }
 else if (nota >= 5 && nota < 6){
    console.log("SUFICIENTE");
 }
 else if (nota >= 6 && nota < 7){
    console.log("BIEN");
 }
 else if (nota >= 7 && nota < 9){
    console.log("NOTABLE");
 }
 else if ( nota >= 9 && nota <= 10){
    console.log("SOBRESALIENTE");
 }
 else {
    console.log("nota no valida");
 }*/
 /*existe 2 variables una variable con un nombre y otro con apellido
 primero hay que comprobar el nombre, si es igual a Daniel, se comprueba el apellido
 si es igual a ramos, se imprime por pantalla el texto "nombre y apellidos correctos"
 en caso que le nombre sea Daniel, pero e apellido no sea Ramos se imprime por pantalla "apellido incorrecto"
 en caso que el nombre no sea daniel se imprime por pantalla "usuario desconocido"
 
let nombre = prompt("Ingrese nombre: ");
let apellido = prompt("Ingrese apellido: ");

if (nombre == "Daniel") {
    if (apellido == "Ramos") {
        console.log("Nombre y apellido correctos");
    }
}
if (nombre =="Daniel"){
    if(apellido != "Ramos"){
        console.log("apellido incorrecto");
    }
}
else {
    console.log("Usuario desconocido");
}
*/
/*dada una lista con diferentes nota se debe imprimir la mas baja y la mas alta 
nota = [4.5, 9, 3.2, 1.5, 6.4, 7.2] 

let nota =[4.5, 9, 3.2, 1.5, 6.4, 7.2];
let mayor = nota [0];
let menor = nota [0];
for (let i = 0 ; i <  6; i++){
    if(nota [i] > mayor ){
        mayor = nota [i];
        }
    if (nota [i] < menor ){
        menor = nota [i];
    }
}
console.log("mayor: " + mayor);
console.log("menor: " + menor);

ejercicio 5 

let frutas = ["manzana", "pera", "piña", "kiwi", "melotocon", "cereza", "uva", "palta"];

let fruta = prompt("escriba una fruta: ");

let encontrada = false;

for (let i in frutas){
    if (frutas[i] == fruta){
        encontrada = true;
    }
}

if (encontrada == true){
    console.log(fruta + " SI esta en la lista");
}
else {
    console.log(fruta + " NO esta en la lista");
}

ejercicico 6 
mostrar mes selecionado enero , febrero, marzo , abril , mayo 
*/
let mes = prompt("ingrese el mes seleccionado: ");
