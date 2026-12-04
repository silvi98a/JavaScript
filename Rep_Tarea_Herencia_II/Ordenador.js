export class Ordenador {
    constructor(marca, modelo, ram = 4, disco = 512, pulgadas = 17) {
    if (typeof marca !== "string" || modelo !== "string") {
      throw new Error("La marca y el modelo son obligatorios");
    }

    this.marca = marca;
    this.modelo = modelo;
    this.ram = ram;
    this.disco = disco;
    this.pulgadas = pulgadas;
  }

  toString() {
    return `${this.marca} ${this.modelo} — RAM: ${this.ram} GB, Disco: ${this.disco} GB, Pantalla: ${this.pulgadas}"`;
  }

  precio() {
    return 200 + this.ram * 10 + this.disco * 0.1 + this.pulgadas * 5;
  }
}


export class Portatil extends Ordenador{
    constructor(marca, modelo, ram = 4, disco = 256, pulgadas = 12, autonomia = 4) {
        super(marca, modelo, ram, disco, pulgadas);
        this.autonomia = autonomia;
    }

    precio() {
        return super.precio() + 100 + this.autonomia * 15
    }

}