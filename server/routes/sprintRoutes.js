import express from 'express';
import { getModuleSprints, createSprint, updateSprint, deleteSprint } from '../controllers/sprintController.js';

const router = express.Router();

router.get('/module/:moduleId', getModuleSprints);
router.post('/', createSprint);
router.put('/:id', updateSprint);
router.delete('/:id', deleteSprint);

export default router; 