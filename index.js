// Importamos express
const express = require('express');

// Creamos la aplicación
const app = express();

// Puerto del servidor
const PORT = 3000;

// Permite recibir datos en formato JSON
app.use(express.json());

// Arreglo para guardar usuarios temporalmente
let usuarios = [];

/*
========================================
RUTA DE REGISTRO
========================================
*/

// Endpoint para registrar usuarios
app.post('/registro', (req, res) => {

    // Obtenemos usuario y contraseña
    const { usuario, password } = req.body;

    // Validamos que no estén vacíos
    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: 'Debe enviar usuario y contraseña'
        });
    }

    // Guardamos el usuario
    usuarios.push({
        usuario,
        password
    });

    // Respuesta exitosa
    res.json({
        mensaje: 'Usuario registrado correctamente'
    });
});

/*
========================================
RUTA DE LOGIN
========================================
*/

// Endpoint para iniciar sesión
app.post('/login', (req, res) => {

    // Obtenemos datos enviados
    const { usuario, password } = req.body;

    // Buscamos el usuario
    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    // Validamos autenticación
    if (usuarioEncontrado) {

        // Login correcto
        res.json({
            mensaje: 'Autenticación satisfactoria'
        });

    } else {

        // Login incorrecto
        res.status(401).json({
            mensaje: 'Error en la autenticación'
        });
    }
});

/*
========================================
INICIAR SERVIDOR
========================================
*/

// Encendemos el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});