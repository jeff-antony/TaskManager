import express from 'express';

import {
    getAllProjects,
    createProject,
    updateProject,
    deleteProject,
    getProjectDetails
} from '../controllers/projectController.js';

const router = express.Router();

router.get('/', getAllProjects);
router.get('/:id', getProjectDetails);
router.post('/', createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

//------------------------------------
export default router;

