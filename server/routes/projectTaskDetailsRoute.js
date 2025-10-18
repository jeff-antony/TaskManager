import express from 'express';

import { getSelectedProjectDetails } from '../controllers/projectTaskDetailsController.js';


const router = express.Router();
router.get('/:projectId/details', getSelectedProjectDetails);


export default router;