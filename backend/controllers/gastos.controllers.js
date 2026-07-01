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

}

module.exports = gastosController
