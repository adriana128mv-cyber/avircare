const db = require('../config/database');

const obtenerReservas = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM reservas', (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

const crearReserva = (reserva) => {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO reservas
            (
                usuario_id,
                servicio_id,
                fecha,
                hora,
                estado
            )
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                reserva.usuario_id,
                reserva.servicio_id,
                reserva.fecha,
                reserva.hora,
                reserva.estado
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
    obtenerReservas,
    crearReserva
};