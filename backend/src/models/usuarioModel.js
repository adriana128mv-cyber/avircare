const db = require('../config/database');

const obtenerUsuarios = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM usuarios', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearUsuario = (usuario) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO usuarios
            (nombre, apellido, correo, password, telefono, rol)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                usuario.nombre,
                usuario.apellido,
                usuario.correo,
                usuario.password,
                usuario.telefono,
                usuario.rol
            ],
            (error, result) => {

                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }

            }
        );

    });
};

module.exports = {
    obtenerUsuarios,
    crearUsuario
};