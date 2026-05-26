const model = require('../models/gastos.models');

class gastosController {

    static async getGastos(req, res) {
        const gastos = await model.getGastos();
    }}

    module.exports = gastosController