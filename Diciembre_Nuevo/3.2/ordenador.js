class Ordenador {
    constructor(marca, modelo, ram = 4, disco = 512, pulgadas = 17) {
        if (!marca || !modelo) {
            throw new Error("Faltan marca y modelos");
        }
        this.marca = marca;
        this.modelo = modelo;
        this.ram = ram;
        this.disco = disco;
        this.pulgadas = pulgadas;
    }

    toString() { //método toString()
        return `${this.marca} ${this.modelo} - RAM: ${this.ram} GB, Dico: ${this.disco} GB, Pantalla: ${this.pulgadas}`
    }
}

class Portatil extends Ordenador() {
    constructor(marca, modelo, ram = 4, disco = 512, pulgadas = 17, autonomia = 4) {
        super(marca, modelo, ram, disco, pulgadas)
        this.autonomia = autonomia;
    }
        
    toString() {
        return `${super.toString()}, autonomía: ${this.autonomia} h`
    }
}