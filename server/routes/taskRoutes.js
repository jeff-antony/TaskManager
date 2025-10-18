import express from 'express';
import { getSprintTasks, createTask, updateTask, deleteTask, getTaskStatistics, getTaskPriorityStatistics } from '../controllers/taskController.js';

const router = express.Router();

// Middleware to parse form data
router.use(express.json({ limit: '50mb' }));
router.use(express.urlencoded({ limit: '50mb', extended: true }));

router.get('/sprint/:sprintId', getSprintTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.get('/statistics', getTaskStatistics);
router.get('/priority-statistics', getTaskPriorityStatistics);

export default router; 