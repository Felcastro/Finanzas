<<<<<<< HEAD
const API_URL = 'http://localhost:3000/api'

const form = document.getElementById('gastoForm')
const tablaGastos = document.getElementById('tablaGastos')

const formatoMoneda = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
})

const etiquetasCategoria = {
    comida: '🍔 Comida',
    transporte: '🚗 Transporte',
    servicios: '💡 Servicios',
    ocio: '🎮 Ocio',
    salario: '💼 Salario',
    otros: '📦 Otros'
}

async function cargarTransacciones() {
    try {
        const respuesta = await fetch(`${API_URL}/gastos`)
        const transacciones = await respuesta.json()
        renderizarTabla(transacciones)
    } catch (error) {
        console.error('Error al cargar las transacciones:', error)
        tablaGastos.innerHTML = '<tr><td colspan="6">No se pudo conectar con el servidor</td></tr>'
    }
}

function renderizarTabla(transacciones) {
    if (!transacciones.length) {
        tablaGastos.innerHTML = '<tr><td colspan="6">Todavía no hay registros</td></tr>'
        return
    }

    tablaGastos.innerHTML = transacciones.map(transaccion => `
        <tr>
            <td>${String(transaccion.fecha).split('T')[0]}</td>
            <td>${transaccion.descripcion}</td>
            <td><span class="badge badge-${transaccion.categoria}">${etiquetasCategoria[transaccion.categoria] || transaccion.categoria}</span></td>
            <td><span class="badge ${transaccion.tipo === 'ingreso' ? 'badge-ingreso' : 'badge-gasto'}">${transaccion.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'}</span></td>
            <td>${formatoMoneda.format(transaccion.monto)}</td>
            <td><button type="button" class="btn-eliminar" data-id="${transaccion.id}">🗑️</button></td>
        </tr>
    `).join('')
}

async function cargarResumen() {
    try {
        const respuesta = await fetch(`${API_URL}/resumen`)
        const resumen = await respuesta.json()

        document.getElementById('totalIngresos').textContent = formatoMoneda.format(resumen.totalIngresos)
        document.getElementById('totalGastos').textContent = formatoMoneda.format(resumen.totalGastos)
        document.getElementById('balance').textContent = formatoMoneda.format(resumen.balance)
        document.getElementById('gastosMes').textContent = formatoMoneda.format(resumen.gastosMes)
    } catch (error) {
        console.error('Error al cargar el resumen:', error)
    }
}

async function agregarTransaccion(evento) {
    evento.preventDefault()

    const nuevaTransaccion = {
        tipo: document.getElementById('tipo').value,
        fecha: document.getElementById('fecha').value,
        monto: document.getElementById('monto').value,
        descripcion: document.getElementById('descripcion').value,
        categoria: document.getElementById('categoria').value
    }

    try {
        const respuesta = await fetch(`${API_URL}/gastos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevaTransaccion)
        })

        if (!respuesta.ok) {
            throw new Error('No se pudo guardar la transaccion')
        }

        form.reset()
        await cargarTransacciones()
        await cargarResumen()
    } catch (error) {
        console.error(error)
        alert('Ocurrió un error al guardar el movimiento')
    }
}

async function eliminarTransaccion(id) {
    try {
        const respuesta = await fetch(`${API_URL}/gastos/${id}`, { method: 'DELETE' })

        if (!respuesta.ok) {
            throw new Error('No se pudo eliminar la transaccion')
        }

        await cargarTransacciones()
        await cargarResumen()
    } catch (error) {
        console.error(error)
        alert('Ocurrió un error al eliminar el movimiento')
    }
}

form.addEventListener('submit', agregarTransaccion)

tablaGastos.addEventListener('click', evento => {
    const boton = evento.target.closest('.btn-eliminar')
    if (boton) {
        eliminarTransaccion(boton.dataset.id)
=======
let registro = document.getElementById('registro');
fetch('http://localhost:3000/api/registro').then(datos => datos.json()).then(data => {

    for (i = 0; i <= 5; i++) {
        registro.data[i] += `<div class="fila">
                               <div> ${data[i].nombre}</div>
                               <div> ${data[i].descripcion}</div>
                               <div> ${data[i].monto}</div>
                            </div>`


        registro.innerHTML += `<div class="fila">
            <div> ${ registro.data[i].nombre }</div>
                <div> ${registro.data[i].descripcion}</div>
                         </div>`

>>>>>>> 1030995eb8bb5606b4cc0acdab24a977fd58f330
    }
})

cargarTransacciones()
cargarResumen()
