const express = require('express');
const cors = require('cors');

// Importar rutas

const usuarioRoutes = require('./routes/usuarioRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const negocioRoutes = require('./routes/negocioRoutes');
const servicioRoutes = require('./routes/servicioRoutes');
const reservaRoutes = require('./routes/reservaRoutes');
const resenaRoutes = require('./routes/resenaRoutes');
const favoritoRoutes = require('./routes/favoritoRoutes');

const app = express();

// Middlewares básicos

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/negocios', negocioRoutes);
app.use('/api/servicios', servicioRoutes);
app.use('/api/reservas', reservaRoutes);
app.use('/api/resenas', resenaRoutes);
app.use('/api/favoritos', favoritoRoutes);

// Ruta de prueba

app.get('/', (req, res) => {
    res.json({
        mensaje: 'AvirCare Backend funcionando 🚀'
    });
});

module.exports = app;