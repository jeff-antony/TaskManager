import React, { useState, useEffect } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Button,
  Typography,
  Container,
  Grid,
  Tabs,
  Tab,
  Alert,
  Card,
  CardContent,
  Stack,
  Paper,
  Skeleton,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  Person as PersonIcon,
  Task as TaskIcon,
  BugReport as BugReportIcon,
  AutoFixHigh as AutoFixHighIcon,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import ModuleList from "../../components/ModuleList";
import CreateModuleDialog from "../../components/CreateModuleDialog";
import ModuleSkeleton from "../../components/module/ModuleSkeleton";
import { getProjectDetailsById } from "../../services/projectTaskDetailsService";
import {
  createModule,
  updateModule,
  deleteModule,
} from "../../services/moduleService";
import { getEmployeesByRole } from "../../services/employeeService";
import { updateSprint, deleteSprint } from "../../services/sprintService";
import { updateTask, deleteTask } from "../../services/taskService";
import { toast } from "sonner";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [modules, setModules] = useState([]);
  const [sprints, setSprints] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [createModuleOpen, setCreateModuleOpen] = useState(false);

  const [expandedModules, setExpandedModules] = useState({});
  const [formData, setFormData] = useState({
    ModuleName: "",
    Description: "",
  });
  const [editingModule, setEditingModule] = useState(null);
  //Module editing
  const handleEditModule = (module) => {
    setEditingModule(module);
    setFormData({
      ModuleName: module.ModuleName,
      Description: module.Description,
    });
    setCreateModuleOpen(true);
  };
  const handleDeleteModule = async (moduleId) => {
    if (window.confirm("Are you sure you want to delete this module?")) {
      try {
        await deleteModule(moduleId);
        const updatedData = await getProjectDetailsById(id);
        setModules(updatedData.modules);
        toast.success("Module deleted successfully");
      } catch (error) {
        console.error("Error deleting module:", error);
        toast.error("Failed to delete module");
      }
    }
  };

  const handleModuleToggle = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const getModuleSprints = (moduleId) => {
    return sprints.filter((sprint) => sprint.ModuleId === moduleId);
  };

  const getModuleTasks = (moduleId) => {
    return tasks.filter((task) => {
      const sprint = sprints.find((s) => s.SprintId === task.SprintId);
      return sprint && sprint.ModuleId === moduleId;
    });
  };

  const getModuleProgress = (moduleId) => {
    const moduleTasks = getModuleTasks(moduleId);
    if (moduleTasks.length === 0) return 0;

    const completedTasks = moduleTasks.filter(
      (task) => task.StatusId === 2
    ).length; // assuming 2 = completed
    return (completedTasks / moduleTasks.length) * 100;
  };

  const handleAddTask = async (taskData) => {
    try {
      // Refresh all project data including tasks
      const data = await getProjectDetailsById(id);
      setTasks(data.tasks);
      setSprints(data.sprints);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const handleAddSprint = async (sprintData) => {
    try {
      const data = await getProjectDetailsById(id);
      setSprints(data.sprints);
    } catch (error) {
      console.error("Error adding sprint:", error);
    }
  };

  const handleUpdateSprint = async (sprintId, sprintData) => {
    try {
      await updateSprint(sprintId, sprintData);
      const data = await getProjectDetailsById(id);
      setSprints(data.sprints);
    } catch (error) {
      console.error("Error updating sprint:", error);
    }
  };

  const handleDeleteSprint = async (sprintId) => {
    if (window.confirm("Are you sure you want to delete this sprint?")) {
      try {
        await deleteSprint(sprintId);
        const data = await getProjectDetailsById(id);
        setSprints(data.sprints);
      } catch (error) {
        console.error("Error deleting sprint:", error);
      }
    }
  };

  const handleSaveModule = async () => {
    try {
      if (editingModule) {
        await updateModule(editingModule.ModuleId, {
          ...formData,
          ProjectId: id,
        });
        toast.success("Module updated successfully");
      } else {
        await createModule({ ...formData, ProjectId: id });
        toast.success("Module created successfully");
      }

      setCreateModuleOpen(false);
      setFormData({ ModuleName: "", Description: "" });
      setEditingModule(null);

      const data = await getProjectDetailsById(id);
      setModules(data.modules);
    } catch (error) {
      console.error("Error saving module:", error);
      toast.error("Failed to save module");
    }
  };

  const getStatusText = (statusId) => {
    switch (statusId) {
      case 1:
        return "In Progress";
      case 2:
        return "Completed";
      case 3:
        return "To Do";
      default:
        return "Unknown";
    }
  };

  const getStatusColor = (statusId) => {
    switch (statusId) {
      case 1:
        return "#2196f3"; // Blue
      case 2:
        return "#4caf50"; // Green
      case 3:
        return "#ff9800"; // Orange
      default:
        return "#9e9e9e"; // Grey
    }
  };

  const handleOpenComments = (type, id) => {
    console.log(`Open comments for ${type} with ID: ${id}`);
  };

  const handleTaskMenuOpen = (event, taskId) => {
    console.log(`Task menu clicked for Task ID: ${taskId}`);
    // event.stopPropagation(); // Optional, if needed
  };

  const handleSprintMenuOpen = (event, sprintId) => {
    console.log(`Sprint menu clicked for Sprint ID: ${sprintId}`);
    // event.stopPropagation(); // Optional, if needed
  };

  const fetchEmployees = async () => {
    try {
      const employeesData = await getEmployeesByRole(1);
      setEmployees(employeesData);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const data = await getProjectDetailsById(id);
        setProject(data.project);
        setModules(data.modules);
        setSprints(data.sprints);
        setTasks(data.tasks);
        await fetchEmployees();
      } catch (err) {
        console.error("Error loading project:", err);
        setError("Failed to load project");
      } finally {
        setLoading(false);
      }
    };

    // Add event listener for task status changes
    const handleTaskStatusChange = async () => {
      await fetchProject();
    };

    window.addEventListener('taskStatusChanged', handleTaskStatusChange);
    fetchProject();

    // Cleanup event listener
    return () => {
      window.removeEventListener('taskStatusChanged', handleTaskStatusChange);
    };
  }, [id]);

  const handleTabChange = (_, newTab) => setActiveTab(newTab);

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      await updateTask(taskId, taskData);
      const data = await getProjectDetailsById(id);
      setTasks(data.tasks);
      setSprints(data.sprints);
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      // Update the tasks list
      setTasks(prevTasks => prevTasks.filter(task => task.TaskId !== taskId));
      toast.success("Task deleted successfully");
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error(error.message || "Failed to delete task");
    }
  };

  if (loading) {
    return (
      <Box>
        <AppBar position="static" color="default" elevation={1}>
          <Toolbar>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/project")}
            >
              Back to Projects
            </Button>
            <Skeleton variant="text" width={200} height={40} sx={{ flexGrow: 1, mx: 2 }} />
            <Skeleton variant="rectangular" width={150} height={40} />
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
          {/* Project Overview Card Skeleton */}
          <Card sx={{ mb: 4, boxShadow: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Skeleton variant="text" width="30%" height={40} sx={{ mb: 3 }} />
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Skeleton variant="text" width="100%" height={60} sx={{ mb: 2 }} />
                  <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
                    {[...Array(3)].map((_, index) => (
                      <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Skeleton variant="circular" width={24} height={24} />
                        <Skeleton variant="text" width={120} height={24} />
                      </Box>
                    ))}
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Paper sx={{ p: 2, textAlign: "center" }}>
                    <Skeleton variant="text" width="60%" height={48} sx={{ mb: 1 }} />
                    <Skeleton variant="text" width="40%" height={24} />
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Module List Skeleton */}
          <ModuleSkeleton />
        </Container>
      </Box>
    );
  }

  if (error)
    return (
      <Container>
        <Alert severity="error">{error}</Alert>
      </Container>
    );

  return (
    <Box>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/project")}
          >
            Back to Projects
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            {project?.ProjectName}
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setEditingModule(null); // reset editing state
              setFormData({ ModuleName: "", Description: "" }); // reset form
              setCreateModuleOpen(true);
            }}
          >
            Create Module
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
        {/* Project Overview Card */}
        <Card sx={{ mb: 4, boxShadow: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h5"
              gutterBottom
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Project Overview
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
                  <strong>Description:</strong> {project.Description}
                </Typography>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CalendarIcon color="action" fontSize="small" />
                    <Typography variant="body2">
                      {new Date(project.StartDate).toLocaleDateString()} -{" "}
                      {new Date(project.EndDate).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <TimeIcon color="action" fontSize="small" />
                    <Typography variant="body2">
                      {project.BudgetedTime} hours
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <PersonIcon color="action" fontSize="small" />
                    <Typography variant="body2">
                      {project.CreatedByName}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper
                  sx={{
                    p: 2,
                    bgcolor: "primary.light",
                    color: "white",
                    textAlign: "center",
                  }}
                >
                  <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                  ₹{project.BudgetedCost}
                  </Typography>
                  <Typography variant="body2">Total Budget</Typography>
                </Paper>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Modules List */}
        <ModuleList
          modules={modules}
          expandedModules={expandedModules}
          getModuleTasks={getModuleTasks}
          getModuleSprints={getModuleSprints}
          getModuleProgress={getModuleProgress}
          handleModuleToggle={handleModuleToggle}
          handleAddTask={handleAddTask}
          handleAddSprint={handleAddSprint}
          handleUpdateSprint={handleUpdateSprint}
          handleDeleteSprint={handleDeleteSprint}
          handleEditModule={handleEditModule}
          handleDeleteModule={handleDeleteModule}
          handleOpenComments={handleOpenComments}
          handleTaskMenuOpen={handleTaskMenuOpen}
          handleSprintMenuOpen={handleSprintMenuOpen}
          getStatusText={getStatusText}
          getStatusColor={getStatusColor}
          tasks={tasks}
          employees={employees}
          sprints={sprints}
          taskTypes={[
            { id: 1, name: 'Task', icon: <TaskIcon color="primary" /> },
            { id: 2, name: 'Bug', icon: <BugReportIcon color="error" /> },
            { id: 3, name: 'Enhancement', icon: <AutoFixHighIcon color="success" /> },
          ]}
          priorities={[
            { id: 1, name: 'Low', color: '#4caf50' },
            { id: 2, name: 'Medium', color: '#2196f3' },
            { id: 3, name: 'High', color: '#ff9800' },
            { id: 4, name: 'Critical', color: '#f44336' },
          ]}
          projectId={id}
          handleUpdateTask={handleUpdateTask}
          handleDeleteTask={handleDeleteTask}
        />
      </Container>

      {/* Create/Edit Module Dialog */}
      <CreateModuleDialog
        open={createModuleOpen}
        onClose={() => {
          setCreateModuleOpen(false);
          setEditingModule(null);
          setFormData({ ModuleName: "", Description: "" });
        }}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSaveModule}
        isEditing={!!editingModule}
      />
    </Box>
  );
};

export default ProjectDetails;
