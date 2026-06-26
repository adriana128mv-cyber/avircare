const express = require('express');
const router = express.Router();

const {
    listarUsuarios,
    crearUsuario
} = require('../controllers/usuarioController');

// Rutas para usuarios
router.get('/', listarUsuarios);
router.post('/', crearUsuario);

module.exports = router;