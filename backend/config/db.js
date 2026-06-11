const mysql = require('mysql2')

const connection = mysql.createPool(
    {
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'gastos',
        port: 3306
    }   
)

const promisepool = connection.promise()

module.exports = promisepool