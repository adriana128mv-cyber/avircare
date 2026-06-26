const categoriaModel = require('../models/categoriaModel');

const listarCategorias = async (req, res) => {

    try {

        const categorias =
            await categoriaModel.obtenerCategorias();

        res.json({
            ok: true,
            data: categorias
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

const crearCategoria = async (req, res) => {

    try {

        const resultado =
            await categoriaModel.crearCategoria(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Categoría creada',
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
    listarCategorias,
    crearCategoria
};