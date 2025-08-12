// ✅ 4. Sobreescribir toUpperCase
// Modificá temporalmente el método toUpperCase de String.prototype para que al utilizarlo:

// Retorne siempre el string: "ESTO ESTÁ PROHIBIDO".

String.prototype.toUpperCase = function () {
  return "ESTO ESTÁ PROHIBIDO";
};

console.log("Hola".toUpperCase());
