// ✅ 2. Clase: CuentaBancaria con get y set
// Reimplementá la clase CuentaBancaria anterior, pero usando la sintaxis class.

// Requisitos:

// El saldo debe ser una propiedad privada simulada.
// Usá un getter y setter para acceder y modificar el saldo.
// No se permite acceder directamente a saldo desde afuera
// Aplicar validaciones que el saldo no pueda ser negativo.

class CuentaBancaria {
  #saldo;
  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial;
  }

  get saldo() {
    return this.#saldo;
  }

  set saldo(nuevoSaldo) {
    if (nuevoSaldo < 0) {
      console.log("El saldo no debe ser negativo");
    } else {
      this.#saldo = nuevoSaldo;
    }
  }
}

let cuenta = new CuentaBancaria("Alexis", 1000);

console.log(cuenta.saldo);

cuenta.saldo = 500;
console.log(cuenta.saldo);

cuenta.saldo = -300;
console.log(cuenta.saldo);
