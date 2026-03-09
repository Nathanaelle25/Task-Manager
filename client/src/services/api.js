import axios from 'axios';

// Create an instance of axios with the base URL of your backend
const API = axios.create({ 
    baseURL: 'http://localhost:5000/api/tasks' 
});

/**
 * FETCH all tasks from the database
 */
export const getTasks = () => API.get('/');

/**
 * CREATE a new task
 * @param {Object} newTask - Expects { title: "string" }
 */
export const createTask = (newTask) => API.post('/', newTask);

/**
 * TOGGLE task completion (Update)
 * @param {String} id - The MongoDB _id of the task
 */
export const updateTask = (id) => API.put(`/${id}`);

/**
 * DELETE a task
 * @param {String} id - The MongoDB _id of the task
 */
export const deleteTask = (id) => API.delete(`/${id}`);