var product_id = 0;
var array_productos = [];

class Product {
    constructor(nombre, precio, ruta_imagen="static/img/products/no_image.jpg") {
        this.id = ++product_id;
        this.nombre = nombre;
        this.precio = precio.toLocalString('es-ES', {style: 'currency', currency});
        this.ruta_imagen = ruta_imagen;
    }
}

function crear_tarjeta(producto) {
    // crear columna tarjeta
    const card_col = document.createElement('div');
    card_col.classList.add = "col-12 col-md-6 col-lg-4";

    //crear tarjeta
    const card = document.createElement('div');
    card.classList.add = "card";

    //crear imagen
    const imagen = document.createElement('img');
    imagen.classList.add = "card-img-top";
    imagen.src = producto.ruta_imagen;

    //crear body card
    const card_body = document.createElement('div')
    card_body.classList.add = "card-body";

    //crear h5
    const name_card = document.createElement('h5');
    name_card.classList.add("card-title");
    name_card.textContent = producto.nombre;

    //crear precio
    const precio = document.createElement('p');
    precio.textContent = producto.precio;

    //crear boton
    const boton = document.createElement('a');
    boton.classList.add("btn", "btn-primary");
    boton.textContent = "Comprar";
    boton.hred = "#";


    //MUCHO CUIDADO CON EL ORDEN
    //le añadimos el cuerpo del card_body
    card_body.append(name_card, precio, boton);

    //la imagen y el card_body a su padre (card)
    card.append(imagen, card_body);

    //el card a card_col (padre)
    card_col.append(card)

    return (card_col);

}

const product1 = new Product("Camiseta", 50)
const product2 = new Product("Pantalón baggie", 55)
const product3 = new Product("Zapatillas para correr mucho", 150)

array_productos = [product1, product2, product3]

// Tres formas de meter elementos en un array
// array_productos[0] = product1
// array_productos = [product1, product2, product3]
// array_productos.push(product1)
//
// CON SET
// array_productos = Set();
// array_productos.add(product1);


for (product of array_productos) {
    const new_card = crear_tarjeta(product);
    row_products.append(new_card);
}

const form = document.querySelector('#formulario_productos'); //línea 30 del indexForm.html
form.addEventListener('submit', (event) => {
    event.preventDefault(); //evita refrescar la web
    const nombre = form.querySelector('#input_nombre').value.trim();
    const precio = Number(form.querySelector('#input_precio').value.trim());
    const imagen = form.querySelector('#input_imagen').value.trim();
    if (imagen === ""){
        const product = new Product(nombre, precio, imagen);
    }

    const product = new Product(nombre, precio, imagen)
    array_productos.push(product);

    const new_tarjeta = crear_tarjeta(product);
    const row_products = document.querySelector("#row_productos")
    row_products.append(new_tarjeta);
    form.reset();
})

