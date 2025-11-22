/**
 * @fileoverview Controladores para las operaciones CRUD de tareas
 * @module controllers/tasksController
 */

const taskModel = require('../models/taskModel');

/**
 * Controlador para crear una nueva tarea
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} req.body - Cuerpo de la solicitud
 * @param {string} req.body.title - Título de la tarea (requerido)
 * @param {string} [req.body.description] - Descripción de la tarea
 * @param {boolean} [req.body.completed] - Estado de completado
 * @param {Object} res - Objeto de respuesta de Express
 * @returns {void}
 */
const createTask = (req, res) => {
  const { title, description, completed } = req.body;

  // Validación del campo requerido
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: 'El campo "title" es requerido y debe ser un string no vacío'
    });
  }

  try {
    const newTask = taskModel.createTask({
      title: title.trim(),
      description: description || '',
      completed: completed
    });

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({
      error: 'Error al crear la tarea',
      message: error.message
    });
  }
};

/**
 * Controlador para obtener todas las tareas
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} res - Objeto de respuesta de Express
 * @returns {void}
 */
const getAllTasks = (req, res) => {
  try {
    const tasks = taskModel.getAllTasks();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener las tareas',
      message: error.message
    });
  }
};

/**
 * Controlador para obtener una tarea por su ID
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} req.params - Parámetros de la ruta
 * @param {string} req.params.id - ID de la tarea
 * @param {Object} res - Objeto de respuesta de Express
 * @returns {void}
 */
const getTaskById = (req, res) => {
  const id = parseInt(req.params.id);

  // Validación del ID
  if (isNaN(id)) {
    return res.status(400).json({
      error: 'El ID debe ser un número válido'
    });
  }

  try {
    const task = taskModel.getTaskById(id);

    if (!task) {
      return res.status(404).json({
        error: 'Tarea no encontrada'
      });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener la tarea',
      message: error.message
    });
  }
};

/**
 * Controlador para actualizar una tarea por su ID
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} req.params - Parámetros de la ruta
 * @param {string} req.params.id - ID de la tarea
 * @param {Object} req.body - Cuerpo de la solicitud con los campos a actualizar
 * @param {string} [req.body.title] - Nuevo título
 * @param {string} [req.body.description] - Nueva descripción
 * @param {boolean} [req.body.completed] - Nuevo estado de completado
 * @param {Object} res - Objeto de respuesta de Express
 * @returns {void}
 */
const updateTask = (req, res) => {
  const id = parseInt(req.params.id);

  // Validación del ID
  if (isNaN(id)) {
    return res.status(400).json({
      error: 'El ID debe ser un número válido'
    });
  }

  // Validación de que al menos un campo sea proporcionado
  const { title, description, completed } = req.body;
  if (title === undefined && description === undefined && completed === undefined) {
    return res.status(400).json({
      error: 'Debe proporcionar al menos un campo para actualizar (title, description, completed)'
    });
  }

  // Validación del título si se proporciona
  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({
      error: 'El campo "title" debe ser un string no vacío'
    });
  }

  try {
    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description;
    if (completed !== undefined) updateData.completed = completed;

    const updatedTask = taskModel.updateTask(id, updateData);

    if (!updatedTask) {
      return res.status(404).json({
        error: 'Tarea no encontrada'
      });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({
      error: 'Error al actualizar la tarea',
      message: error.message
    });
  }
};

/**
 * Controlador para eliminar una tarea por su ID
 * @param {Object} req - Objeto de solicitud de Express
 * @param {Object} req.params - Parámetros de la ruta
 * @param {string} req.params.id - ID de la tarea
 * @param {Object} res - Objeto de respuesta de Express
 * @returns {void}
 */
const deleteTask = (req, res) => {
  const id = parseInt(req.params.id);

  // Validación del ID
  if (isNaN(id)) {
    return res.status(400).json({
      error: 'El ID debe ser un número válido'
    });
  }

  try {
    const deletedTask = taskModel.deleteTask(id);

    if (!deletedTask) {
      return res.status(404).json({
        error: 'Tarea no encontrada'
      });
    }

    res.status(200).json({
      message: 'Tarea eliminada exitosamente',
      task: deletedTask
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al eliminar la tarea',
      message: error.message
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};

