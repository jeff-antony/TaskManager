import express from 'express';
import {
  addEmployee,
  getAllEmployees,
  updateEmployee,
  deleteEmployee,
  getEmployeesByRole
} from '../controllers/employeeController.js';

const router = express.Router();

router.post('/add', addEmployee);       
router.get('/all', getAllEmployees);        
router.get('/role/:roleId', getEmployeesByRole);
router.put('/update/:Id', updateEmployee);      
router.delete('/delete/:Id', deleteEmployee); 

export default router;
