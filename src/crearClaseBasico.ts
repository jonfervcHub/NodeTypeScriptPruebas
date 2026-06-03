class clasebasica {
  constructor(
    public nombre: string,
    public edad: number,
  ) {
    this.nombre = nombre;
    this.edad = edad;
  }
  public mostrarDatos(): void {
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}`);
  }
}

const persona1 = new clasebasica("Jonathan", 30);
persona1.mostrarDatos();
