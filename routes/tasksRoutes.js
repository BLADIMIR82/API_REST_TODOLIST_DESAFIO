/**
 * @fileoverview Rutas para la API de gestión de tareas
 * @module routes/tasksRoutes
 */

const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasksController');

/**
 * @route POST /tasks
 * @desc Crear una nueva tarea
 * @access Public
 */
router.post('/', tasksController.createTask);

/**
 * @route GET /tasks
 * @desc Obtener todas las tareas
 * @access Public
 */
router.get('/', tasksController.getAllTasks);

/**
 * @route GET /tasks/:id
 * @desc Obtener una tarea por su ID
 * @access Public
 * @param {string} id - ID de la tarea
 */
router.get('/:id', tasksController.getTaskById);

/**
 * @route PUT /tasks/:id
 * @desc Actualizar una tarea por su ID
 * @access Public
 * @param {string} id - ID de la tarea
 */
router.put('/:id', tasksController.updateTask);

/**
 * @route DELETE /tasks/:id
 * @desc Eliminar una tarea por su ID
 * @access Public
 * @param {string} id - ID de la tarea
 */
router.delete('/:id', tasksController.deleteTask);

module.exports = router;

