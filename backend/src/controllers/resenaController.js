const resenaModel = require('../models/resenaModel');

const listarResenas = async (req, res) => {

    try {

        const resenas =
            await resenaModel.obtenerResenas();

        res.json({
            ok: true,
            data: resenas
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

const crearResena = async (req, res) => {

    try {

        const resultado =
            await resenaModel.crearResena(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Reseña creada',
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
    listarResenas,
    crearResena
};