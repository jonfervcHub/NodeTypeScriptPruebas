"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class clasebasica {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
        this.nombre = nombre;
        this.edad = edad;
    }
    mostrarDatos() {
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}`);
    }
}
const persona1 = new clasebasica("Jonathan", 30);
persona1.mostrarDatos();
