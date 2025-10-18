import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';

// Get all sprints for a module
export const getModuleSprints = async (req, res) => {
  const { moduleId } = req.params;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('ModuleId', sql.Int, moduleId)
      .query('SELECT * FROM Sprints WHERE ModuleId = @ModuleId');
    res.json(result.recordset);
  } catch (err) {
    console.error('Error getting sprints:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new sprint
export const createSprint = async (req, res) => {
  const { ModuleId, SprintName, StartDate, EndDate } = req.body;
  
  try {
    // Validate required fields
    if (!ModuleId || !SprintName || !StartDate || !EndDate) {
      return res.status(400).json({ 
        message: 'Missing required fields',
        error: 'ModuleId, SprintName, StartDate, and EndDate are required'
      });
    }

    // Validate dates
    const start = new Date(StartDate);
    const end = new Date(EndDate);
    if (start > end) {
      return res.status(400).json({
        message: 'Invalid dates',
        error: 'End date must be after start date'
      });
    }

    const db = await poolPromise;
    const result = await db.request()
      .input('ModuleId', sql.Int, ModuleId)
      .input('SprintName', sql.NVarChar(200), SprintName)
      .input('StartDate', sql.Date, StartDate)
      .input('EndDate', sql.Date, EndDate)
      .input('Status', sql.Int, 0) // Default status: 0
      .execute('sp_InsertSprint');

    res.status(201).json({ 
      message: 'Sprint created successfully',
      sprintId: result.recordset[0]?.SprintId
    });
  } catch (err) {
    console.error('Error creating sprint:', err);
    res.status(500).json({ 
      message: 'Server error',
      error: err.message 
    });
  }
};

// Update sprint
export const updateSprint = async (req, res) => {
  const { id } = req.params;
  const { SprintName, StartDate, EndDate, Status, ModuleId } = req.body;
  
  try {
    // Validate required fields
    if (!SprintName || !StartDate || !EndDate || !ModuleId) {
      return res.status(400).json({ 
        message: 'Missing required fields',
        error: 'SprintName, StartDate, EndDate, and ModuleId are required'
      });
    }

    // Validate dates
    const start = new Date(StartDate);
    const end = new Date(EndDate);
    if (start > end) {
      return res.status(400).json({
        message: 'Invalid dates',
        error: 'End date must be after start date'
      });
    }

    const db = await poolPromise;
    const result = await db.request()
      .input('SprintId', sql.Int, id)
      .input('SprintName', sql.NVarChar(200), SprintName)
      .input('StartDate', sql.Date, StartDate)
      .input('EndDate', sql.Date, EndDate)
      .input('ModuleId', sql.Int, ModuleId)
      .input('Status', sql.Int, Status || 0)
      .execute('sp_UpdateSprint');

    res.json({ message: 'Sprint updated successfully' });
  } catch (err) {
    console.error('Error updating sprint:', err);
    res.status(500).json({ 
      message: 'Server error',
      error: err.message 
    });
  }
};

// Delete sprint
export const deleteSprint = async (req, res) => {
  const { id } = req.params;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('SprintId', sql.Int, id)
      .execute('sp_DeleteSprint');

    res.json({ message: 'Sprint deleted successfully' });
  } catch (err) {
    console.error('Error deleting sprint:', err);
    res.status(500).json({ 
      message: 'Server error',
      error: err.message 
    });
  }
}; 