//1. Palabra de entrada
const palabra = "Manzana";

const cantidadLetras = palabra.length;

console.log(`La palabra tiene ${cantidadLetras} letras.`);

//2. Frase y letra a buscar
const frase = "Me encanta el café";
const letraBuscada = "e";

let contador = 0;

for (let i = 0; i < frase.length; i++) {
    if (frase[i].toLowerCase() === letraBuscada.toLowerCase()) {
        contador++;
    }
}
console.log(`La letra '${letraBuscada}' aparece ${contador} veces.`);
//3. Texto de entrada
const texto = "Quito";

const textoInvertido = texto.split('').reverse().join('');

console.log(textoInvertido);
//4. Cadenas de entrada
const apellido1 = "García";
const apellido2 = "Pérez";

if (apellido1.length > apellido2.length) {
    console.log(`El apellido '${apellido1}' tiene más letras.`);
} else if (apellido2.length > apellido1.length) {
    console.log(`El apellido '${apellido2}' tiene más letras.`);
} else {
    console.log(`Los apellidos '${apellido1}' y '${apellido2}' tienen la misma cantidad de letras.`);
}
//5. Nombre completo
const nombreCompleto = "Ana María Torres";

const palabras = nombreCompleto.split(' ');
const iniciales = palabras.map(p => p[0].toUpperCase()).join('.') + '.';
console.log(iniciales);
//6. Cadena de entrada
const palabra6 = "Programador";

let palabra6Modificada = "";
for (let i = 0; i < palabra6.length; i++) {
    if (palabra6[i] === 'o') {
        palabra6Modificada += '#';
    } else {
        palabra6Modificada += palabra6[i];
    }
}
console.log(palabraModificada);

//7. Palabra de entrada
const palabra7 = "radar";

const palabra7Lower = palabra7.toLowerCase();

const palabra7Invertida = palabra7Lower.split('').reverse().join('');

if (palabraLower === palabraInvertida) {
    console.log(`La palabra '${palabra7}' es un palíndromo.`);
} else {
    console.log(`La palabra '${palabra7}' no es un palíndromo.`);
}
//8. Frases de entrada
const frase1 = "Me gusta el fútbol";
const frase2 = "Prefiero el baloncesto";

if (frase1.length > frase2.length) {
    console.log(`La frase '${frase1}' tiene más caracteres.`);
} else if (frase2.length > frase1.length) {
    console.log(`La frase '${frase2}' tiene más caracteres.`);
} else {
    console.log(`Las frases tienen la misma cantidad de caracteres.`);
}
//9. Texto y carácter a buscar
const texto9 = "Examen de programación";
const caracterBuscado = "m";
let contador9 = 0;

for (let i = 0; i < texto9.length; i++) {
    if (texto9[i].toLowerCase() === caracterBuscado.toLowerCase()) {
        contador++;
    }
}
console.log(`La letra '${caracterBuscado}' aparece ${contador} veces.`);
//10. Oración de entrada
const oracion = "Me gusta aprender programación";

const palabras10 = oracion.split(' ');

palabras10.forEach(palabra10 => {
    console.log(palabra10);
});
//11 Arreglo de entrada
const numeros = [6, 10];

function obtenerDivisores(num) {
    const divisores = [];
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            divisores.push(i);
        }
    }
    return divisores;
}
numeros.forEach(num => {
    const divisores = obtenerDivisores(num);
    console.log(`Divisores de ${num}: ${divisores.join(', ')}`);
});
//12. Arreglo de entrada
const numeros12 = [6, 12];

function sumaDivisores(num) {
    let suma = 0;
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            suma += i;
        }
    }
    return suma;
}
numeros12.forEach(num => {
    console.log(`Suma divisores de ${num} = ${sumaDivisores(num)}`);
});
//13 Arreglo de entrada
const numeros13 = [6, 10, 28];

function sumaDivisoresPropios(num) {
    let suma = 0;
    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            suma += i;
        }
    }
    return suma;
}

const numerosPerfectos = numeros13.filter(num => sumaDivisoresPropios(num) === num);
console.log(`Números perfectos: ${numerosPerfectos.join(', ')}`);
//14. Arreglo de entrada
const numeros14 = [7, 8, 13];
function esPrimo(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
const numerosPrimos = numeros14.filter(num => esPrimo(num));
console.log(`Números primos: ${numerosPrimos.join(', ')}`);
//15. Arreglo de entrada
const numeros15 = [3, 5];
function factorial(num) {
    let resultado = 1;
    for (let i = 2; i <= num; i++) {
        resultado *= i;
    }
    return resultado;
}
numeros15.forEach(num => {
    console.log(`${num}! = ${factorial(num)}`);
});
//16. Arreglo de entrada
const numeros16 = [123, 450];
function invertirNumero(num) {
    return parseInt(num.toString().split('').reverse().join(''), 10);
}

const numerosInvertidos = numeros16.map(num => invertirNumero(num));

console.log(numerosInvertidos);
//17. Arreglo de entrada
const numeros17 = [5, 7, 9, 3, 6];

const suma = numeros17.reduce((acumulador, num) => acumulador + num, 0);
const promedio = suma / numeros17.length;
console.log(`El promedio es ${promedio}.`);
//18. Arreglo de entrada
const numeros18 = [2, 5, 7, 8, 10];
const cantidadImpares = numeros18.filter(num => num % 2 !== 0).length;
console.log(`Cantidad de impares: ${cantidadImpares}`);
//19. Arreglo de edades
const edades = [15, 22, 18, 30, 12];
const mayoresDeEdad = edades.filter(edad => edad >= 18).length;
console.log(`Mayores de edad: ${mayoresDeEdad}`);
//20 Arreglo de entrada
const arreglo = [4, 8, 15, 23];
const valorBuscado = 15;

if (arreglo.includes(valorBuscado)) {
    console.log(`El valor ${valorBuscado} sí existe en el arreglo.`);
} else {
    console.log(`El valor ${valorBuscado} no existe en el arreglo.`);
}
//21. Arreglo de palabras
const palabras21 = ["Me", "gusta", "programar"];
const frase21 = palabras21.join(' ');
console.log(frase21);
//22 Arreglo de entrada
const numeros22 = [2, 3, 4];
const cubos = numeros22.map(num => Math.pow(num, 3));
console.log(cubos);
//23 Arreglo de entrada
const numeros23 = [3, 5];
function tablaMultiplicar(num) {
    const tabla = [];
    for (let i = 1; i <= 10; i++) {
        tabla.push(num * i);
    }
    return tabla;
}
numeros23.forEach(num => {
    console.log(`Tabla de ${num}: ${tablaMultiplicar(num).join(', ')}`);
});
//24 Arreglo de entrada
const numeros24 = [4, 6];
function factorial(num) {
    let resultado = 1;
    for (let i = 2; i <= num; i++) {
        resultado *= i;
    }
    return resultado;
}
const factoriales = numeros24.map(num => factorial(num));
console.log(factoriales);
//25 Arreglo de entrada
const numeros25 = [3, 8, 11, 14, 25];
const numerosPares = numeros25.filter(num => num % 2 === 0);
console.log(numerosPares);
//26. Arreglos de entrada
const A = [2, 4, 6];
const B = [1, 3, 5];
const C = A.map((num, index) => num + B[index]);
console.log(C);
