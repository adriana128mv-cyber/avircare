const favoritoModel = require('../models/favoritoModel');

const listarFavoritos = async (req, res) => {

    try {

        const favoritos =
            await favoritoModel.obtenerFavoritos();

        res.json({
            ok: true,
            data: favoritos
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

const crearFavorito = async (req, res) => {

    try {

        const resultado =
            await favoritoModel.crearFavorito(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Favorito agregado',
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
    listarFavoritos,
    crearFavorito
};