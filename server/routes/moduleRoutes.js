import express from 'express';
import { getProjectModules, createModule, updateModule, deleteModule } from '../controllers/moduleController.js';

const router = express.Router();

router.get('/project/:projectId', getProjectModules);
router.post('/', createModule);
router.put('/:id', updateModule);
router.delete('/:id', deleteModule);

export default router; 