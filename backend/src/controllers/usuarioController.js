const usuarioModel = require('../models/usuarioModel');

const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await usuarioModel.obtenerUsuarios();

        res.json({
            ok: true,
            data: usuarios
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: error.message
        });
    }
};

const crearUsuario = async (req, res) => {
    try {
        const resultado = await usuarioModel.crearUsuario(req.body);

        res.status(201).json({
            ok: true,
            mensaje: 'Usuario creado',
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
    listarUsuarios,
    crearUsuario
};