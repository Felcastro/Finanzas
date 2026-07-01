const express = require('express')
const router = express.Router()
const gastosController = require('../controllers/gastos.controllers')

router.get('/gastos', gastosController.getGastos)
router.post('/gastos', gastosController.createGasto)
router.delete('/gastos/:id', gastosController.deleteGasto)
<<<<<<< HEAD
router.get('/resumen', gastosController.getResumen)
=======
>>>>>>> 1030995eb8bb5606b4cc0acdab24a977fd58f330

module.exports = router
