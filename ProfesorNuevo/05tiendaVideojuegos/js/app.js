// Elementos del HTML disponibles:
//   #formImportar       -> formulario (evento submit)
//   #ficheroJson        -> <input type="file">
//   input[name="modo"]  -> radios: "reemplazar" | "anadir"
//   #btnVaciar          -> botón para vaciar la lista
//   #previewJson        -> <pre> para mostrar el JSON leído
//   #mensajes           -> contenedor para alerts de Bootstrap
//   #buscador           -> input de búsqueda
//   #tablaUsuarios      -> <tbody> de la tabla
//   #filaVacia          -> fila que se muestra cuando no hay usuarios
//   #contadorUsuarios   -> badge con el número de usuarios

const inputFichero = document.querySelector('#ficheroJson');
const formImportar = document.querySelector('#formImportar');

inputFichero.addEventListener('change', async (event) => {
    const fichero = inputFichero.files[0];
    const ficheroContent = await fichero.text();
    //esto se ejecutara cuando termine de leer el texto
    document.querySelector('#previewJson').textContent = ficheroContent;
})