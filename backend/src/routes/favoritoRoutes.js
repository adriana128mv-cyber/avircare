const express = require('express');
const router = express.Router();

const {
    listarFavoritos,
    crearFavorito
} = require('../controllers/favoritoController');

router.get('/', listarFavoritos);
router.post('/', crearFavorito);

module.exports = router;