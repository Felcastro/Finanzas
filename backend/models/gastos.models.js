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
<<<<<<< HEAD

        return { id: result.insertId, tipo, descripcion, monto, categoria, fecha }
    }

    static async deleteGasto(id) {
        const [result] = await db.query('DELETE FROM transacciones WHERE id = ?', [id])
        return result.affectedRows > 0
    }

    static async getResumen() {
        const [[totales]] = await db.query(`
            SELECT
                COALESCE(SUM(CASE WHEN tipo = 'ingreso' THEN monto ELSE 0 END), 0) AS totalIngresos,
                COALESCE(SUM(CASE WHEN tipo = 'gasto' THEN monto ELSE 0 END), 0) AS totalGastos,
                COUNT(*) AS totalRegistros
            FROM transacciones
        `)

        const [[gastosMes]] = await db.query(`
            SELECT COALESCE(SUM(monto), 0) AS gastosMes
            FROM transacciones
            WHERE tipo = 'gasto'
              AND MONTH(fecha) = MONTH(CURDATE())
              AND YEAR(fecha) = YEAR(CURDATE())
        `)

        return {
            totalIngresos: Number(totales.totalIngresos),
            totalGastos: Number(totales.totalGastos),
            balance: Number(totales.totalIngresos) - Number(totales.totalGastos),
            gastosMes: Number(gastosMes.gastosMes),
            totalRegistros: totales.totalRegistros
        }
    }

}
=======
>>>>>>> 1030995eb8bb5606b4cc0acdab24a977fd58f330

        return { id: result.insertId, tipo, descripcion, monto, categoria, fecha }
    }

    static async deleteGasto(id) {
        const [result] = await db.query('DELETE FROM transacciones WHERE id = ?', [id])
        return result.affectedRows > 0
    }

    static async getResumen() {
        const [[totales]] = await db.query(`
            SELECT
                COALESCE(SUM(CASE WHEN tipo = 'ingreso' THEN monto ELSE 0 END), 0) AS totalIngresos,
                COALESCE(SUM(CASE WHEN tipo = 'gasto' THEN monto ELSE 0 END), 0) AS totalGastos,
                COUNT(*) AS totalRegistros
            FROM transacciones
        `)

        const [[gastosMes]] = await db.query(`
            SELECT COALESCE(SUM(monto), 0) AS gastosMes
            FROM transacciones
            WHERE tipo = 'gasto'
              AND MONTH(fecha) = MONTH(CURDATE())
              AND YEAR(fecha) = YEAR(CURDATE())
        `)

        return {
            totalIngresos: Number(totales.totalIngresos),
            totalGastos: Number(totales.totalGastos),
            balance: Number(totales.totalIngresos) - Number(totales.totalGastos),
            gastosMes: Number(gastosMes.gastosMes),
            totalRegistros: totales.totalRegistros
        }
    }

}

module.exports = gastosModel