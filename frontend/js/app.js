let registro = document.getElementById('registro');
 fetch('http://localhost:3000/api/registro').then(datos => datos.json()).then(data => {
    for (i=0; i<=5; i++) {
        registro.innerHTML += `<div class="fila">
                               <div> ${data[i].nombre}</div>
                               <div> ${data[i].descripcion}</div>
                               <div> ${data[i].monto}</div>
                            </div>`
    }
})
