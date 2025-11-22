/**
 * @fileoverview Modelo de datos para la gestión de tareas en memoria
 * @module models/taskModel
 */

/**
 * Almacenamiento en memoria de las tareas (simula una base de datos)
 * @type {Array<Object>}
 */
let tasks = [];

/**
 * Contador para generar IDs únicos
 * @type {number}
 */
let nextId = 1;

/**
 * Obtiene todas las tareas almacenadas
 * @returns {Array<Object>} Array con todas las tareas
 */
const getAllTasks = () => {
  return tasks;
};

/**
 * Busca una tarea por su ID
 * @param {number} id - ID de la tarea a buscar
 * @returns {Object|null} La tarea encontrada o null si no existe
 */
const getTaskById = (id) => {
  return tasks.find(task => task.id === id) || null;
};

/**
 * Busca el índice de una tarea por su ID
 * @param {number} id - ID de la tarea a buscar
 * @returns {number} El índice de la tarea o -1 si no existe
 */
const getTaskIndexById = (id) => {
  return tasks.findIndex(task => task.id === id);
};

/**
 * Crea una nueva tarea y la agrega al almacenamiento
 * @param {Object} taskData - Datos de la tarea a crear
 * @param {string} taskData.title - Título de la tarea (requerido)
 * @param {string} [taskData.description=''] - Descripción de la tarea
 * @param {boolean} [taskData.completed=false] - Estado de completado de la tarea
 * @returns {Object} La tarea creada con su ID asignado
 */
const createTask = (taskData) => {
  const newTask = {
    id: nextId++,
    title: taskData.title,
    description: taskData.description || '',
    completed: taskData.completed !== undefined ? Boolean(taskData.completed) : false
  };
  
  tasks.push(newTask);
  return newTask;
};

/**
 * Actualiza una tarea existente
 * @param {number} id - ID de la tarea a actualizar
 * @param {Object} updateData - Datos a actualizar
 * @param {string} [updateData.title] - Nuevo título
 * @param {string} [updateData.description] - Nueva descripción
 * @param {boolean} [updateData.completed] - Nuevo estado de completado
 * @returns {Object|null} La tarea actualizada o null si no existe
 */
const updateTask = (id, updateData) => {
  const taskIndex = getTaskIndexById(id);
  
  if (taskIndex === -1) {
    return null;
  }

  const existingTask = tasks[taskIndex];

  // Actualizar solo los campos proporcionados
  if (updateData.title !== undefined) {
    existingTask.title = updateData.title;
  }
  if (updateData.description !== undefined) {
    existingTask.description = updateData.description;
  }
  if (updateData.completed !== undefined) {
    existingTask.completed = Boolean(updateData.completed);
  }

  return existingTask;
};

/**
 * Elimina una tarea por su ID
 * @param {number} id - ID de la tarea a eliminar
 * @returns {Object|null} La tarea eliminada o null si no existe
 */
const deleteTask = (id) => {
  const taskIndex = getTaskIndexById(id);
  
  if (taskIndex === -1) {
    return null;
  }

  return tasks.splice(taskIndex, 1)[0];
};

module.exports = {
  getAllTasks,
  getTaskById,
  getTaskIndexById,
  createTask,
  updateTask,
  deleteTask
};

