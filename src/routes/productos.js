const express = require('express');
const router = express.Router();
const { obtenerProductos } = require('../controllers/productosController');

// Cuando Angular haga un GET a esta ruta, se ejecutará el controlador
router.get('/', obtenerProductos);

module.exports = router;