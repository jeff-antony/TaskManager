import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Paper,
  CircularProgress,
  TextField,
  Stack,
  Grid,
  Card,
  CardContent,
  IconButton,
  Fade,
  Zoom,
  Tooltip,
  LinearProgress,
  MenuItem,
  Container,
  useTheme,
  alpha,
  TablePagination,
  Skeleton
} from "@mui/material";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  ChartTooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);

// Material UI Icons
import {
  Assignment as TaskIcon,
  CheckCircleOutline as CompletedIcon,
  TrendingUp as InProgressIcon,
  AccessTime as TodoIcon,
  FiberManualRecord as DotIcon,
  ArrowUpward as ArrowUpIcon,
  Timeline as TimelineIcon,
  DonutLarge as DonutIcon,
  BarChart as BarChartIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  Dashboard as DashboardIcon,
  Star as StarIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowDownward as ArrowDownIcon
} from "@mui/icons-material";

import { getTaskStatistics, getTaskPriorityStatistics } from '../../services/taskService';
import DashboardSkeleton from '../../components/dashboard/DashboardSkeleton';

// Enhanced Stats Card Component
function EnhancedStatsCard({ title, value, subtitle, icon, color, trend, isLoading = false, delay = 0 }) {
  const theme = useTheme();
  
  return (
    <Fade in={true} timeout={800} style={{ transitionDelay: `${delay}ms` }}>
      <Zoom in={true} style={{ transitionDelay: `${delay}ms` }}>
        <Card 
          sx={{ 
            background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
            borderRadius: 3,
            border: `1px solid ${alpha(color, 0.1)}`,
            boxShadow: `0 8px 32px ${alpha(color, 0.1)}`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            width: 300,
            overflow: 'hidden',
            '&:hover': {  
              transform: 'translateY(-4px)',
              boxShadow: `0 16px 48px ${alpha(color, 0.15)}`,
              '& .stat-icon': {
                transform: 'scale(1.1) rotate(5deg)',
              }
            },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: `linear-gradient(90deg, ${color}, ${alpha(color, 0.7)})`,
            }
          }}
        >
          <CardContent sx={{ p: 3, position: 'relative' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ flex: 1 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: 'text.secondary', 
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    fontSize: '0.75rem',
                    mb: 1
                  }}
                >
                  {title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 1 }}>
                  {isLoading ? (
                    <CircularProgress size={24} sx={{ color }} />
                  ) : (
                    <Typography 
                      variant="h3" 
                      sx={{ 
                        fontWeight: 700, 
                        color: 'text.primary',
                        lineHeight: 1
                      }}
                    >
                      {value}
                    </Typography>
                  )}
                  {trend && (
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        ml: 1, 
                        color: trend > 0 ? 'success.main' : 'error.main',
                        fontWeight: 600
                      }}
                    >
                      {trend > 0 ? '+' : ''}{trend}%
                    </Typography>
                  )}
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                  {subtitle}
                </Typography>
              </Box>
              <Avatar 
                className="stat-icon"
                sx={{ 
                  bgcolor: alpha(color, 0.1),
                  color: color,
                  width: 56,
                  height: 56,
                  border: `2px solid ${alpha(color, 0.1)}`,
                  transition: 'all 0.3s ease',
                  '& .MuiSvgIcon-root': {
                    fontSize: '1.75rem'
                  }
                }}
              >
                {icon}
              </Avatar>
            </Box>
            
            {/* Progress indicator */}
            <Box sx={{ mt: 2 }}>
              <LinearProgress 
                variant="determinate" 
                value={Math.min((value / 100) * 100, 100)} 
                sx={{
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: alpha(color, 0.1),
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: color,
                    borderRadius: 2
                  }
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </Zoom>
    </Fade>
  );
}

