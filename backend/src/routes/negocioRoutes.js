const express = require('express');
const router = express.Router();

const {
    listarNegocios,
    crearNegocio
} = require('../controllers/negocioController');

router.get('/', listarNegocios);
router.post('/', crearNegocio);

module.exports = router;