
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Configuración de Express
app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API del Sistema de Rescate y Adopción Animal funcionando correctamente'
    });
});

// Rutas de rescates
app.use('/rescates', require('./routes/rescateRoutes'));

// Conexión a MongoDB e inicio del servidor
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Conexión a MongoDB exitosa');

        app.listen(PORT, () => {
            console.log(`Servidor activo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message);
    });
