import React, { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Card,
  CardContent,
  CardActions,
  Typography,
  Grid,
  IconButton,
  Pagination,
  MenuItem,
  Box,
  Chip,
  Avatar,
  Fade,
  Zoom,
  Skeleton,
  Container,
  InputAdornment,
  Paper,
  Tooltip,
  LinearProgress,
} from "@mui/material";
import { 
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  Schedule as ScheduleIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllProjects, createProject, updateProject, deleteProject } from "../../services/projectService";
import { toast } from "sonner";
import ProjectSkeleton from '../../components/project/ProjectSkeleton';

const ITEMS_PER_PAGE = 9;

// Enhanced status configuration with colors and icons
const statusConfig = {
  completed: { 
    color: "#4caf50", 
    bg: "#e8f5e8", 
    text: "#2e7d32",
    label: "Completed"
  },
  "in progress": { 
    color: "#2196f3", 
    bg: "#e3f2fd", 
    text: "#1565c0",
    label: "In Progress"
  },
  pending: { 
    color: "#ff9800", 
    bg: "#fff3e0", 
    text: "#ef6c00",
    label: "Pending"
  },
  cancelled: { 
    color: "#f44336", 
    bg: "#ffebee", 
    text: "#c62828",
    label: "Cancelled"
  },
  "on hold": { 
    color: "#9c27b0", 
    bg: "#f3e5f5", 
    text: "#7b1fa2",
    label: "On Hold"
  },
};

const getStatusConfig = (status) => {
  return statusConfig[status?.toLowerCase()] || statusConfig.pending;
};

// Enhanced InfoItem component with icons
const InfoItem = ({ label, value, icon }) => (
  <Box sx={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: 1,
    mb: 1.5,
    p: 1,
    borderRadius: 1,
    backgroundColor: 'rgba(0,0,0,0.02)',
    border: '1px solid rgba(0,0,0,0.05)'
  }}>
    <Avatar sx={{ 
      width: 32, 
      height: 32, 
      bgcolor: 'primary.main',
      '& .MuiSvgIcon-root': { fontSize: '1rem' }
    }}>
      {icon}
    </Avatar>
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography
        variant="caption"
        sx={{
          fontWeight: 600,
          fontSize: "0.7rem",
          color: "text.secondary",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          display: "block",
          lineHeight: 1,
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.primary",
          fontWeight: 500,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          mt: 0.5,
        }}
      >
        {value}
      </Typography>
    </Box>
  </Box>
);

