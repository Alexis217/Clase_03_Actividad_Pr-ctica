// ✅ 3. Agregar método a String.prototype
// Modificá el prototype de String para agregar un nuevo método:

// concatenarPalabra(palabra)
// Este método debe:

// Agregar la palabra recibida al final del string actual,
// Separarla con un espacio,
// Retornar el nuevo string (sin modificar el original).
// ⚠️ No usar .concat(). Usar template strings.

String.prototype.concatenarPalabra = function (palabra) {
  return `${this}` + " " + palabra;
};

let saludo = "Hola";
let nuevoSaludo = saludo.concatenarPalabra("Mundo");
console.log(nuevoSaludo);
