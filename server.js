/**
 * @fileoverview Servidor principal de la API REST para gestión de tareas
 * @module server
 * @requires express
 */

const express = require('express');
const tasksRoutes = require('./routes/tasksRoutes');

/**
 * Instancia de la aplicación Express
 * @type {express.Application}
 */
const app = express();

/**
 * Puerto en el que se ejecutará el servidor
 * @type {number}
 */
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en las solicitudes
app.use(express.json());

// Middleware para parsear URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

/**
 * Ruta raíz - Información de la API
 * @route GET /
 * @returns {Object} Información sobre la API y sus endpoints
 */
app.get('/', (req, res) => {
  res.json({
    message: 'API REST de Tareas',
    version: '1.0.0',
    endpoints: {
      'POST /tasks': 'Crear una nueva tarea',
      'GET /tasks': 'Obtener todas las tareas',
      'GET /tasks/:id': 'Obtener una tarea por su ID',
      'PUT /tasks/:id': 'Actualizar una tarea por su ID',
      'DELETE /tasks/:id': 'Eliminar una tarea por su ID'
    },
    documentation: 'Consulta el README.md para más información'
  });
});

// Rutas de la API
app.use('/tasks', tasksRoutes);

/**
 * Middleware para manejar rutas no encontradas (404)
 */
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `La ruta ${req.method} ${req.path} no existe`
  });
});

/**
 * Middleware para manejo de errores
 * @param {Error} err - Objeto de error
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} res - Objeto de respuesta de Express
 * @param {Function} next - Función para pasar al siguiente middleware
 */
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: err.message
  });
});

/**
 * Inicia el servidor en el puerto especificado
 */
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📚 Documentación disponible en http://localhost:${PORT}/`);
});

module.exports = app;
