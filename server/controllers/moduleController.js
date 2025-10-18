import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';

// Get all modules for a project
export const getProjectModules = async (req, res) => {
  const { projectId } = req.params;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('ProjectId', sql.Int, projectId)
      .query('SELECT * FROM Modules WHERE ProjectId = @ProjectId');
    res.json(result.recordset);
  } catch (err) {
    console.error('Error getting modules:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new module
export const createModule = async (req, res) => {
  const { ProjectId, ModuleName, Description } = req.body;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('ProjectId', sql.Int, ProjectId)
      .input('ModuleName', sql.NVarChar(200), ModuleName)
      .input('Description', sql.NVarChar(sql.MAX), Description)
      .execute('sp_InsertModule');

    res.status(201).json({ message: 'Module created successfully' });
  } catch (err) {
    console.error('Error creating module:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update module
export const updateModule = async (req, res) => {
  const { id } = req.params;
  const { ModuleName, Description, Status } = req.body;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('ModuleId', sql.Int, id)
      .input('ModuleName', sql.NVarChar(200), ModuleName)
      .input('Description', sql.NVarChar(sql.MAX), Description)
      .input('Status', sql.Int, Status)
      .execute('sp_UpdateModule');

    res.json({ message: 'Module updated successfully' });
  } catch (err) {
    console.error('Error updating module:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete module
export const deleteModule = async (req, res) => {
  const { id } = req.params;
  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('ModuleId', sql.Int, id)
      .execute('sp_DeleteModule');

    res.json({ message: 'Module deleted successfully' });
  } catch (err) {
    console.error('Error deleting module:', err);
    res.status(500).json({ message: 'Server error' });
  }
}; 