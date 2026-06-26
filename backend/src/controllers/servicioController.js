const servicioModel = require('../models/servicioModel');

const listarServicios = async (req, res) => {

    try {

        const servicios =
            await servicioModel.obtenerServicios();

        res.json({
            ok: true,
            data: servicios
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

const crearServicio = async (req, res) => {

    try {

        const resultado =
            await servicioModel.crearServicio(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Servicio creado',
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
    listarServicios,
    crearServicio
};