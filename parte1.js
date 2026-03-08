// Array com 20 elementos
let numeros = [
    5, 12, 8, 23, 45,
    67, 89, 34, 21, 10,
    3, 76, 54, 90, 11,
    29, 38, 47, 56, 100
];

// A. Qual elemento está na posição 0, 7, 11, 15, 18 e 20? r:89,3,11,47
// B. Qual elemento está na penúltima e última posição? r:56,100
// C. Quantos elementos existem no array? r:20
numeros.push(200);

// Imprimindo todos os elementos
for (let i = 0; i < numeros.length; i++) {
    console.log("Posição " + i + ": " + numeros[i]);
}