// Enhanced Chart Section
function ChartSection({ priorityStats, isLoading }) {
  const theme = useTheme();
  const [chartType, setChartType] = useState('bar');

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
  
  const barData = {
    labels: priorityStats?.map(stat => stat.PriorityName) || [],
    datasets: [
      {
        label: 'Tasks by Priority',
        data: priorityStats?.map(stat => stat.TaskCount) || [],
        backgroundColor: colors.map(color => alpha(color, 0.8)),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const doughnutData = {
    labels: priorityStats?.map(stat => stat.PriorityName) || [],
    datasets: [
      {
        data: priorityStats?.map(stat => stat.TaskCount) || [],
        backgroundColor: colors.map(color => alpha(color, 0.8)),
        borderColor: colors,
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: chartType === 'doughnut',
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14,
            weight: '600'
          },
          color: '#333'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: theme.palette.primary.main,
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context) {
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + (b || 0), 0);
            const percentage = total > 0 ? ((value * 100) / total).toFixed(1) : 0;
            return `${context.label}: ${value} tasks (${percentage}%)`;
          }
        }
      }
    },
    scales: chartType === 'bar' ? {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            weight: '600',
            size: 12
          },
          color: '#333'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.08)',
        },
        ticks: {
          stepSize: 1,
          font: {
            weight: '600',
            size: 12
          },
          color: '#333'
        },
      },
    } : undefined,
  };

  return (
    <Card 
      sx={{ 
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Decorative background elements */}
      <Box
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: alpha('#fff', 0.05),
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: alpha('#fff', 0.03),
        }}
      />
      
      <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar 
              sx={{ 
                bgcolor: alpha('#fff', 0.2), 
                color: 'white', 
                mr: 2,
                width: 48,
                height: 48
              }}
            >
              <TimelineIcon />
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                Tasks by Priority
              </Typography>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
                Visual breakdown of task priorities
              </Typography>
            </Box>
          </Box>
          
          <Stack direction="row" spacing={1}>
            <Tooltip title="Bar Chart">
              <IconButton 
                onClick={() => setChartType('bar')}
                sx={{ 
                  color: chartType === 'bar' ? 'white' : alpha('#fff', 0.6),
                  bgcolor: chartType === 'bar' ? alpha('#fff', 0.2) : 'transparent',
                  '&:hover': { bgcolor: alpha('#fff', 0.1) }
                }}
              >
                <BarChartIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Doughnut Chart">
              <IconButton 
                onClick={() => setChartType('doughnut')}
                sx={{ 
                  color: chartType === 'doughnut' ? 'white' : alpha('#fff', 0.6),
                  bgcolor: chartType === 'doughnut' ? alpha('#fff', 0.2) : 'transparent',
                  '&:hover': { bgcolor: alpha('#fff', 0.1) }
                }}
              >
                <DonutIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>

        <Box 
          sx={{ 
            height: 350, 
            position: 'relative',
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 2,
            p: 2,
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          {isLoading ? (
            <Box display="flex" justifyContent="center" alignItems="center" height="100%">
              <CircularProgress sx={{ color: 'white' }} />
            </Box>
          ) : (
            <Fade in={true} timeout={800}>
              <Box height="100%">
                {chartType === 'bar' ? (
                  <Bar data={barData} options={chartOptions} />
                ) : (
                  <Doughnut data={doughnutData} options={chartOptions} />
                )}
              </Box>
            </Fade>
          )}
        </Box>

        {/* Chart Statistics */}
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {priorityStats?.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={stat.PriorityName}>
              <Box 
                sx={{ 
                  textAlign: 'center', 
                  p: 2.5, 
                  bgcolor: 'rgba(255, 255, 255, 0.15)', 
                  borderRadius: 2,
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
                  {stat.TaskCount}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500 }}>
                  {stat.PriorityName} Priority
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}

// Enhanced Task Table
function EnhancedTaskTable({ tasks, isLoading }) {
  const theme = useTheme();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredTasks = tasks.filter(task => {
    const taskDate = new Date(task.CreatedDate);
    const dateFilter = (startDate && endDate) ? (taskDate >= startDate && taskDate <= endDate) :
                      startDate ? (taskDate >= startDate) :
                      endDate ? (taskDate <= endDate) : true;
    
    const statusMatch = statusFilter === 'all' ? true :
                       statusFilter === 'completed' ? task.StatusId === 2 :
                       statusFilter === 'in-progress' ? task.StatusId === 1 :
                       statusFilter === 'todo' ? task.StatusId === 3 : true;

    return dateFilter && statusMatch;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedTasks = filteredTasks.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const getStatusConfig = (statusId) => {
    switch (statusId) {
      case 1: return { color: '#FF9800', bg: '#FFF3E0', label: 'In Progress' };
      case 2: return { color: '#4CAF50', bg: '#E8F5E8', label: 'Completed' };
      case 3: return { color: '#2196F3', bg: '#E3F2FD', label: 'To Do' };
      default: return { color: '#757575', bg: '#F5F5F5', label: 'Unknown' };
    }
  };

  return (
    <Card 
      sx={{ 
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
        overflow: 'hidden'
      }}
    >
      <CardContent sx={{ p: 0 }}>
        {/* Header Section */}
        <Box sx={{ p: 3, borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
              <TaskIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Task List
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View and manage all tasks
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Filter Section */}
        <Box sx={{ p: 3, borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Start Date"
                  value={startDate}
                  onChange={(newValue) => setStartDate(newValue)}
                  renderInput={(params) => 
                    <TextField 
                      {...params} 
                      fullWidth 
                      size="small"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2
                        }
                      }}
                    />
                  }
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="End Date"
                  value={endDate}
                  onChange={(newValue) => setEndDate(newValue)}
                  renderInput={(params) => 
                    <TextField 
                      {...params} 
                      fullWidth 
                      size="small"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2
                        }
                      }}
                    />
                  }
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                select
                label="Status Filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                fullWidth
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2
                  }
                }}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="todo">To Do</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper 
                sx={{ 
                  p: 2, 
                  textAlign: 'center', 
                  bgcolor: theme.palette.primary.main,
                  color: 'white',
                  borderRadius: 2
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {filteredTasks.length}
                </Typography>
                <Typography variant="caption">
                  Tasks Found
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Table Section */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                {['Task Title', 'Priority', 'Assigned To', 'Created Date', 'Status'].map((header) => (
                  <TableCell 
                    key={header}
                    sx={{ 
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      fontSize: '0.75rem',
                      letterSpacing: '0.5px',
                      color: theme.palette.primary.main,
                      py: 2
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                      <CircularProgress size={40} />
                      <Typography variant="body2" color="text.secondary">
                        Loading tasks...
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : paginatedTasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                      <TaskIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        No tasks found
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedTasks.map((task, index) => {
                  const statusConfig = getStatusConfig(task.StatusId);
                  return (
                    <TableRow
                      key={task.TaskId}
                      sx={{ 
                        '&:nth-of-type(odd)': { bgcolor: alpha(theme.palette.primary.main, 0.02) },
                        cursor: 'pointer'
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <DotIcon 
                            sx={{ 
                              mr: 2,
                              fontSize: '1.5rem',
                              color: theme.palette.primary.main
                            }} 
                          />
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {task.TaskTitle}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              ID: {task.TaskId}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {task.Priority === 'Critical' && (
                            <ArrowUpIcon sx={{ color: '#8B0000', fontSize: '1.2rem' }} />
                          )}
                          {task.Priority === 'High' && (
                            <ArrowUpIcon sx={{ color: '#d32f2f', fontSize: '1.2rem' }} />
                          )}
                          {task.Priority === 'Medium' && (
                            <ArrowForwardIcon sx={{ color: '#f57c00', fontSize: '1.2rem' }} />
                          )}
                          {task.Priority === 'Low' && (
                            <ArrowDownIcon sx={{ color: '#2e7d32', fontSize: '1.2rem' }} />
                          )}
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600
                            }}
                          >
                            {task.Priority}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ width: 24, height: 24, mr: 1, fontSize: '0.7rem' }}>
                            {task.AssignedToName?.charAt(0)}
                          </Avatar>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {task.AssignedToName}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(task.CreatedDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          sx={{
                            color: statusConfig.color,
                            fontWeight: 600
                          }}
                        >
                          {statusConfig.label}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination Section */}
        <TablePagination
          component="div"
          count={filteredTasks.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          sx={{
            borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': {
              margin: 0
            }
          }}
        />
      </CardContent>
    </Card>
  );
}

const EnhancedDashboard = () => {
  const theme = useTheme();
  const [statistics, setStatistics] = useState(null);
  const [priorityStats, setPriorityStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsData, priorityData] = await Promise.all([
        getTaskStatistics(),
        getTaskPriorityStatistics()
      ]);
      setStatistics(statsData);
      setPriorityStats(priorityData);
      setError(null);
    } catch (err) {
      setError('Failed to fetch dashboard data');
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper 
          sx={{ 
            p: 4, 
            textAlign: 'center',
            borderRadius: 3,
            bgcolor: '#ffebee',
            border: '1px solid #ffcdd2'
          }}
        >
          <Typography color="error" variant="h6" sx={{ mb: 2 }}>
            {error}
          </Typography>
          <IconButton onClick={fetchData} sx={{ color: 'error.main' }}>
            <RefreshIcon />
          </IconButton>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar 
            sx={{ 
              bgcolor: theme.palette.primary.main, 
              width: 56, 
              height: 56, 
              mr: 3,
              boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
            }}
          >
            <DashboardIcon sx={{ fontSize: '2rem' }} />
          </Avatar>
          <Box>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 800, 
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1
              }}
            >
              Task Dashboard
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
              Monitor and manage your team's productivity
            </Typography>
          </Box>
        </Box>
      </Box>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* Stats Cards */}
          <Grid container spacing={1.5} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <EnhancedStatsCard 
                title="Total Tasks" 
                value={statistics?.totalTasks || 0} 
                subtitle="All registered tasks" 
                icon={<TaskIcon />} 
                color="#667eea"
                trend={12}
                isLoading={loading}
                delay={100}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <EnhancedStatsCard 
                title="In Progress" 
                value={statistics?.inProgressTasks || 0} 
                subtitle="Active tasks" 
                icon={<InProgressIcon />} 
                color="#f093fb"
                trend={8}
                isLoading={loading}
                delay={200}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <EnhancedStatsCard 
                title="Completed" 
                value={statistics?.completedTasks || 0} 
                subtitle="Finished tasks" 
                icon={<CompletedIcon />} 
                color="#4facfe"
                trend={-3}
                isLoading={loading}
                delay={300}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <EnhancedStatsCard 
                title="Todo Tasks" 
                value={statistics?.todoTasks || 0} 
                subtitle="Pending tasks" 
                icon={<TodoIcon />} 
                color="#43e97b"
                trend={5}
                isLoading={loading}
                delay={400}
              />
            </Grid>
          </Grid>

          {/* Chart Section */}
          <Box sx={{ mb: 4 }}>
            <ChartSection priorityStats={priorityStats} isLoading={loading} />
          </Box>

          {/* Task Table */}
          <EnhancedTaskTable tasks={statistics?.taskDetails || []} isLoading={loading} />
        </>
      )}
    </Container>
  );
};

export default EnhancedDashboard;