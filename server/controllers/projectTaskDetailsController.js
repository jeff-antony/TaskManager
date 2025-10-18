import sql from 'mssql';
import { poolPromise } from '../dataBase/db.js';

//get details project, modules, sprints, tasks, logs, comments, attachments
export const getProjectTaskDetails =  async (req, res) => {
    try {
        const { id } = req.params;
        const pool =  await poolPromise;
        const result = await pool.request()
        .input('ProjectId', sql.Int, id )
        .execute('sp_GetProjectTaskDetails')
        const [project, modules, sprints, tasks, logs, comments, attachments] = result.recordsets;
        res.status(200).json({
      project: project?.[0] || null, // one project object
      modules,
      sprints,
      tasks,
      logs,
      comments,
      attachments
    });
    }
    catch(err){
        console.error('Error fetching project task details:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
    }
}

// Get full project details by projectId
export const getSelectedProjectDetails = async (req, res) => {
  try {
    const { projectId } = req.params;

    if (!projectId) {
      return res.status(400).json({ message: 'Project ID is required' });
    }

    const db = await poolPromise

    const result = await db.request()
      .input('ProjectId', sql.Int, projectId)
      .execute('sp_GetProjectTaskDetails');

    const [project, modules, sprints, tasks, logs, comments, attachments] = result.recordsets;

    if (!project.length) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json({
      project: project[0],
      modules,
      sprints,
      tasks,
      logs,
      comments,
      attachments
    });

  } catch (error) {
    console.error('Error fetching selected project details:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


