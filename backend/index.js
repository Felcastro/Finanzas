const express = require('express')
const cors = require('cors')
const router = require('./routes/router')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api', router)

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})

module.exports = app
