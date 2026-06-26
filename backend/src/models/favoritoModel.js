const db = require('../config/database');

const obtenerFavoritos = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM favoritos', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearFavorito = (favorito) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO favoritos
            (
                usuario_id,
                negocio_id
            )
            VALUES (?, ?)
        `;

        db.query(
            sql,
            [
                favorito.usuario_id,
                favorito.negocio_id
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
    obtenerFavoritos,
    crearFavorito
};