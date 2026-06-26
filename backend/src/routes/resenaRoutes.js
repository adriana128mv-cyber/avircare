const express = require('express');
const router = express.Router();

const {
    listarResenas,
    crearResena
} = require('../controllers/resenaController');

router.get('/', listarResenas);
router.post('/', crearResena);

module.exports = router;