// ✅ 1. Función constructora: CuentaBancaria
// Creá una función constructora llamada CuentaBancaria que reciba:

// titular (string)
// saldoInicial (number)
// Agregá al prototype los siguientes métodos:

// depositar(monto) → Suma el monto al saldo.
// extraer(monto) → Resta el monto si hay suficiente saldo. Si no, mostrar "Fondos insuficientes".
// consultarSaldo() → Muestra el saldo actual con un mensaje como "Saldo actual: $1000".

function CuentaBancaria(titular, saldoInicial) {
  this.titular = titular;
  this.saldo = saldoInicial;

  CuentaBancaria.prototype.depositar = function (monto) {
    this.saldo = this.saldo + monto;
    console.log("El saldo actual es: $" + this.saldo);
  };

  CuentaBancaria.prototype.extraer = function (monto) {
    if (monto <= this.saldo) {
      this.saldo = this.saldo - monto;
      console.log("El saldo actual es: $" + this.saldo);
    } else {
      console.log("Fondos insuficientes");
    }
  };

  CuentaBancaria.prototype.consultarSaldo = function () {
    console.log("El saldo actual es $" + this.saldo);
  };
}

let miCuenta = new CuentaBancaria("Alexis", 1000);

miCuenta.consultarSaldo();
miCuenta.depositar(500);
miCuenta.extraer(500);
miCuenta.extraer(1500);
