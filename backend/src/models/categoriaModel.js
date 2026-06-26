const db = require('../config/database');

const obtenerCategorias = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM categorias', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearCategoria = (categoria) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO categorias
            (nombre)
            VALUES (?)
        `;

        db.query(
            sql,
            [categoria.nombre],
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
    obtenerCategorias,
    crearCategoria
};