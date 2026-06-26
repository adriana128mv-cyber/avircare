const db = require('../config/database');

const obtenerNegocios = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM negocios', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearNegocio = (negocio) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO negocios
            (
                nombre,
                descripcion,
                direccion,
                telefono,
                categoria_id,
                usuario_id
            )
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                negocio.nombre,
                negocio.descripcion,
                negocio.direccion,
                negocio.telefono,
                negocio.categoria_id,
                negocio.usuario_id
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
    obtenerNegocios,
    crearNegocio
};