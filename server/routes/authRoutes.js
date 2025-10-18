import express from 'express';
import { login } from '../controllers/authController.js';
import {protect} from '../middleware/authMiddleware.js'
const router = express.Router();

router.post('/login', protect, login);

export default router; 