const model = require('../models/gastos.models');

class gastosController {

    static async getGastos(req, res) {
        try {
            const gastos = await model.getGastos();
            res.json(gastos)
        } catch (error) {
            console.error('Error al obtener las transacciones:', error)
            res.status(500).json({ mensaje: 'Error al obtener las transacciones' })
        }
    }

    static async createGasto(req, res) {
        try {
            const { tipo, descripcion, monto, categoria, fecha } = req.body

            if (!descripcion || !monto || !categoria || !fecha) {
                return res.status(400).json({ mensaje: 'Faltan datos obligatorios' })
            }

            const nuevaTransaccion = await model.createGasto({
                tipo: tipo === 'ingreso' ? 'ingreso' : 'gasto',
                descripcion,
                monto,
                categoria,
                fecha
            })

            res.status(201).json(nuevaTransaccion)
        } catch (error) {
            console.error('Error al crear la transaccion:', error)
            res.status(500).json({ mensaje: 'Error al crear la transaccion' })
        }
    }

    static async deleteGasto(req, res) {
        try {
            const { id } = req.params
            const eliminado = await model.deleteGasto(id)

            if (!eliminado) {
                return res.status(404).json({ mensaje: 'Transaccion no encontrada' })
            }

            res.json({ mensaje: 'Transaccion eliminada correctamente' })
        } catch (error) {
            console.error('Error al eliminar la transaccion:', error)
            res.status(500).json({ mensaje: 'Error al eliminar la transaccion' })
        }
    }

<<<<<<< HEAD
    static async getResumen(req, res) {
        try {
            const resumen = await model.getResumen();
            res.json(resumen)
        } catch (error) {
            console.error('Error al obtener el resumen:', error)
            res.status(500).json({ mensaje: 'Error al obtener el resumen' })
        }
    }

}

module.exports = gastosController
=======
}

module.exports = gastosController
>>>>>>> 1030995eb8bb5606b4cc0acdab24a977fd58f330
