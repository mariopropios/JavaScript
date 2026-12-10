var id_producto = 0;
var array_juguetes = [];

class Juguete{
    constructor(id,nombre,precio,ruta){
        this.id = ++id_producto;
        this.nombre = nombre;
        this.precio = precio;
        this.ruta = ruta;
    }

    pintar(){
    return `
        <article class="tarjeta">
            <img src="${this.ruta}" alt="${this.nombre}">
            <h3>${this.nombre}</h3>
            <p>${this.precio.toFixed(2)} €</p>
            </article>
        `;
    }
}

// MÉTODO AÑADIR PRODUCTO
function anadir_producto(){
    var nombre = document.getElementById('nombre_producto').Value;
    var precio = document.getElementById('precio_producto').Value;
    var ruta = document.getElementById('ruta_producto').Value;

    var nuevoJuguete = new Juguete(nombre, precio, ruta);

    array_juguetes.push(nuevoJuguete);
}

// METODO AÑADIR PRODUCTO CUANCO CLICK
document.addEventListener('click', function(event){
    event.preventDefault(); // para que no se recargue la página
    if(event.target.id === 'btn'){
        anadir_producto();
    }
});

