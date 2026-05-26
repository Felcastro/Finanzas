const mysql = require ('mysql2')

const connection = mysql.createpool (
    {
        host: 'localhost',
        user: 'root',
        password: 'password',
        database: 'gastos',
        port: 3306
    }   
)

const promisepool = pool.promise()

module.exports = promisepool