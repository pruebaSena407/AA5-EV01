// Importamos las librerías necesarias
const express = require('express');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

// Simulación de base de datos en memoria
const users = [];

/**
 * Endpoint para registrar un usuario
 * Recibe: username, password
 */
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validamos que los campos existan
        if (!username || !password) {
            return res.status(400).json({
                message: 'Usuario y contraseña son obligatorios'
            });
        }

        // Verificamos si el usuario ya existe
        const userExists = users.find(u => u.username === username);
        if (userExists) {
            return res.status(400).json({
                message: 'El usuario ya existe'
            });
        }

        // Encriptamos la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Guardamos el usuario
        users.push({
            username,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'Usuario registrado exitosamente'
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error en el servidor'
        });
    }
});

/**
 * Endpoint para iniciar sesión
 * Recibe: username, password
 */
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Buscamos el usuario
        const user = users.find(u => u.username === username);

        if (!user) {
            return res.status(401).json({
                message: 'Error en la autenticación'
            });
        }

        // Comparamos contraseñas
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({
                message: 'Error en la autenticación'
            });
        }

        // Autenticación exitosa
        return res.status(200).json({
            message: 'Autenticación satisfactoria'
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error en el servidor'
        });
    }
});

// Iniciamos el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});