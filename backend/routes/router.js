const express = require('express')
const router = express.Router()
const gastosController = require('../controllers/gastos.controllers')

router.get('/gastos', gastosController.getGastos)

module.exports = router