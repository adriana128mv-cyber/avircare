const db = require('../config/database');

const obtenerServicios = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM servicios', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearServicio = (servicio) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO servicios
            (nombre, precio, duracion, negocio_id)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                servicio.nombre,
                servicio.precio,
                servicio.duracion,
                servicio.negocio_id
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
    obtenerServicios,
    crearServicio
};