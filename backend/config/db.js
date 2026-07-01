const mysql = require('mysql2')

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gastos',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

const promisePool = pool.promise()

// Se valida la conexion apenas arranca el backend, asi es mas facil detectar
// errores de configuracion (usuario, password o base de datos no creada)
promisePool.getConnection()
    .then(connection => {
        console.log('Conexion a la base de datos "gastos" exitosa')
        connection.release()
    })
    .catch(error => {
        console.error('No se pudo conectar a la base de datos:', error.message)
    })

module.exports = promisePool
