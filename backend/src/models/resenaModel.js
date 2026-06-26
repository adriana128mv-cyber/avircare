const db = require('../config/database');

const obtenerResenas = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM resenas', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearResena = (resena) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO resenas
            (usuario_id, negocio_id, calificacion, comentario)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                resena.usuario_id,
                resena.negocio_id,
                resena.calificacion,
                resena.comentario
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
    obtenerResenas,
    crearResena
};