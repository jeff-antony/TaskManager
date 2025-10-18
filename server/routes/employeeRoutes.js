import express from 'express';
import { getMyTasks, updateTaskStatus } from '../controllers/employeeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes - only accessible by authenticated employees
router.get('/employeeTasks', protect, getMyTasks);
router.put('/employeeTtasks/:taskId/status', protect, updateTaskStatus);

export default router; 