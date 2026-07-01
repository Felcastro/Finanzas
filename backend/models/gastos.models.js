const db = require('../config/db')

class gastosModel {

    static async getGastos() {
        const [rows] = await db.query('SELECT * FROM transacciones ORDER BY fecha DESC, id DESC')
        return rows
    }

    static async createGasto({ tipo, descripcion, monto, categoria, fecha }) {
        const [result] = await db.query(
            'INSERT INTO transacciones (tipo, descripcion, monto, categoria, fecha) VALUES (?, ?, ?, ?, ?)',
            [tipo, descripcion, monto, categoria, fecha]
        )

        return { id: result.insertId, tipo, descripcion, monto, categoria, fecha }
    }

    static async deleteGasto(id) {
        const [result] = await db.query('DELETE FROM transacciones WHERE id = ?', [id])
        return result.affectedRows > 0
    }

}

module.exports = gastosModel
