const express = require('express');
const router = express.Router();

const {
    listarServicios,
    crearServicio
} = require('../controllers/servicioController');

router.get('/', listarServicios);
router.post('/', crearServicio);

module.exports = router;