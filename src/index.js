"use strict";
// Por Jaime Merino
Object.defineProperty(exports, "__esModule", { value: true });
// Clase Pago: responsabilidad única para calcular monto
class Pago {
    constructor(monto, metodo) {
        this.monto = monto;
        this.metodo = metodo;
    }
    procesarPago() {
        const total = this.metodo.calcular(this.monto);
        console.log(`Total del pago: $${total.toFixed(2)}`);
        console.log(`Método utilizado: ${this.metodo.nombreMetodo()}`);
    }
    getMonto() {
        return this.monto;
    }
    getMetodo() {
        return this.metodo;
    }
}
// Clase PagoRepository: responsabilidad única para guardar datos
class PagoRepository {
    guardar(pago) {
        console.log(`Pago de $${pago.getMonto().toFixed(2)} con método ${pago.getMetodo().nombreMetodo()} guardado correctamente.`);
    }
}
// OCP: clase abstracta para métodos de pago
class MetodoPago {
}
// Implementaciones concretas
class PagoEfectivo extends MetodoPago {
    calcular(monto) {
        return monto; // sin recargo ni descuento
    }
    nombreMetodo() {
        return "Efectivo";
    }
}
class PagoTarjeta extends MetodoPago {
    calcular(monto) {
        return monto + (monto * 0.05); // 5% recargo
    }
    nombreMetodo() {
        return "Tarjeta";
    }
}
class PagoTransferencia extends MetodoPago {
    calcular(monto) {
        return monto - (monto * 0.02); // 2% descuento
    }
    nombreMetodo() {
        return "Transferencia";
    }
}
// Ejemplo de uso
const pago1 = new Pago(100, new PagoEfectivo());
pago1.procesarPago();
new PagoRepository().guardar(pago1);
const pago2 = new Pago(200, new PagoTarjeta());
pago2.procesarPago();
new PagoRepository().guardar(pago2);
const pago3 = new Pago(300, new PagoTransferencia());
pago3.procesarPago();
new PagoRepository().guardar(pago3);
//# sourceMappingURL=index.js.map