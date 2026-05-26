const db = require('../config/db')

class gastosModel {

    static async getGastos() {

        const [rows] = await db.query('select * from transacciones')
        console.log(rows)

 }}

module.exports = gastosModel
