import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Checkbox,
  Tooltip,
  IconButton,
  TablePagination,
  Stack
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TaskIcon from '@mui/icons-material/Task';
import BugReportIcon from '@mui/icons-material/BugReport';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getEmployeeTasks, updateTaskStatus } from '../../services/employeeTaskService';
import { logout } from '../../redux/authSlice';
import TaskTableSkeleton from '../../components/employee/TaskTableSkeleton';
import { alpha } from '@mui/material/styles';

const EmployeeTaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const data = await getEmployeeTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      if (err.message.includes('Not authorized')) {
        dispatch(logout());
        navigate('/log-in');
        toast.error('Please log in to continue');
      } else {
        setError(err.message);
        toast.error(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      dispatch(logout());
      navigate('/log-in');
      return;
    }
    fetchTasks();
  }, [dispatch, navigate]);

  const handleStatusChange = async (taskId, currentStatusId, targetStatusId) => {
    try {
      if (currentStatusId === 2) {
        toast.error('Task is already completed');
        return;
      }

      if (currentStatusId === 2 && targetStatusId === 1) {
        toast.error('Cannot change status of completed task');
        return;
      }

      const newStatusId = targetStatusId;
      const newStatusName = newStatusId === 1 ? 'In Progress' : 'Completed';
      
      const completedTime = newStatusId === 2 ? new Date().toISOString() : null;

      await updateTaskStatus(taskId, newStatusId, completedTime);

      setTasks(tasks.map(task => 
        task.TaskId === taskId 
          ? { 
              ...task, 
              StatusId: newStatusId, 
              StatusName: newStatusName,
              CompletedTime: completedTime
            }
          : task
      ));

      const event = new CustomEvent('taskStatusChanged', {
        detail: { taskId, newStatusId }
      });
      window.dispatchEvent(event);

      toast.success(`Task status updated to ${newStatusName}`);
    } catch (err) {
      if (err.message.includes('Not authorized')) {
        dispatch(logout());
        navigate('/log-in');
        toast.error('Please log in to continue');
      } else {
        toast.error(err.message);
      }
    }
  };

  const getStatusColor = (statusId) => {
    switch (statusId) {
      case 3: return 'default'; // To Do
      case 1: return 'primary'; // In Progress
      case 2: return 'success'; // Completed
      default: return 'default';
    }
  };

  const calculateDelay = (endTime, completedTime) => {
    if (!completedTime) return 0;
    
    const end = new Date(endTime);
    const completed = new Date(completedTime);
    
    if (completed <= end) return 0;
    
    const diffTime = completed - end;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDelayText = (endTime, completedTime) => {
    if (!completedTime) return null;
    
    const delay = calculateDelay(endTime, completedTime);
    if (delay <= 0) return null;

    return `Delayed by ${delay} ${delay === 1 ? 'day' : 'days'}`;
  };

  const getTaskTypeIcon = (typeId) => {
    switch (typeId) {
      case 1:
        return <TaskIcon color="primary" />;
      case 2:
        return <BugReportIcon color="error" />;
      case 3:
        return <AutoFixHighIcon color="success" />;
      default:
        return <TaskIcon />;
    }
  };

  const getTaskTypeName = (typeId) => {
    switch (typeId) {
      case 1:
        return "Task";
      case 2:
        return "Bug";
      case 3:
        return "Enhancement";
      default:
        return "Unknown";
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return <TaskTableSkeleton />;
  }

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        My Tasks
      </Typography>
      
      <TableContainer 
        component={Paper} 
        elevation={0}
        sx={{ 
          maxWidth: '100%',
          overflowX: 'auto',
          '&::-webkit-scrollbar': {
            height: '8px',
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: alpha('#667eea', 0.1),
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: alpha('#667eea', 0.3),
            borderRadius: '4px',
            '&:hover': {
              background: alpha('#667eea', 0.5),
            },
          },
          '&::-webkit-scrollbar-corner': {
            background: 'transparent',
          },
          scrollBehavior: 'smooth',
          padding: '0 4px',
        }}
      >
        <Table >
          <TableHead>
            <TableRow>
              <TableCell sx={{ position: 'sticky', left: 0, backgroundColor: 'white', zIndex: 1 }}>#</TableCell>
              <TableCell sx={{  position: 'sticky', left: 50, backgroundColor: 'white', zIndex: 1 }}>Type</TableCell>
              <TableCell >Title</TableCell>
              <TableCell >Status</TableCell>
              <TableCell >Start Time</TableCell>
              <TableCell >End Time</TableCell>
              <TableCell >Sprint</TableCell>
              <TableCell >Project</TableCell>
              <TableCell >Module</TableCell>
              <TableCell >Description</TableCell>
              <TableCell sx={{  position: 'sticky', right: 0, backgroundColor: 'white', zIndex: 1 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((task, index) => (
                <TableRow key={task.TaskId}>
                  <TableCell sx={{ position: 'sticky', left: 0, backgroundColor: 'white', zIndex: 1 }}>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell sx={{ position: 'sticky', left: 50, backgroundColor: 'white', zIndex: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {getTaskTypeIcon(task.TypeId)}
                      <Typography variant="body2">
                        {getTaskTypeName(task.TypeId)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{task.TaskTitle}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                      <Chip 
                        label={task.StatusName}
                        color={getStatusColor(task.StatusId)}
                        size="small"
                      />
                      {task.StatusId === 2 && task.CompletedTime && (
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            color: 'error.main',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            fontWeight: 500
                          }}
                        >
                          {getDelayText(task.EndTime, task.CompletedTime)}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>{new Date(task.StartTime).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(task.EndTime).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {task.SprintName}
                    <Typography variant="caption" display="block" color="textSecondary">
                      {new Date(task.SprintStart).toLocaleDateString()} - {new Date(task.SprintEnd).toLocaleDateString()}
                    </Typography>
                  </TableCell>
                  <TableCell>{task.ProjectName}</TableCell>
                  <TableCell>{task.ModuleName}</TableCell>
                  <TableCell>
                    <Typography variant="body2">{task.Description}</Typography>
                  </TableCell>
                  <TableCell sx={{ position: 'sticky', right: 0, backgroundColor: 'white', zIndex: 1 }}>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Tooltip title="Mark as In Progress">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <IconButton
                            size="small"
                            onClick={() => handleStatusChange(task.TaskId, task.StatusId, 1)}
                            disabled={task.StatusId === 2}
                            color={task.StatusId === 1 ? 'primary' : 'default'}
                            sx={{
                              '&.Mui-disabled': {
                                color: task.StatusId === 1 ? 'primary.main' : 'action.disabled'
                              }
                            }}
                          >
                            <PlayArrowIcon />
                          </IconButton>
                          <Typography variant="caption" sx={{ ml: 0.5 }}>
                            In Progress
                          </Typography>
                        </Box>
                      </Tooltip>

                      <Tooltip title="Mark as Completed">
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <IconButton
                            size="small"
                            onClick={() => handleStatusChange(task.TaskId, task.StatusId, 2)}
                            disabled={task.StatusId === 2}
                            color={task.StatusId === 2 ? 'success' : 'default'}
                            sx={{
                              '&.Mui-disabled': {
                                color: task.StatusId === 2 ? 'success.main' : 'action.disabled'
                              }
                            }}
                          >
                            <CheckCircleIcon />
                          </IconButton>
                          <Typography variant="caption" sx={{ ml: 0.5 }}>
                            Completed
                          </Typography>
                        </Box>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={tasks.length}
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
              color: '#667eea',
            },
            '.MuiTablePagination-displayedRows': {
              color: '#64748b',
            },
            '.MuiTablePagination-actions': {
              '.MuiIconButton-root': {
                color: '#64748b',
                '&:hover': {
                  backgroundColor: '#f1f5f9',
                },
                '&.Mui-disabled': {
                  color: '#cbd5e1',
                },
              },
            },
          }}
        />
      </TableContainer>
    </Box>
  );
};

export default EmployeeTaskPage;