const palabras = [
"javascript",
"html",
"css",
"javascript",
"react",
"html",
"javascript",
"node",
"css",
"react",
"javascript",
"html",
"vue",
"css",
"javascript"
];
function contarPalabras(buscada) {
    let contador = 0;
    for (const palabra of palabras) {
        if (palabra === buscada) {
            contador++;
        }
    }
return contador;

}
console.log(contarPalabras("javascript"));
console.log(contarPalabras("html")); 
console.log(contarPalabras("python"));