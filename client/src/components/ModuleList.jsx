import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Button,
  Card,
  Stack,
  LinearProgress,
  Collapse,
  CardContent,
  Grid,
  Chip,
  Avatar,
  Menu,
  MenuItem,
  Paper,
  Divider,
  Fade,
  Zoom,
  useTheme,
  alpha,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  Add as AddIcon,
  Task as TaskIcon,
  DirectionsRun as SprintIcon,
  MoreVert as MoreVertIcon,
  AccountCircle as AccountCircleIcon,
  Schedule as ScheduleIcon,
  CalendarToday as CalendarIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
} from "@mui/icons-material";
import CreateTask from "./CreateTask";
import CreateSprint from "./CreateSprint";
import ModuleSkeleton from "./module/ModuleSkeleton";
import { toast } from "sonner";
import { deleteTask } from '../services/taskService';

const ModuleList = ({
  modules,
  expandedModules,
  getModuleTasks,
  getModuleSprints,
  getModuleProgress,
  handleModuleToggle,
  handleAddTask,
  handleUpdateTask,
  handleAddSprint,
  handleUpdateSprint,
  handleDeleteSprint,
  handleEditModule,
  handleDeleteModule,
  handleOpenComments,
  handleTaskMenuOpen: propHandleTaskMenuOpen,
  handleSprintMenuOpen: propHandleSprintMenuOpen,
  getStatusText,
  getStatusColor,
  tasks,
  employees,
  sprints,
  taskTypes,
  priorities,
  projectId,
  loading = false,
  setTasks,
  handleDeleteTask: propHandleDeleteTask,
}) => {
  const theme = useTheme();
  const [openTaskModal, setOpenTaskModal] = useState(false);
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [openSprintModal, setOpenSprintModal] = useState(false);
  const [editingSprint, setEditingSprint] = useState(null);
  const [sprintMenuAnchor, setSprintMenuAnchor] = useState(null);
  const [selectedSprintId, setSelectedSprintId] = useState(null);
  const [taskMenuAnchor, setTaskMenuAnchor] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");

  const handleOpenTaskModal = (moduleId) => {
    setSelectedModuleId(moduleId);
    setOpenTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setOpenTaskModal(false);
    setSelectedModuleId(null);
  };

  const handleOpenSprintModal = (moduleId) => {
    setSelectedModuleId(moduleId);
    setOpenSprintModal(true);
  };

  const handleCloseSprintModal = () => {
    setOpenSprintModal(false);
    setSelectedModuleId(null);
  };

  const getModuleSprintsForTask = () => {
    if (!selectedModuleId) return [];
    return sprints.filter((sprint) => sprint.ModuleId === selectedModuleId);
  };

  const handleTaskMenuOpen = (event, taskId) => {
    event.stopPropagation();
    setTaskMenuAnchor(event.currentTarget);
    setSelectedTaskId(taskId);
  };

  const handleTaskMenuClose = () => {
    setTaskMenuAnchor(null);
    setSelectedTaskId(null);
  };

  const handleEditTask = (taskId) => {
    const task = tasks.find((t) => t.TaskId === taskId);
    if (task) {
      setEditingTask(task);
      setSelectedModuleId(task.ModuleId);
      setOpenTaskModal(true);
    }
    handleTaskMenuClose();
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await propHandleDeleteTask(taskId);
      } catch (error) {
        console.error("Error deleting task:", error);
        toast.error(error.message || "Failed to delete task");
      }
    }
    handleTaskMenuClose();
  };

  const handleTaskCreated = async (taskData) => {
    try {
      if (editingTask) {
        // Update existing task
        await handleUpdateTask(editingTask.TaskId, {
          ...taskData,
          TaskId: editingTask.TaskId // Ensure we keep the original TaskId
        });
        toast.success("Task updated successfully");
      } else {
        // Create new task
        await handleAddTask(taskData);
        toast.success("Task created successfully");
      }
      handleCloseTaskModal();
      setEditingTask(null); // Reset editing state
    } catch (error) {
      console.error("Error handling task:", error);
      toast.error(error.message || "Failed to save task");
    }
  };

  const handleSprintMenuOpen = (event, sprintId) => {
    event.stopPropagation();
    setSprintMenuAnchor(event.currentTarget);
    setSelectedSprintId(sprintId);
  };

  const handleSprintMenuClose = () => {
    setSprintMenuAnchor(null);
    setSelectedSprintId(null);
  };

  const handleEditSprint = (sprintId) => {
    const sprint = sprints.find((s) => s.SprintId === sprintId);
    if (sprint) {
      setSelectedModuleId(sprint.ModuleId);
      setEditingSprint(sprint);
      setOpenSprintModal(true);
    }
    handleSprintMenuClose();
  };

  const handleDeleteSprintClick = (sprintId) => {
    try {
      handleDeleteSprint(sprintId);
      toast.success("Sprint deleted successfully");
    } catch (error) {
      console.error("Error deleting sprint:", error);
      toast.error("Failed to delete sprint");
    }
    handleSprintMenuClose();
  };

  const handleSprintCreated = async (sprintData) => {
    try {
      if (editingSprint) {
        // Update existing sprint
        await handleUpdateSprint(editingSprint.SprintId, {
          ...sprintData,
          SprintId: editingSprint.SprintId // Ensure we keep the original SprintId
        });
        toast.success("Sprint updated successfully");
      } else {
        // Create new sprint
        await handleAddSprint(sprintData);
        toast.success("Sprint created successfully");
      }
      handleCloseSprintModal();
      setEditingSprint(null); // Reset editing state
    } catch (error) {
      console.error("Error handling sprint:", error);
      toast.error(error.message || "Failed to save sprint");
    }
  };

  const getTaskTypeIcon = (typeId) => {
    const type = taskTypes.find((t) => t.id === typeId);
    return type ? type.icon : <TaskIcon sx={{ color: theme.palette.primary.main }} />;
  };

  const getPriorityChip = (priorityId) => {
    const priority = priorities.find((p) => p.id === priorityId);
    return priority ? (
      <Chip
        label={priority.name}
        size="small"
        variant="outlined"
        sx={{
          bgcolor: priority.color,
        }}
      />
    ) : null;
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Filter tasks based on search query
  const filteredTasks = (tasks) => {
    if (!searchQuery) return tasks;
    return tasks.filter(task => 
      task.TaskTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.Description && task.Description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setPage(0); // Reset to first page when searching
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setPage(0);
  };

  useEffect(() => {
    // Any other necessary effects
  }, [tasks]);

  if (loading) {
    return <ModuleSkeleton />;
  }

  return (
    <>
      {/* Header Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
          borderRadius: 3,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <AssignmentIcon sx={{ fontSize: 32, color: theme.palette.primary.main }} />
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Project Modules
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
              {modules.length} modules • Manage your project structure
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modules List */}
      <Stack spacing={3}>
        {modules.map((module, index) => {
          const isExpanded = expandedModules[module.ModuleId];
          const moduleTasks = getModuleTasks(module.ModuleId) ?? [];
          const moduleSprints = getModuleSprints(module.ModuleId) ?? [];
          const progress = getModuleProgress(module.ModuleId);

          return (
            <Zoom in={true} style={{ transitionDelay: `${index * 50}ms` }} key={module.ModuleId}>
              <Card
                sx={{
                  borderRadius: 4,
                  overflow: "hidden",
                  boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.1)}`,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 16px 48px ${alpha(theme.palette.primary.main, 0.15)}`,
                  },
                }}
              >
                {/* Module Header */}
                <Paper
                  elevation={0}
                  sx={{
                    background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.15)} 100%)`,
                    borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  }}
                >
                  <Box sx={{ p: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                      <IconButton
                        onClick={() => handleModuleToggle(module.ModuleId)}
                        sx={{
                          color: theme.palette.primary.main,
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.2) },
                          transition: "all 0.2s",
                        }}
                      >
                        {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      </IconButton>
                      
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography 
                          variant="h5" 
                          sx={{ 
                            fontWeight: 700, 
                            mb: 0.5,
                            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          {module.ModuleName}
                        </Typography>
                      </Box>

                      {/* Action Buttons */}
                      <Fade in={isExpanded}>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<AddIcon />}
                            onClick={() => handleOpenTaskModal(module.ModuleId)}
                            sx={{
                              bgcolor: alpha("#fffff", 0.2),
                              color: "#fffff",
                              "&:hover": { bgcolor: alpha("#fffff", 0.3) },
                              backdropFilter: "blur(10px)",
                              fontWeight: 600,
                            }}
                          >
                            Task
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<AddIcon />}
                            onClick={() => handleOpenSprintModal(module.ModuleId)}
                            sx={{
                              bgcolor: alpha(theme.palette.success.main, 0.9),
                              color: "#fffff",
                              "&:hover": { bgcolor: theme.palette.success.dark },
                              fontWeight: 600,
                            }}
                          >
                            Sprint
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleEditModule(module)}
                            sx={{
                              bgcolor: theme.palette.warning.main,
                              color: "#fffff",
                              "&:hover": {
                                bgcolor: theme.palette.warning.dark,
                              },
                              fontWeight: 600,
                            }}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handleDeleteModule(module.ModuleId)}
                            sx={{
                              bgcolor: theme.palette.error.main,
                              color: "#fffff",
                              "&:hover": {
                                bgcolor: theme.palette.error.dark,
                              },
                              fontWeight: 600,
                            }}
                          >
                            Delete
                          </Button>
                        </Box>
                      </Fade>
                    </Box>

                    {/* Module Stats */}
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={4}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <TaskIcon sx={{ fontSize: 20 }} />
                          <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            {moduleTasks.length} Tasks
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <SprintIcon sx={{ fontSize: 20 }} />
                          <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            {moduleSprints.length} Sprints
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                          <TrendingUpIcon sx={{ fontSize: 20 }} />
                          <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center", gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={progress}
                              sx={{
                                flexGrow: 1,
                                height: 8,
                                borderRadius: 4,
                                bgcolor: alpha("#fffff", 0.2),
                                "& .MuiLinearProgress-bar": {
                                  bgcolor: theme.palette.success.light,
                                  borderRadius: 4,
                                },
                              }}
                            />
                            <Typography variant="body2" sx={{ minWidth: 35, fontWeight: 600 }}>
                              {Math.round(progress)}%
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </Paper>

                {/* Module Content */}
                <Collapse in={isExpanded}>
                  <CardContent sx={{ p: 0 }}>
                    {/* Description */}
                    {module.Description && (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          bgcolor: alpha(theme.palette.primary.main, 0.02),
                          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        }}
                      >
                        <Typography
                          variant="body1"
                          sx={{
                            fontStyle: "italic",
                            color: "text.secondary",
                            lineHeight: 1.6,
                          }}
                        >
                          {module.Description}
                        </Typography>
                      </Paper>
                    )}

                    <Box sx={{ p: 3 }}>
                      {/* Tasks Section */}
                      {moduleTasks.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              mb: 3,
                              pb: 2,
                              borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                            }}
                          >
                            <Paper
                              elevation={0}
                              sx={{
                                p: 1,
                                borderRadius: 2,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                              }}
                            >
                              <TaskIcon sx={{ color: theme.palette.primary.main }} />
                            </Paper>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              Tasks ({moduleTasks.length})
                            </Typography>
                          </Box>

                          {/* Search Field */}
                          <Box sx={{ mb: 2 }}>
                            <TextField
                              fullWidth
                              variant="outlined"
                              placeholder="Search tasks by name or description..."
                              value={searchQuery}
                              onChange={handleSearchChange}
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: 2,
                                  bgcolor: 'background.paper',
                                  '&:hover': {
                                    '& > fieldset': {
                                      borderColor: theme.palette.primary.main,
                                    },
                                  },
                                  '&.Mui-focused': {
                                    '& > fieldset': {
                                      borderColor: theme.palette.primary.main,
                                    },
                                  },
                                },
                              }}
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <SearchIcon sx={{ color: 'text.secondary' }} />
                                  </InputAdornment>
                                ),
                                endAdornment: searchQuery && (
                                  <InputAdornment position="end">
                                    <IconButton
                                      size="small"
                                      onClick={handleClearSearch}
                                      sx={{
                                        color: 'text.secondary',
                                        '&:hover': {
                                          color: theme.palette.primary.main,
                                        },
                                      }}
                                    >
                                      <ClearIcon />
                                    </IconButton>
                                  </InputAdornment>
                                ),
                              }}
                            />
                          </Box>

                          <TableContainer 
                            component={Paper} 
                            elevation={0} 
                            sx={{ 
                              borderRadius: 2,
                              maxWidth: '100%',
                              overflowX: 'auto',
                              '&::-webkit-scrollbar': {
                                height: '8px',
                                width: '8px',
                              },
                              '&::-webkit-scrollbar-track': {
                                background: alpha(theme.palette.primary.main, 0.1),
                                borderRadius: '4px',
                              },
                              '&::-webkit-scrollbar-thumb': {
                                background: alpha(theme.palette.primary.main, 0.3),
                                borderRadius: '4px',
                                '&:hover': {
                                  background: alpha(theme.palette.primary.main, 0.5),
                                },
                              },
                              '&::-webkit-scrollbar-corner': {
                                background: 'transparent',
                              },
                              scrollBehavior: 'smooth',
                              padding: '0 4px',
                            }}
                          >
                            <Table sx={{ minWidth: 1000 }}>
                              <TableHead>
                                <TableRow>
                                  <TableCell sx={{ minWidth: 250, position: 'sticky', left: 0, backgroundColor: 'white', zIndex: 1 }}>Title</TableCell>
                                  <TableCell sx={{ minWidth: 100, position: 'sticky', left: 250, backgroundColor: 'white', zIndex: 1 }}>Status</TableCell>
                                  <TableCell sx={{ minWidth: 100 }}>Type</TableCell>
                                  <TableCell sx={{ minWidth: 100 }}>Priority</TableCell>
                                  <TableCell sx={{ minWidth: 120 }}>Estimated Time</TableCell>
                                  <TableCell sx={{ minWidth: 150 }}>Assigned To</TableCell>
                                  <TableCell sx={{ minWidth: 120 }}>Sprint</TableCell>
                                  <TableCell sx={{ minWidth: 80, position: 'sticky', right: 0, backgroundColor: 'white', zIndex: 1 }}>Actions</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {filteredTasks(moduleTasks)
                                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                  .map((task) => (
                                    <TableRow
                                      key={task.TaskId}
                                      hover
                                      onClick={() => handleOpenComments("task", task.TaskId)}
                                      sx={{
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                        "&:hover": {
                                          bgcolor: alpha(theme.palette.primary.main, 0.04),
                                        },
                                      }}
                                    >
                                      <TableCell sx={{ position: 'sticky', left: 0, backgroundColor: 'white', zIndex: 1 }}>
                                        <Box>
                                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                            {task.TaskTitle}
                                          </Typography>
                                          {task.Description && (
                                            <Typography variant="caption" color="text.secondary" display="block">
                                              {task.Description}
                                            </Typography>
                                          )}
                                        </Box>
                                      </TableCell>
                                      <TableCell sx={{ position: 'sticky', left: 250, backgroundColor: 'white', zIndex: 1 }}>
                                        <Chip
                                          label={getStatusText(task.StatusId || task.Status)}
                                          size="small"
                                          sx={{
                                            bgcolor: getStatusColor(task.StatusId || task.Status),
                                            color: "#fffff",
                                            fontSize: "0.7rem",
                                            fontWeight: 600,
                                          }}
                                        />
                                      </TableCell>
                                      <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                          {getTaskTypeIcon(task.TypeId)}
                                        </Box>
                                      </TableCell>
                                      <TableCell>{getPriorityChip(task.PriorityId)}</TableCell>
                                      <TableCell>
                                        {task.EstimatedTime && (
                                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                            <ScheduleIcon fontSize="small" sx={{ color: "text.secondary" }} />
                                            <Typography variant="body2" color="text.secondary">
                                              {task.EstimatedTime}h
                                            </Typography>
                                          </Box>
                                        )}
                                      </TableCell>
                                      <TableCell>
                                        {task.AssignedToName && (
                                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <Avatar
                                              sx={{
                                                width: 24,
                                                height: 24,
                                                fontSize: "0.8rem",
                                                bgcolor: theme.palette.primary.main,
                                              }}
                                            >
                                              {task.AssignedToName?.charAt(0)}
                                            </Avatar>
                                            <Typography variant="body2">{task.AssignedToName}</Typography>
                                          </Box>
                                        )}
                                      </TableCell>
                                      <TableCell>
                                        {task.SprintName && (
                                          <Chip
                                            icon={<SprintIcon />}
                                            label={task.SprintName}
                                            size="small"
                                            variant="outlined"
                                            sx={{
                                              borderColor: theme.palette.success.main,
                                              color: theme.palette.success.main,
                                              "& .MuiChip-icon": {
                                                color: theme.palette.success.main,
                                              },
                                            }}
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell sx={{ position: 'sticky', right: 0, backgroundColor: 'white', zIndex: 1 }}>
                                        <IconButton
                                          size="small"
                                          onClick={(e) => handleTaskMenuOpen(e, task.TaskId)}
                                          sx={{
                                            bgcolor: alpha(theme.palette.action.hover, 0.1),
                                            "&:hover": {
                                              bgcolor: alpha(theme.palette.action.hover, 0.2),
                                            },
                                          }}
                                        >
                                          <MoreVertIcon fontSize="small" />
                                        </IconButton>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                              </TableBody>
                            </Table>
                            <TablePagination
                              rowsPerPageOptions={[5, 10, 25]}
                              component="div"
                              count={filteredTasks(moduleTasks).length}
                              rowsPerPage={rowsPerPage}
                              page={page}
                              onPageChange={handleChangePage}
                              onRowsPerPageChange={handleChangeRowsPerPage}
                              sx={{
                                '.MuiTablePagination-select': {
                                  borderRadius: '8px',
                                  padding: '4px 8px',
                                },
                                '.MuiTablePagination-selectIcon': {
                                  color: theme.palette.primary.main,
                                },
                                '.MuiTablePagination-displayedRows': {
                                  color: 'text.secondary',
                                },
                                '.MuiTablePagination-actions': {
                                  '.MuiIconButton-root': {
                                    color: 'text.secondary',
                                    '&:hover': {
                                      backgroundColor: alpha(theme.palette.primary.main, 0.04),
                                    },
                                    '&.Mui-disabled': {
                                      color: alpha(theme.palette.text.secondary, 0.4),
                                    },
                                  },
                                },
                              }}
                            />
                          </TableContainer>
                        </Box>
                      )}

                      {/* Sprints Section */}
                      {moduleSprints.length > 0 && (
                        <Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              mb: 3,
                              pb: 2,
                              borderBottom: `2px solid ${alpha(theme.palette.success.main, 0.1)}`,
                            }}
                          >
                            <Paper
                              elevation={0}
                              sx={{
                                p: 1,
                                borderRadius: 2,
                                bgcolor: alpha(theme.palette.success.main, 0.1),
                              }}
                            >
                              <SprintIcon sx={{ color: theme.palette.success.main }} />
                            </Paper>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              Sprints ({moduleSprints.length})
                            </Typography>
                          </Box>

                          <Grid container spacing={2}>
                            {moduleSprints.map((sprint) => (
                              <Grid item xs={12} lg={6} key={sprint.SprintId}>
                                <Card
                                  variant="outlined"
                                  sx={{
                                    p: 2.5,
                                    cursor: "pointer",
                                    borderRadius: 3,
                                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                                    bgcolor: "background.paper",
                                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                      transform: "translateY(-2px)",
                                      boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.1)}`,
                                      borderColor: theme.palette.primary.main,
                                    },
                                  }}
                                  onClick={() => handleOpenComments("sprint", sprint.SprintId)}
                                >
                                  {/* Sprint Header */}
                                  <Box
                                    sx={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "flex-start",
                                      mb: 2,
                                    }}
                                  >
                                    <Typography
                                      variant="h6"
                                      sx={{
                                        fontWeight: 600,
                                        flexGrow: 1,
                                        color: theme.palette.primary.main,
                                      }}
                                    >
                                      {sprint.SprintName}
                                    </Typography>
                                    <IconButton
                                      size="small"
                                      onClick={(e) => handleSprintMenuOpen(e, sprint.SprintId)}
                                      sx={{
                                        bgcolor: alpha(theme.palette.action.hover, 0.1),
                                        "&:hover": { 
                                          bgcolor: alpha(theme.palette.action.hover, 0.2),
                                        },
                                      }}
                                    >
                                      <MoreVertIcon fontSize="small" />
                                    </IconButton>
                                  </Box>

                                  {/* Sprint Description */}
                                  {sprint.Description && (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                      sx={{ mb: 2, lineHeight: 1.5 }}
                                    >
                                      {sprint.Description}
                                    </Typography>
                                  )}

                                  {/* Sprint Dates */}
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 1,
                                      mb: 2,
                                      p: 1.5,
                                      bgcolor: alpha(theme.palette.primary.main, 0.05),
                                      borderRadius: 2,
                                    }}
                                  >
                                    <CalendarIcon
                                      fontSize="small"
                                      sx={{ color: theme.palette.primary.main }}
                                    />
                                    <Typography
                                      variant="body2"
                                      sx={{ color: theme.palette.primary.main, fontWeight: 500 }}
                                    >
                                      {new Date(sprint.StartDate).toLocaleDateString()} -{" "}
                                      {new Date(sprint.EndDate).toLocaleDateString()}
                                    </Typography>
                                  </Box>

                                  {/* Related Tasks Count */}
                                  {tasks &&
                                    tasks.filter((t) => t.SprintId === sprint.SprintId).length >
                                      0 && (
                                      <Chip
                                        label={`${
                                          tasks.filter((t) => t.SprintId === sprint.SprintId)
                                            .length
                                        } related tasks`}
                                        size="small"
                                        sx={{
                                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                                          color: theme.palette.primary.main,
                                          fontWeight: 500,
                                        }}
                                      />
                                    )}
                                </Card>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      )}
                    </Box>
                  </CardContent>
                </Collapse>
              </Card>
            </Zoom>
          );
        })}
      </Stack>

      {/* Modals and Menus */}
      <CreateTask
        open={openTaskModal}
        onClose={() => {
          handleCloseTaskModal();
          setEditingTask(null);
        }}
        selectedModule={selectedModuleId}
        projectId={projectId}
        onCreate={handleTaskCreated}
        employees={employees}
        sprints={sprints}
        taskTypes={taskTypes}
        priorities={priorities}
        selectedTask={editingTask}
      />

      {selectedModuleId && (
        <CreateSprint
          open={openSprintModal}
          onClose={handleCloseSprintModal}
          moduleId={selectedModuleId}
          onCreate={handleSprintCreated}
          sprint={editingSprint}
        />
      )}

      {/* Sprint Context Menu */}
      <Menu
        anchorEl={sprintMenuAnchor}
        open={Boolean(sprintMenuAnchor)}
        onClose={handleSprintMenuClose}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.1)}`,
          },
        }}
      >
        <MenuItem
          onClick={() => handleEditSprint(selectedSprintId)}
          sx={{ gap: 1, py: 1.5 }}
        >
          Edit Sprint
        </MenuItem>
        <MenuItem
          onClick={() => handleDeleteSprintClick(selectedSprintId)}
          sx={{ gap: 1, py: 1.5, color: theme.palette.error.main }}
        >
          Delete Sprint
        </MenuItem>
      </Menu>

      {/* Task Context Menu */}
      <Menu
        anchorEl={taskMenuAnchor}
        open={Boolean(taskMenuAnchor)}
        onClose={handleTaskMenuClose}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.1)}`,
          },
        }}
      >
        <MenuItem onClick={() => handleEditTask(selectedTaskId)} sx={{ gap: 1, py: 1.5 }}>
          Edit Task
        </MenuItem>
        <MenuItem
          onClick={() => handleDeleteTask(selectedTaskId)}
          sx={{ gap: 1, py: 1.5, color: theme.palette.error.main }}
        >
          Delete Task
        </MenuItem>
      </Menu>
    </>
  );
};

export default ModuleList;