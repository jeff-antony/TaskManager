import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';

// Get project details with modules, sprints, and tasks
export const getProjectDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await poolPromise;
        const result = await pool.request()
            .input('ProjectId', sql.Int, id)
            .execute('sp_GetProjectDetails');

        // The stored procedure returns multiple result sets
        const [projectDetails, modules, sprints, tasks] = result.recordsets;

        res.json({
            project: projectDetails[0],
            modules,
            sprints,
            tasks
        });
    } catch (error) {
        console.error('Error fetching project details:', error);
        res.status(500).json({ message: 'Error fetching project details' });
    }
};

// Update project
export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { ProjectName, Description, Status, BudgetedCost, BudgetedTime, StartDate, EndDate } = req.body;

        // Validate Status
        if (Status === undefined || typeof Status !== 'number') {
            return res.status(400).json({ message: 'Status is required and must be a number' });
        }

        const pool = await poolPromise;
        await pool.request()
            .input('ProjectId', sql.Int, id)
            .input('ProjectName', sql.NVarChar, ProjectName)
            .input('Description', sql.NVarChar, Description)
            .input('Status', sql.Int, Status)
            .input('BudgetedCost', sql.Decimal(18, 2), BudgetedCost)
            .input('BudgetedTime', sql.Decimal(10, 2), BudgetedTime)
            .input('StartDate', sql.Date, StartDate)
            .input('EndDate', sql.Date, EndDate)
            .execute('sp_UpdateProject');

        res.json({ message: 'Project updated successfully' });
    } catch (error) {
        console.error('Error updating project:', error);
        res.status(500).json({ message: 'Error updating project' });
    }
};

// Delete project
export const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await poolPromise;
        await pool.request()
            .input('ProjectId', sql.Int, id)
            .execute('sp_DeleteProject');

        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Error deleting project:', error);
        res.status(500).json({ message: 'Error deleting project' });
    }
};

// Get all projects
export const getAllProjects = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM Projects');
        res.json(result.recordset);
    } catch (error) {
        console.error('Error fetching projects:', error);
        res.status(500).json({ message: 'Error fetching projects' });
    }
};

// Create project
export const createProject = async (req, res) => {
    try {
        const { ProjectName, Description, Status, BudgetedCost, BudgetedTime, StartDate, EndDate, CreatedBy } = req.body;

        // Validate Status
        if (Status === undefined || typeof Status !== 'number') {
            return res.status(400).json({ message: 'Status is required and must be a number' });
        }

        const pool = await poolPromise;
        const result = await pool.request()
            .input('ProjectName', sql.NVarChar, ProjectName)
            .input('Description', sql.NVarChar, Description)
            .input('Status', sql.Int, Status)
            .input('BudgetedCost', sql.Decimal(18, 2), BudgetedCost)
            .input('BudgetedTime', sql.Decimal(10, 2), BudgetedTime)
            .input('StartDate', sql.Date, StartDate)
            .input('EndDate', sql.Date, EndDate)
            .input('CreatedBy', sql.Int, CreatedBy)
            .execute('sp_InsertProject');

        res.status(201).json({ message: 'Project created successfully', projectId: result.recordset[0].ProjectId });
    } catch (error) {
        console.error('Error creating project:', error);
        res.status(500).json({ message: 'Error creating project' });
    }
};

// Get project by ID
export const getProjectById = async (req, res) => {
  const { id } = req.params;

  try {
    const db = await poolPromise;
    const result = await db.request()
      .input('ProjectId', sql.Int, id)
      .query('SELECT * FROM Projects WHERE ProjectId = @ProjectId');

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    console.error('Error getting project:', err);
    res.status(500).json({ message: 'Server error' });
  }
}; 