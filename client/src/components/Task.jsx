import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Paper,
  IconButton,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { getSprintTasks, createTask, updateTask, deleteTask } from '../services/taskService';
import { getAllEmployees } from '../services/employeeService';

const Task = ({ sprintId }) => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    TaskName: '',
    Description: '',
    AssignedTo: '',
    EstimatedHours: '',
    Priority: 1,
    Type: 1,
  });

  const taskTypes = [
    { id: 1, name: 'Task' },
    { id: 2, name: 'Bug' },
    { id: 3, name: 'Enhancement' },
  ];

  const priorities = [
    { id: 1, name: 'Low' },
    { id: 2, name: 'Medium' },
    { id: 3, name: 'High' },
    { id: 4, name: 'Critical' },
  ];

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
  }, [sprintId]);

  const fetchEmployees = async () => {
    try {
      const data = await getAllEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const fetchTasks = async () => {
    try {
      const data = await getSprintTasks(sprintId);
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleOpen = (task = null) => {
    if (task) {
      setEditingTask(task);
      setFormData({
        TaskName: task.TaskName,
        Description: task.Description,
        AssignedTo: task.AssignedTo,
        EstimatedHours: task.EstimatedHours,
        Priority: task.Priority,
        Type: task.Type,
      });
    } else {
      setEditingTask(null);
      setFormData({
        TaskName: '',
        Description: '',
        AssignedTo: '',
        EstimatedHours: '',
        Priority: 1,
        Type: 1,
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingTask(null);
    setFormData({
      TaskName: '',
      Description: '',
      AssignedTo: '',
      EstimatedHours: '',
      Priority: 1,
      Type: 1,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await updateTask(editingTask.TaskId, {
          ...formData,
          SprintId: sprintId,
        });
      } else {
        await createTask({
          ...formData,
          SprintId: sprintId,
        });
      }
      handleClose();
      fetchTasks();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(taskId);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const getPriorityLabel = (priority) => {
    const priorityObj = priorities.find(p => p.id === priority);
    return priorityObj ? priorityObj.name : 'Low';
  };

  const getTypeLabel = (type) => {
    const typeObj = taskTypes.find(t => t.id === type);
    return typeObj ? typeObj.name : 'Task';
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6">Tasks</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Add Task
        </Button>
      </Box>

      <Grid container spacing={2}>
        {tasks.map((task) => (
          <Grid item xs={12} md={6} lg={4} key={task.TaskId}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="h6">{task.TaskName}</Typography>
                <Box>
                  <IconButton onClick={() => handleOpen(task)} size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(task.TaskId)} size="small">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {task.Description}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Assigned to: {employees.find(emp => emp.Id === task.AssignedTo)?.FullName || 'Unassigned'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Type: {getTypeLabel(task.Type)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Priority: {getPriorityLabel(task.Priority)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Estimated Hours: {task.EstimatedHours}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingTask ? 'Edit Task' : 'Add New Task'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              label="Task Name"
              value={formData.TaskName}
              onChange={(e) => setFormData({ ...formData, TaskName: e.target.value })}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Description"
              value={formData.Description}
              onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
              margin="normal"
              multiline
              rows={4}
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Assigned To</InputLabel>
              <Select
                value={formData.AssignedTo}
                onChange={(e) => setFormData({ ...formData, AssignedTo: e.target.value })}
                label="Assigned To"
              >
                {employees.map((employee) => (
                  <MenuItem key={employee.Id} value={employee.Id}>
                    {employee.FullName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth margin="normal">
              <InputLabel>Type</InputLabel>
              <Select
                value={formData.Type}
                onChange={(e) => setFormData({ ...formData, Type: e.target.value })}
                label="Type"
              >
                {taskTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth margin="normal">
              <InputLabel>Priority</InputLabel>
              <Select
                value={formData.Priority}
                onChange={(e) => setFormData({ ...formData, Priority: e.target.value })}
                label="Priority"
              >
                {priorities.map((priority) => (
                  <MenuItem key={priority.id} value={priority.id}>
                    {priority.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Estimated Hours"
              type="number"
              value={formData.EstimatedHours}
              onChange={(e) => setFormData({ ...formData, EstimatedHours: e.target.value })}
              margin="normal"
              required
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingTask ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Task; 