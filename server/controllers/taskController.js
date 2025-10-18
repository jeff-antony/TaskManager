import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';

// Get all tasks for a sprint
export const getSprintTasks = async (req, res) => {
  const { sprintId } = req.params;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('SprintId', sql.Int, sprintId)
      .query('SELECT * FROM Tasks WHERE SprintId = @SprintId');
    res.json(result.recordset);
  } catch (err) {
    console.error('Error getting tasks:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new task
export const createTask = async (req, res) => {
  try {
    console.log('Request body:', req.body);

    const {
      TaskTitle,
      Description,
      StartTime,
      EndTime,
      StatusId,
      TypeId,
      PriorityId,
      EstimatedTime,
      EstimatedCost,
      AssignedTo,
      SprintId
    } = req.body;

    // Validate required fields
    if (!TaskTitle || !Description || !AssignedTo) {
      return res.status(400).json({
        message: 'Missing required fields',
        required: ['TaskTitle', 'Description', 'AssignedTo']
      });
    }

    console.log('Processing task data:', {
      TaskTitle,
      Description,
      StartTime,
      EndTime,
      StatusId,
      TypeId,
      PriorityId,
      EstimatedTime,
      EstimatedCost,
      AssignedTo,
      SprintId
    });

    const pool = await poolPromise;

    // Create task
    const result = await pool.request()
      .input('TaskTitle', sql.NVarChar, TaskTitle)
      .input('Description', sql.NVarChar, Description)
      .input('StartTime', sql.DateTime, StartTime)
      .input('EndTime', sql.DateTime, EndTime)
      .input('StatusId', sql.Int, StatusId)
      .input('TypeId', sql.Int, TypeId)
      .input('PriorityId', sql.Int, PriorityId)
      .input('EstimatedTime', sql.Decimal(10,2), EstimatedTime || 0)
      .input('EstimatedCost', sql.Decimal(18,2), EstimatedCost || 0)
      .input('AssignedTo', sql.Int, AssignedTo)
      .input('SprintId', sql.Int, SprintId)
      .execute('sp_CreateTask');

    const taskId = result.recordset[0].TaskId;

    res.status(201).json({
      message: 'Task created successfully',
      taskId: taskId
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ 
      message: 'Failed to create task', 
      error: error.message,
      details: error.stack 
    });
  }
};

// Update task
export const updateTask = async (req, res) => {
  try {
    console.log('Request body:', req.body);
    
    if (!req.body) {
      return res.status(400).json({ message: 'Request body is required' });
    }

    const taskId = req.params.id;
    if (!taskId) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    const pool = await poolPromise;
    
    try {
      // Update task using stored procedure
      await pool.request()
        .input('TaskId', sql.Int, taskId)
        .input('SprintId', sql.Int, req.body.SprintId)
        .input('TaskTitle', sql.NVarChar, req.body.TaskTitle)
        .input('Description', sql.NVarChar, req.body.Description)
        .input('AssignedTo', sql.Int, req.body.AssignedTo)
        .input('TypeId', sql.Int, req.body.TypeId)
        .input('StatusId', sql.Int, req.body.StatusId || 3)
        .input('PriorityId', sql.Int, req.body.PriorityId)
        .input('EstimatedTime', sql.Decimal(10,2), req.body.EstimatedTime)
        .input('EstimatedCost', sql.Decimal(18,2), req.body.EstimatedCost)
        .input('StartTime', sql.DateTime, req.body.StartTime)
        .input('EndTime', sql.DateTime, req.body.EndTime)
        .execute('sp_UpdateTask');

      // Get the updated task directly from the Tasks table
      const updatedTask = await pool.request()
        .input('TaskId', sql.Int, taskId)
        .query(`
          SELECT 
            t.*,
            e.FullName as AssignedToName,
            s.SprintName,
            ts.StatusName,
            tt.TypeName,
            tp.PriorityName
          FROM Tasks t
          LEFT JOIN Employees e ON t.AssignedTo = e.Id
          LEFT JOIN Sprints s ON t.SprintId = s.SprintId
          LEFT JOIN TaskStatus ts ON t.StatusId = ts.StatusId
          LEFT JOIN TaskType tt ON t.TypeId = tt.TypeId
          LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
          WHERE t.TaskId = @TaskId
        `);

      res.json(updatedTask.recordset[0]);
    } catch (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error in updateTask:', error);
    res.status(500).json({ 
      message: 'Failed to update task', 
      error: error.message,
      details: error.stack 
    });
  }
};

// Delete task
export const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    if (!taskId) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    const pool = await poolPromise;
    
    // First check if task exists
    const taskCheck = await pool.request()
      .input('TaskId', sql.Int, taskId)
      .query('SELECT TaskId FROM Tasks WHERE TaskId = @TaskId');

    if (taskCheck.recordset.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Delete the task
    const result = await pool.request()
      .input('TaskId', sql.Int, taskId)
      .execute('sp_DeleteTask');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ 
      message: 'Failed to delete task', 
      error: error.message 
    });
  }
};

// Get Task Statistics and Details
export const getTaskStatistics = async (req, res) => {
  try {
    const db = await poolPromise;
    const result = await db.request()
      .execute('sp_GetTaskStatistics');
    
    // Process the results
    const statistics = {
      totalTasks: result.recordsets[0][0]?.TotalTasks || 0,
      completedTasks: result.recordsets[0][0]?.CompletedTasks || 0,
      inProgressTasks: result.recordsets[0][0]?.InProgressTasks || 0,
      todoTasks: result.recordsets[0][0]?.TodoTasks || 0,
      taskDetails: result.recordsets[1] || []
    };

    res.status(200).json(statistics);
  } catch (err) {
    console.error("Error getting task statistics:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get Task Priority Statistics
export const getTaskPriorityStatistics = async (req, res) => {
  try {
    const db = await poolPromise;
    const result = await db.request()
      .query(`
        SELECT 
          COALESCE(tp.PriorityName, 'Not Set') as PriorityName,
          COUNT(t.TaskId) as TaskCount
        FROM Tasks t
        LEFT JOIN TaskPriority tp ON t.PriorityId = tp.PriorityId
        GROUP BY tp.PriorityName
        ORDER BY 
          CASE 
            WHEN tp.PriorityName = 'High' THEN 1
            WHEN tp.PriorityName = 'Medium' THEN 2
            WHEN tp.PriorityName = 'Low' THEN 3
            ELSE 4
          END
      `);

    // If no results, return default structure
    if (!result.recordset || result.recordset.length === 0) {
      return res.status(200).json([
        { PriorityName: 'High', TaskCount: 0 },
        { PriorityName: 'Medium', TaskCount: 0 },
        { PriorityName: 'Low', TaskCount: 0 }
      ]);
    }

    res.status(200).json(result.recordset);
  } catch (err) {
    console.error("Error getting task priority statistics:", err);
    res.status(500).json({ 
      error: err.message,
      details: "Failed to fetch task priority statistics"
    });
  }
}; 