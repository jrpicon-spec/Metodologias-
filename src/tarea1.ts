class CuentaBancaria {
    private saldo: number;

    constructor() {
        this.saldo = 0;
    }

    depositar(cantidad: number): void {
        if (cantidad > 0) {
            this.saldo += cantidad;
            console.log(`Se han depositado ${cantidad}. Saldo actual: ${this.saldo}`);
        } else {
            console.log("La cantidad debe ser mayor que cero.");
        }
    }

    mostrarSaldo(): void {
        console.log(`El saldo actual es: ${this.saldo}`);
    }
}

const cuenta = new CuentaBancaria();
cuenta.depositar(100);
cuenta.mostrarSaldo();
