const express = require('express');
const router = express.Router();

const {
    listarReservas,
    crearReserva
} = require('../controllers/reservaController');

router.get('/', listarReservas);
router.post('/', crearReserva);

module.exports = router;