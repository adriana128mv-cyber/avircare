const negocioModel = require('../models/negocioModel');

const listarNegocios = async (req, res) => {

    try {

        const negocios =
            await negocioModel.obtenerNegocios();

        res.json({
            ok: true,
            data: negocios
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

const crearNegocio = async (req, res) => {

    try {

        const resultado =
            await negocioModel.crearNegocio(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Negocio creado',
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
    listarNegocios,
    crearNegocio
};