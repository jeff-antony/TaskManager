import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Avatar,
  Chip,
  Typography,
  Alert,
  Snackbar,
} from "@mui/material";
import TaskIcon from "@mui/icons-material/Task";
import BugReportIcon from "@mui/icons-material/BugReport";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import SprintIcon from "@mui/icons-material/Timeline";
import PersonIcon from "@mui/icons-material/Person";
import { createTask, updateTask } from "../services/taskService";

const CreateTask = ({
  open,
  onClose,
  onCreate,
  selectedModule,
  projectId,
  sprints = [],
  employees = [],
  taskTypes = [
    { id: 1, name: 'Task', icon: <TaskIcon color="primary" /> },
    { id: 2, name: 'Bug', icon: <BugReportIcon color="error" /> },
    { id: 3, name: 'Enhancement', icon: <AutoFixHighIcon color="success" /> },
  ],
  priorities = [
    { id: 1, name: 'Low', color: '#4caf50' },
    { id: 2, name: 'Medium', color: '#2196f3' },
    { id: 3, name: 'High', color: '#ff9800' },
    { id: 4, name: 'Critical', color: '#f44336' },
  ],
  selectedTask = null,
}) => {
  const [taskForm, setTaskForm] = useState({
    TaskTitle: "",
    Description: "",
    AssignedTo: "",
    SprintId: "",
    TypeId: "",
    PriorityId: "",
    EstimatedTime: "",
    EstimatedCost: "",
    StartTime: "",
    EndTime: "",
    ModuleId: selectedModule,
    ProjectId: projectId,
    StatusId: 3  // Default status: Todo
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    console.log('CreateTask useEffect - selectedTask:', JSON.stringify(selectedTask, null, 2));
    console.log('CreateTask useEffect - selectedModule:', selectedModule);
    console.log('CreateTask useEffect - available sprints:', sprints);
    
    if (selectedTask) {
      // Get the module ID from the task's sprint
      const taskSprint = sprints.find(s => s.SprintId === selectedTask.SprintId);
      const moduleId = taskSprint ? taskSprint.ModuleId : selectedModule;
      
      console.log('Task Sprint:', taskSprint);
      console.log('Module ID from Sprint:', moduleId);
      
      const formData = {
        TaskTitle: selectedTask.TaskTitle || "",
        Description: selectedTask.Description || "",
        AssignedTo: selectedTask.AssignedTo || "",
        SprintId: selectedTask.SprintId || "",
        TypeId: selectedTask.TypeId || "",
        PriorityId: selectedTask.PriorityId || "",
        EstimatedTime: selectedTask.EstimatedTime || "",
        EstimatedCost: selectedTask.EstimatedCost || "",
        StartTime: selectedTask.StartTime ? selectedTask.StartTime.slice(0,16) : "",
        EndTime: selectedTask.EndTime ? selectedTask.EndTime.slice(0,16) : "",
        ModuleId: moduleId,
        ProjectId: projectId,
        StatusId: selectedTask.StatusId || 3  // Default to Todo if not set
      };
      
      console.log('Setting form data:', formData);
      setTaskForm(formData);
    } else {
      const formData = {
        TaskTitle: "",
        Description: "",
        AssignedTo: "",
        SprintId: "",
        TypeId: "",
        PriorityId: "",
        EstimatedTime: "",
        EstimatedCost: "",
        StartTime: "",
        EndTime: "",
        ModuleId: selectedModule,
        ProjectId: projectId,
        StatusId: 3  // Default status: Todo
      };
      console.log('Setting empty form data:', formData);
      setTaskForm(formData);
    }
  }, [selectedTask, selectedModule, projectId, sprints]);

  // Add console log for sprint dropdown rendering
  const filteredSprints = sprints.filter((s) => s.ModuleId === taskForm.ModuleId);
  console.log('Filtered sprints for dropdown:', filteredSprints);
  console.log('Current taskForm:', taskForm);

  const handleChange = (field) => (event) => {
    setTaskForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleCreateTask = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Validate required fields
      if (!taskForm.TaskTitle.trim()) {
        throw new Error('Task title is required');
      }
      if (!taskForm.AssignedTo) {
        throw new Error('Please assign the task to someone');
      }
      if (!taskForm.TypeId) {
        throw new Error('Please select a task type');
      }
      if (!taskForm.PriorityId) {
        throw new Error('Please select a priority');
      }

      // Prepare JSON data
      const taskData = {
        TaskTitle: taskForm.TaskTitle,
        Description: taskForm.Description || null,
        AssignedTo: taskForm.AssignedTo,
        SprintId: taskForm.SprintId || null,
        TypeId: taskForm.TypeId,
        PriorityId: taskForm.PriorityId,
        EstimatedTime: taskForm.EstimatedTime ? parseFloat(taskForm.EstimatedTime) : null,
        EstimatedCost: taskForm.EstimatedCost ? parseFloat(taskForm.EstimatedCost) : null,
        StartTime: taskForm.StartTime || null,
        EndTime: taskForm.EndTime || null,
        StatusId: taskForm.StatusId || 3
      };

      let response;
      if (selectedTask) {
        // Update existing task
        response = await updateTask(selectedTask.TaskId, taskData);
      } else {
        // Create new task
        response = await createTask(taskData);
      }
      
      setSuccess(true);
      
      if (onCreate) {
        onCreate(response);
      }
      
      onClose();
      
      // Reset form
      setTaskForm({
        TaskTitle: "",
        Description: "",
        AssignedTo: "",
        SprintId: "",
        TypeId: "",
        PriorityId: "",
        EstimatedTime: "",
        EstimatedCost: "",
        StartTime: "",
        EndTime: "",
        ModuleId: selectedModule,
        ProjectId: projectId,
        StatusId: 3
      });
    } catch (err) {
      setError(err.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setError(null);
    setSuccess(false);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <TaskIcon color="primary" />
          {selectedTask ? "Edit Task" : "Create New Task"}
        </Box>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Task Title"
              value={taskForm.TaskTitle}
              onChange={handleChange("TaskTitle")}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={taskForm.Description}
              onChange={handleChange("Description")}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Assign To</InputLabel>
              <Select
                value={taskForm.AssignedTo}
                onChange={handleChange("AssignedTo")}
                label="Assign To"
                sx={{ minWidth: '200px' }}
              >
                {employees.map((employee) => (
                  <MenuItem key={employee.Id} value={employee.Id}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar sx={{ width: 24, height: 24, fontSize: "0.75rem" }}>
                        {employee.FullName?.charAt(0)}
                      </Avatar>
                      <Typography>{employee.FullName}</Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Sprint</InputLabel>
              <Select
                value={taskForm.SprintId || ""}
                onChange={handleChange("SprintId")}
                label="Sprint"
                sx={{ minWidth: '200px' }}
              >
                <MenuItem value="">
                  <em>No Sprint</em>
                </MenuItem>
                {sprints
                  .filter((s) => s.ModuleId === taskForm.ModuleId)
                  .map((sprint) => (
                    <MenuItem key={sprint.SprintId} value={sprint.SprintId}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <SprintIcon fontSize="small" color="success" />
                        <Typography>{sprint.SprintName}</Typography>
                      </Box>
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                value={taskForm.TypeId}
                onChange={handleChange("TypeId")}
                label="Type"
                sx={{ minWidth: '200px' }}
              >
                {taskTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {type.icon}
                      <Typography>{type.name}</Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select
                value={taskForm.PriorityId}
                onChange={handleChange("PriorityId")}
                label="Priority"
                sx={{ minWidth: '200px' }}
              >
                {priorities.map((priority) => (
                  <MenuItem key={priority.id} value={priority.id}>
                    <Chip
                      label={priority.name}
                      size="small"
                      sx={{
                        bgcolor: priority.color,
                        color: "white",
                        minWidth: "80px",
                      }}
                    />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Estimated Time (hours)"
              type="number"
              value={taskForm.EstimatedTime}
              onChange={handleChange("EstimatedTime")}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Estimated Cost"
              type="number"
              value={taskForm.EstimatedCost}
              onChange={handleChange("EstimatedCost")}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Start Time"
              type="datetime-local"
              value={taskForm.StartTime}
              onChange={handleChange("StartTime")}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="End Time"
              type="datetime-local"
              value={taskForm.EndTime}
              onChange={handleChange("EndTime")}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleCreateTask}
          variant="contained"
          disabled={loading || !taskForm.TaskTitle.trim()}
        >
          {loading ? "Saving..." : selectedTask ? "Update Task" : "Create Task"}
        </Button>
      </DialogActions>

      {/* Error Snackbar */}
      <Snackbar 
        open={!!error} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>

      {/* Success Snackbar */}
      <Snackbar 
        open={success} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          Task created successfully!
        </Alert>
      </Snackbar>
    </Dialog>
  );
};

export default CreateTask;
