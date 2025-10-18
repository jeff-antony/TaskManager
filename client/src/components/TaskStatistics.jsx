import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  CircularProgress,
  useTheme,
  alpha
} from '@mui/material';
import {
  Assignment as TaskIcon,
  CheckCircle as CompletedIcon,
  PlayCircle as InProgressIcon,
  Schedule as TodoIcon
} from '@mui/icons-material';
import { getTaskStatistics } from '../services/taskService';

const TaskStatistics = () => {
  const theme = useTheme();
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const data = await getTaskStatistics();
      setStatistics(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch task statistics');
      console.error('Error fetching task statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return theme.palette.success.main;
      case 'in progress':
        return theme.palette.warning.main;
      case 'todo':
        return theme.palette.info.main;
      default:
        return theme.palette.grey[500];
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return theme.palette.error.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            bgcolor: alpha(theme.palette.primary.main, 0.1),
            borderRadius: 2
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <TaskIcon color="primary" />
                <Box>
                  <Typography variant="h6" color="text.secondary">
                    Total Tasks
                  </Typography>
                  <Typography variant="h4">
                    {statistics?.totalTasks || 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            bgcolor: alpha(theme.palette.success.main, 0.1),
            borderRadius: 2
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <CompletedIcon color="success" />
                <Box>
                  <Typography variant="h6" color="text.secondary">
                    Completed
                  </Typography>
                  <Typography variant="h4">
                    {statistics?.completedTasks || 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            borderRadius: 2
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <InProgressIcon color="warning" />
                <Box>
                  <Typography variant="h6" color="text.secondary">
                    In Progress
                  </Typography>
                  <Typography variant="h4">
                    {statistics?.inProgressTasks || 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            bgcolor: alpha(theme.palette.info.main, 0.1),
            borderRadius: 2
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <TodoIcon color="info" />
                <Box>
                  <Typography variant="h6" color="text.secondary">
                    To Do
                  </Typography>
                  <Typography variant="h4">
                    {statistics?.todoTasks || 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Task Details Table */}
      <Card sx={{ borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Task Details
          </Typography>
          <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Task Title</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {statistics?.taskDetails.map((task) => (
                  <TableRow key={task.TaskId}>
                    <TableCell>{task.TaskTitle}</TableCell>
                    <TableCell>
                      <Chip
                        label={task.Priority}
                        size="small"
                        sx={{
                          bgcolor: getPriorityColor(task.Priority),
                          color: 'white'
                        }}
                      />
                    </TableCell>
                    <TableCell>{task.AssignedToName}</TableCell>
                    <TableCell>
                      {new Date(task.CreatedAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={task.Status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(task.Status),
                          color: 'white'
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TaskStatistics; 