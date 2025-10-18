import express from 'express';
import { getMyTasks, updateTaskStatus } from '../../controllers/employee/getEmployeeTaskController.js';
import { protect } from '../../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes - only accessible by authenticated employees
router.get('/employeeTasks', protect, getMyTasks);
router.put('/employeeTasks/:taskId/status', protect, updateTaskStatus);

export default router; 