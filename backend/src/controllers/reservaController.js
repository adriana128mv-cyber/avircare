const reservaModel = require('../models/reservaModel');

const listarReservas = async (req, res) => {

    try {

        const reservas =
            await reservaModel.obtenerReservas();

        res.json({
            ok: true,
            data: reservas
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

const crearReserva = async (req, res) => {

    try {

        const resultado =
            await reservaModel.crearReserva(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Reserva creada',
            id: resultado.insertId
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

module.exports = {
    listarReservas,
    crearReserva
};