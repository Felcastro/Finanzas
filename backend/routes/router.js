const express = require('express')
const router = express.Router()
const gastosController = require('../controllers/gastos.controllers')

router.get('/gastos', gastosController.getGastos)
router.post('/gastos', gastosController.createGasto)
router.delete('/gastos/:id', gastosController.deleteGasto)
router.get('/resumen', gastosController.getResumen)

module.exports = router
