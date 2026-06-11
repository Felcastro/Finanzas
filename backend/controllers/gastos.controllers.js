const model = require('../models/gastos.models');

class gastosController {

    static async getGastos(req, res) {
        const gastos = await model.getGastos();
        res.json(gastos)

    }
    
}

//  (async ()=>{
//     const prueba = await gastosController.getGastos()
// }

// )()

    module.exports = gastosController