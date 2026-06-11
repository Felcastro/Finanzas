const db = require('../config/db')

class gastosModel {

    static async getGastos() {

        const [rows] = await db.query('select * from transacciones')
        return rows

 }}

module.exports = gastosModel
