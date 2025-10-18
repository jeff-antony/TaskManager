import sql from 'mssql';
import { poolPromise } from '../../dataBase/db.js';
// Get tasks assigned to employee
export const getMyTasks = async (req, res) => {
    try {
        console.log('User object from auth middleware:', req.user);
        const employeeId = req.user.Id;
        console.log('Employee ID being used:', employeeId);

        if (!employeeId) {
            console.error('No employee ID found in user object');
            return res.status(400).json({ message: 'Employee ID not found' });
        }

        const db = await poolPromise;
        console.log('Executing GetMyTasks stored procedure with employeeId:', employeeId);
        
        const result = await db.request()
            .input('EmployeeId', sql.Int, employeeId)
            .execute('GetMyTasks');

        console.log('Query result:', result.recordset);
        
        if (!result.recordset || result.recordset.length === 0) {
            console.log('No tasks found for employee:', employeeId);
            return res.json([]);
        }

        // Log the first task to verify data structure
        if (result.recordset.length > 0) {
            console.log('Sample task data:', result.recordset[0]);
        }

        res.json(result.recordset);
    } catch (error) {
        console.error('Error fetching tasks:', error);
        console.error('Error details:', {
            message: error.message,
            code: error.code,
            state: error.state,
            class: error.class,
            lineNumber: error.lineNumber,
            serverName: error.serverName,
            procName: error.procName
        });
        res.status(500).json({ 
            message: 'Error fetching tasks',
            error: error.message 
        });
    }
};

// Update task status by employee
export const updateTaskStatus = async (req, res) => {
    try {
        const { taskId, statusId, completedTime } = req.body;
        const employeeId = req.user.Id;

        console.log('Update request received:', {
            taskId,
            statusId,
            completedTime,
            employeeId,
            body: req.body
        });

        if (!employeeId || !taskId || !statusId) {
            return res.status(400).json({ 
                message: 'Missing required parameters',
                received: { taskId, statusId, employeeId }
            });
        }

        const db = await poolPromise;
        const result = await db.request()
            .input('EmployeeId', sql.Int, employeeId)
            .input('TaskId', sql.Int, taskId)
            .input('StatusId', sql.Int, statusId)
            .input('CompletedTime', sql.DateTime, completedTime || null)
            .execute('UpdateTaskStatusByEmployee');

        console.log('Update result:', result);

        res.json({ message: 'Task status updated successfully' });
    } catch (error) {
        console.error('Error updating task status:', error);
        res.status(500).json({ 
            message: 'Error updating task status',
            error: error.message 
        });
    }
};