const Project = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budgetCost, setBudgetCost] = useState("");
  const [budgetTime, setBudgetTime] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [projects, setProjects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getAllProjects();
      setProjects(data);
    } catch (error) {
      toast.error("Failed to fetch projects");
      console.error("Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    clearForm();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    clearForm();
  };

  const clearForm = () => {
    setEditId(null);
    setProjectName("");
    setDescription("");
    setStatus("");
    setStartDate("");
    setEndDate("");
    setBudgetCost("");
    setBudgetTime("");
  };

  const getStatusValue = (statusText) => {
    switch (statusText?.toLowerCase()) {
      case "completed": return 1;
      case "in progress": return 2;
      case "pending": return 0;
      case "cancelled": return 3;
      case "on hold": return 4;
      default: return 0;
    }
  };

  const getStatusText = (statusValue) => {
    switch (statusValue) {
      case 1: return "Completed";
      case 2: return "In Progress";
      case 0: return "Pending";
      case 3: return "Cancelled";
      case 4: return "On Hold";
      default: return "Pending";
    }
  };

  const handleSave = async () => {
    try {
      const payload = {
        ProjectName: projectName,
        Description: description,
        StartDate: startDate,
        EndDate: endDate,
        BudgetedCost: parseFloat(budgetCost) || 0,
        BudgetedTime: parseFloat(budgetTime) || 0,
        CreatedBy: user.id,
        Status: getStatusValue(status)
      };

      if (editId) {
        await updateProject(editId, payload);
        toast.success("Project updated successfully");
      } else {
        await createProject(payload);
        toast.success("Project created successfully");
      }

      await fetchProjects();
      handleClose();
    } catch (error) {
      toast.error(error.message || "Failed to save project");
      console.error("Error saving project:", error);
    }
  };

  const handleEdit = (project) => {
    setEditId(project.ProjectId);
    setProjectName(project.ProjectName);
    setDescription(project.Description);
    setStatus(getStatusText(project.Status));
    setStartDate(project.StartDate);
    setEndDate(project.EndDate);
    setBudgetCost(project.BudgetedCost?.toString());
    setBudgetTime(project.BudgetedTime?.toString());
    setOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      toast.success("Project deleted successfully");
      await fetchProjects();
    } catch (error) {
      toast.error("Failed to delete project");
      console.error("Error deleting project:", error);
    }
  };

  const handlePageChange = (_, page) => {
    setCurrentPage(page);
  };

  // Filter and search projects
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.ProjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.Description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || 
                         getStatusText(project.Status).toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const statusOptions = ["Pending", "In Progress", "Completed", "Cancelled", "On Hold"];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section with Gradient Background */}
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          p: 4,
          borderRadius: 3,
          mb: 4,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.1"%3E%3Cpath d="m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            zIndex: 0,
          }
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Project Management
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400 }}>
            Organize and track your projects efficiently
          </Typography>
        </Box>
      </Paper>

      {/* Search and Filter Section */}
      <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                sx: { borderRadius: 2 }
              }}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Filter by Status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <FilterIcon color="action" />
                  </InputAdornment>
                ),
              }}
              variant="outlined"
            >
              <MenuItem value="all">All Projects</MenuItem>
              {statusOptions.map((option) => (
                <MenuItem key={option} value={option.toLowerCase()}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<AddIcon />}
              onClick={handleOpen}
              sx={{
                height: 56,
                textTransform: "none",
                borderRadius: 2,
                background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
                fontWeight: 600,
                fontSize: '1rem',
                boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease'
              }}
            >
              Add Project
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Loading State */}
      {loading && <ProjectSkeleton />}

      {/* Empty State */}
      {!loading && filteredProjects.length === 0 && (
        <Fade in timeout={600}>
          <Paper
            elevation={0}
            sx={{
              textAlign: "center",
              py: 8,
              px: 4,
              backgroundColor: "grey.50",
              borderRadius: 3,
              border: "2px dashed",
              borderColor: "grey.300",
            }}
          >
            <Box sx={{ mb: 3 }}>
              <Avatar sx={{ 
                width: 80, 
                height: 80, 
                bgcolor: 'primary.main', 
                mx: 'auto',
                mb: 2
              }}>
                <AddIcon sx={{ fontSize: 40 }} />
              </Avatar>
            </Box>
            <Typography variant="h5" sx={{ color: "text.primary", mb: 2, fontWeight: 600 }}>
              {projects.length === 0 ? "No projects yet" : "No projects found"}
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, maxWidth: 400, mx: 'auto' }}>
              {projects.length === 0 
                ? "Get started by creating your first project and begin organizing your work"
                : "Try adjusting your search or filter criteria"
              }
            </Typography>
            {projects.length === 0 && (
              <Button
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                onClick={handleOpen}
                sx={{ 
                  textTransform: "none",
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
                }}
              >
                Create Your First Project
              </Button>
            )}
          </Paper>
        </Fade>
      )}

      {/* Project Cards */}
      {!loading && filteredProjects.length > 0 && (
        <Grid container spacing={3}>
          {paginatedProjects.map((project, index) => {
            const statusConf = getStatusConfig(getStatusText(project.Status));
            return (
              <Grid item xs={12} sm={6} lg={4} key={project.ProjectId}>
                <Zoom in timeout={300 + index * 100}>
                  <Card
                    sx={{
                      height: 420,
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: 3,
                      boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      overflow: "hidden",
                      backgroundColor: "#fff",
                      border: '1px solid rgba(0,0,0,0.05)',
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                        '& .project-actions': {
                          opacity: 1,
                          transform: 'translateY(0)',
                        }
                      },
                    }}
                  >
                    {/* Status Bar */}
                    <LinearProgress
                      variant="determinate"
                      value={100}
                      sx={{
                        height: 6,
                        backgroundColor: 'rgba(0,0,0,0.05)',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: statusConf.color,
                        }
                      }}
                    />

                    {/* Floating Action Buttons */}
                    <Box
                      className="project-actions"
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        display: "flex",
                        gap: 1,
                        opacity: 0,
                        transform: 'translateY(-10px)',
                        transition: 'all 0.3s ease',
                        zIndex: 2,
                      }}
                    >
                      <Tooltip title="Edit Project">
                        <IconButton
                          size="small"
                          onClick={() => handleEdit(project)}
                          sx={{
                            bgcolor: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(10px)",
                            color: "primary.main",
                            width: 36,
                            height: 36,
                            "&:hover": {
                              bgcolor: "primary.main",
                              color: "white",
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.2s ease"
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Project">
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(project.ProjectId)}
                          sx={{
                            bgcolor: "rgba(255,255,255,0.9)",
                            backdropFilter: "blur(10px)",
                            color: "error.main",
                            width: 36,
                            height: 36,
                            "&:hover": {
                              bgcolor: "error.main",
                              color: "white",
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.2s ease"
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <CardContent sx={{ p: 3, pb: 2, flex: 1 }}>
                      {/* Status Chip */}
                      <Box sx={{ mb: 2 }}>
                        <Chip
                          label={getStatusText(project.Status)}
                          size="small"
                          sx={{
                            bgcolor: statusConf.bg,
                            color: statusConf.text,
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            border: `1px solid ${statusConf.color}20`,
                          }}
                        />
                      </Box>

                      {/* Project Title */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: "text.primary",
                          fontSize: "1.25rem",
                          mb: 1.5,
                          lineHeight: 1.3,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {project.ProjectName}
                      </Typography>

                      {/* Description */}
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 3,
                          lineHeight: 1.6,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          minHeight: '4.8rem',
                        }}
                      >
                        {project.Description}
                      </Typography>

                      {/* Project Details Grid */}
                      <Box sx={{ mt: 'auto' }}>
                        <Grid container spacing={1}>
                          <Grid item xs={6}>
                            <InfoItem 
                              label="Budget" 
                              value={`₹${project.BudgetedCost?.toLocaleString()}`}
                              icon={<MoneyIcon />}
                            />
                          </Grid>
                          <Grid item xs={6}>
                            <InfoItem 
                              label="Duration" 
                              value={`${project.BudgetedTime}h`}
                              icon={<ScheduleIcon />}
                            />
                          </Grid>
                          <Grid item xs={6}>
                            <InfoItem 
                              label="Start Date" 
                              value={new Date(project.StartDate).toLocaleDateString()}
                              icon={<CalendarIcon />}
                            />
                          </Grid>
                          <Grid item xs={6}>
                            <InfoItem 
                              label="End Date" 
                              value={new Date(project.EndDate).toLocaleDateString()}
                              icon={<CalendarIcon />}
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    </CardContent>

                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<ViewIcon />}
                        onClick={() => navigate(`/project/${project.ProjectId}`)}
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          borderRadius: 2,
                          py: 1,
                          borderColor: 'primary.main',
                          color: 'primary.main',
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: 'white',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                          },
                          transition: 'all 0.2s ease'
                        }}
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Zoom>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Pagination */}
      {filteredProjects.length > ITEMS_PER_PAGE && (
        <Box sx={{ mt: 6, display: "flex", justifyContent: "center" }}>
          <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
            <Pagination
              count={Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="large"
              sx={{
                "& .MuiPaginationItem-root": {
                  fontWeight: 600,
                  fontSize: '1rem',
                },
              }}
            />
          </Paper>
        </Box>
      )}

      {/* Enhanced Modal Form */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: "0 24px 70px rgba(0,0,0,0.22)",
          },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            fontWeight: 700,
            fontSize: "1.5rem",
            py: 3,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 1,
              background: 'rgba(255,255,255,0.2)',
            }
          }}
        >
          {editId ? "✏️ Edit Project" : "➕ Create New Project"}
        </DialogTitle>
        <DialogContent sx={{ p: 4, backgroundColor: '#fafafa' }}>
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField
                label="Project Name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Description"
                multiline
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
            <Box sx={{ width: 150 }}>
              <TextField
                select
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              >
                {statusOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box 
                        sx={{ 
                          width: 12, 
                          height: 12, 
                          borderRadius: '50%', 
                          bgcolor: getStatusConfig(option).color 
                        }} 
                      />
                      {option}
                      </Box>
                  </MenuItem>
                ))}
              </TextField>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Budget Cost"
                type="number"
                value={budgetCost}
                onChange={(e) => setBudgetCost(e.target.value)}
                fullWidth
                variant="outlined"
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="End Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                fullWidth
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Budget Time (hours)"
                type="number"
                value={budgetTime}
                onChange={(e) => setBudgetTime(e.target.value)}
                fullWidth
                variant="outlined"
                InputProps={{
                  endAdornment: <InputAdornment position="end">hours</InputAdornment>,
                }}
                sx={{ 
                  '& .MuiOutlinedInput-root': { 
                    borderRadius: 2,
                    backgroundColor: 'white'
                  } 
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2, backgroundColor: '#fafafa' }}>
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1,
              borderRadius: 2,
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              px: 4,
              py: 1,
              borderRadius: 2,
              background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
              "&:hover": {
                boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease'
            }}
          >
            {editId ? "Update Project" : "Create Project"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Project;